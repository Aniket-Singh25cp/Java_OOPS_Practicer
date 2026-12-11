const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { after, before, test } = require("node:test");
const { createAppServer, challengeTests } = require("../server");

const missingJavac = path.join(os.tmpdir(), `oops-lab-missing-javac-${process.pid}.exe`);
const server = createAppServer({ javacCommand: missingJavac });
let origin;

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test("provides unique runnable cases for all coding challenges", () => {
  const challengeIds = Object.keys(challengeTests);
  const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const appChallengeIds = new Set(Array.from(appSource.matchAll(/id:\s*"(OOP-\d+)"/g), (match) => match[1]));
  const testIds = Object.values(challengeTests).flatMap((challenge) => challenge.cases.map((testCase) => testCase.id));
  assert.equal(challengeIds.length, 12);
  assert.ok(challengeIds.every((id) => appChallengeIds.has(id)));
  assert.equal(testIds.length, new Set(testIds).size);
  assert.ok(Object.values(challengeTests).every((challenge) => challenge.cases.length > 0));
});

test("serves the app from the local origin", async () => {
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.match(await response.text(), /OOPs Lab/);
});

test("rejects test requests from another origin", async () => {
  const response = await fetch(`${origin}/api/run-tests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "http://example.invalid"
    },
    body: JSON.stringify({ challengeId: "OOP-204", source: "class MediaItem {}" })
  });
  assert.equal(response.status, 403);
});

test("rejects unknown challenges before invoking Java", async () => {
  const response = await fetch(`${origin}/api/run-tests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: origin
    },
    body: JSON.stringify({ challengeId: "unknown", source: "class Main {}" })
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Unknown coding challenge/);
});

test("reports a missing local JDK clearly", async () => {
  const response = await fetch(`${origin}/api/run-tests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: origin
    },
    body: JSON.stringify({ challengeId: "OOP-204", source: "class MediaItem {}" })
  });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /Java compiler not found/);
});

const assert = require("node:assert/strict");
const { test } = require("node:test");
const handler = require("../api/run-tests");
const { challengeTests } = require("../server");

function makeResponse() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    end(body) { this.body = body; },
    json() { return JSON.parse(this.body); }
  };
}

function makeRequest(body, overrides = {}) {
  return {
    method: "POST",
    headers: {
      host: "oops-lab.vercel.app",
      origin: "https://oops-lab.vercel.app",
      "x-real-ip": "203.0.113.8",
      "x-forwarded-proto": "https",
      ...overrides.headers
    },
    body
  };
}

test("requires same-origin POSTs in the Vercel function", async () => {
  const response = makeResponse();
  await handler(makeRequest({ challengeId: "OOP-204", source: "class MediaItem {}" }, {
    headers: { origin: "https://attacker.example" }
  }), response);
  assert.equal(response.statusCode, 403);
});

test("uses the anonymous Judge0 CE endpoint without requiring a user API key", async () => {
  const previousKey = process.env.JUDGE0_API_KEY;
  const previousUrl = process.env.JUDGE0_API_URL;
  const previousFetch = global.fetch;
  delete process.env.JUDGE0_API_KEY;
  delete process.env.JUDGE0_API_URL;
  global.fetch = async (url, options) => {
    assert.equal(String(url), "https://ce.judge0.com/submissions?base64_encoded=true&wait=true");
    assert.equal(options.headers["X-RapidAPI-Key"], undefined);
    return new Response(JSON.stringify({
      status: { id: 6, description: "Compilation Error" },
      compile_output: Buffer.from("expected compile diagnostic").toString("base64")
    }), { status: 200 });
  };
  try {
    const response = makeResponse();
    await handler(makeRequest({ challengeId: "OOP-204", source: "class MediaItem {}" }), response);
    assert.equal(response.statusCode, 200);
    assert.equal(response.json().status, "compile-error");
    assert.equal(response.json().diagnostics, "expected compile diagnostic");
  } finally {
    global.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.JUDGE0_API_KEY;
    else process.env.JUDGE0_API_KEY = previousKey;
    if (previousUrl === undefined) delete process.env.JUDGE0_API_URL;
    else process.env.JUDGE0_API_URL = previousUrl;
  }
});

test("submits generated Java harnesses to Judge0 and returns individual case output", async () => {
  const previousKey = process.env.JUDGE0_API_KEY;
  const previousUrl = process.env.JUDGE0_API_URL;
  const previousFetch = global.fetch;
  delete process.env.JUDGE0_API_KEY;
  delete process.env.JUDGE0_API_URL;
  const challenge = challengeTests["OOP-207"];
  const stdout = challenge.cases.map((testCase) => {
    const actual = Buffer.from(testCase.expected, "utf8").toString("base64");
    return `@@OOPLAB@@\t${testCase.id}\ttrue\t${actual}`;
  }).join("\n");
  let judgeRequest;
  global.fetch = async (url, options) => {
    judgeRequest = { url: String(url), options };
    return new Response(JSON.stringify({
      status: { id: 3, description: "Accepted" },
      stdout: Buffer.from(stdout, "utf8").toString("base64")
    }), { status: 200 });
  };
  try {
    const response = makeResponse();
    await handler(makeRequest({
      challengeId: "OOP-207",
      source: "public static int divide(int a, int b) { return a / b; }"
    }), response);
    assert.equal(response.statusCode, 200);
    const body = response.json();
    assert.equal(body.status, "complete");
    assert.equal(body.cases.length, challenge.cases.length);
    assert.ok(body.cases.every((testCase) => testCase.passed));
    assert.equal(judgeRequest.url, "https://ce.judge0.com/submissions?base64_encoded=true&wait=true");
    assert.equal(judgeRequest.options.headers["Content-Type"], "application/json");
    assert.equal(judgeRequest.options.headers["X-RapidAPI-Key"], undefined);
    const submission = JSON.parse(judgeRequest.options.body);
    assert.equal(submission.memory_limit, 262144);
    assert.equal(submission.max_processes_and_or_threads, 64);
    const submittedSource = Buffer.from(submission.source_code, "base64").toString("utf8");
    assert.match(submittedSource, /class UserSolution/);
    assert.match(submittedSource, /public class Main/);
  } finally {
    global.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.JUDGE0_API_KEY;
    else process.env.JUDGE0_API_KEY = previousKey;
    if (previousUrl === undefined) delete process.env.JUDGE0_API_URL;
    else process.env.JUDGE0_API_URL = previousUrl;
  }
});

test("requires a RapidAPI key when the RapidAPI endpoint is selected", async () => {
  const previousKey = process.env.JUDGE0_API_KEY;
  const previousUrl = process.env.JUDGE0_API_URL;
  process.env.JUDGE0_API_URL = "https://judge0-ce.p.rapidapi.com";
  delete process.env.JUDGE0_API_KEY;
  try {
    const result = await handler.submitToJudge0(challengeTests["OOP-204"], "class MediaItem {}", async () => {
      throw new Error("The API should reject the missing key before making a request.");
    });
    assert.equal(result.status, "runner-error");
    assert.match(result.message, /JUDGE0_API_KEY/);
  } finally {
    if (previousKey === undefined) delete process.env.JUDGE0_API_KEY;
    else process.env.JUDGE0_API_KEY = previousKey;
    if (previousUrl === undefined) delete process.env.JUDGE0_API_URL;
    else process.env.JUDGE0_API_URL = previousUrl;
  }
});

test("limits submissions per client address", () => {
  const address = `test-${Date.now()}-${Math.random()}`;
  const now = Date.now();
  for (let attempt = 0; attempt < 8; attempt += 1) {
    assert.equal(handler.checkRateLimit(address, now + attempt), true);
  }
  assert.equal(handler.checkRateLimit(address, now + 9), false);
  assert.equal(handler.checkRateLimit(address, now + 60001), true);
});

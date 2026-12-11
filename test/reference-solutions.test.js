const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const vm = require("node:vm");
const { test } = require("node:test");
const { runTests } = require("../server");

const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const codingStart = appSource.indexOf("const coding = [");
const codingEnd = appSource.indexOf("\n];", codingStart) + 3;
assert.ok(codingStart >= 0 && codingEnd > 3, "Could not locate coding challenge data.");
const context = {};
vm.runInNewContext(`${appSource.slice(codingStart, codingEnd)}\nglobalThis.referenceChallenges = coding;`, context);

function javaExecutable(name) {
  const executable = process.platform === "win32" ? `${name}.exe` : name;
  return process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, "bin", executable) : executable;
}

const commands = { javac: javaExecutable("javac"), java: javaExecutable("java") };
const hasJdk = spawnSync(commands.javac, ["-version"], { stdio: "ignore" }).status === 0
  && spawnSync(commands.java, ["-version"], { stdio: "ignore" }).status === 0;

test("reference solutions pass their compiled Java test cases", { skip: hasJdk ? false : "JDK 17+ is not installed." }, async () => {
  for (const challenge of context.referenceChallenges) {
    const result = await runTests(challenge.id, challenge.solution, commands);
    assert.equal(result.status, "complete", `${challenge.id} did not complete: ${result.diagnostics || result.status}`);
    assert.ok(result.cases.every((testCase) => testCase.passed), `${challenge.id} failed: ${JSON.stringify(result.cases)}`);
  }

  const incorrectSolution = `public static int divide(int a, int b) {
    if (b == 0) throw new IllegalArgumentException("divisor must not be zero");
    return a + b;
}`;
  const failedTests = await runTests("OOP-207", incorrectSolution, commands);
  assert.equal(failedTests.status, "complete");
  assert.equal(failedTests.cases[0].passed, false);
  assert.equal(failedTests.cases[0].actual, "24");
  assert.equal(failedTests.cases[2].passed, true);
});

test("reference solutions satisfy every structural requirement", () => {
  for (const challenge of context.referenceChallenges) {
    const misses = challenge.checks.filter((check) =>
      check.negate ? check.test.test(challenge.solution) : !check.test.test(challenge.solution)
    ).map((check) => check.message);
    assert.equal(misses.length, 0, `${challenge.id} reference solution missed structural checks: ${misses.join("; ")}`);
  }
});

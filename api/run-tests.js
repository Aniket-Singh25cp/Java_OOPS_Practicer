const { buildHarness, challengeTests, parseHarnessResults } = require("../server");

const MAX_SOURCE_CHARS = 30000;
const MAX_REQUESTS_PER_MINUTE = 8;
const JUDGE0_TIMEOUT_MS = 35000;
const rateHistory = new Map();
const DEFAULT_JUDGE0_URL = "https://ce.judge0.com";

function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.end(JSON.stringify(payload));
}

function getRequestBody(request) {
  if (request.body && typeof request.body === "object" && !Buffer.isBuffer(request.body)) return request.body;
  const rawBody = Buffer.isBuffer(request.body) ? request.body.toString("utf8") : request.body;
  if (typeof rawBody !== "string" || rawBody.length > MAX_SOURCE_CHARS + 1024) return null;
  try {
    return JSON.parse(rawBody);
  } catch {
    return null;
  }
}

function getClientAddress(request) {
  const realIp = request.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.length <= 64) return realIp;
  const forwarded = request.headers["x-forwarded-for"];
  if (typeof forwarded === "string") return forwarded.split(",")[0].trim().slice(0, 64) || "unknown";
  return "unknown";
}

function checkRateLimit(address, now = Date.now()) {
  const requests = (rateHistory.get(address) || []).filter((timestamp) => now - timestamp < 60000);
  if (requests.length >= MAX_REQUESTS_PER_MINUTE) {
    rateHistory.set(address, requests);
    return false;
  }
  requests.push(now);
  rateHistory.set(address, requests);
  if (rateHistory.size > 5000) {
    for (const [key, timestamps] of rateHistory) {
      if (!timestamps.some((timestamp) => now - timestamp < 60000)) rateHistory.delete(key);
    }
  }
  return true;
}

function buildSubmissionSource(challenge, source) {
  const userSource = challenge.wrapMethod ? `class UserSolution {\n${source}\n}\n` : source;
  const harness = buildHarness("Main", challenge.cases);
  const imports = harness.match(/^(?:import [^;]+;\r?\n)+/);
  return `${imports ? imports[0] : ""}${userSource}\n${imports ? harness.slice(imports[0].length) : harness}`;
}

function decodeBase64(value) {
  if (typeof value !== "string" || value.length === 0) return "";
  return Buffer.from(value, "base64").toString("utf8");
}

function judge0ErrorMessage(status, responseText) {
  if (status === 401 || status === 403) return "Judge0 rejected its API key. Check JUDGE0_API_KEY and the Judge0 RapidAPI subscription.";
  if (status === 429) return "Judge0 request limit reached. Wait a little and try again.";
  if (status >= 500) return "Judge0 is temporarily unavailable. Try again shortly.";
  return `Judge0 rejected the test request (HTTP ${status}): ${responseText.slice(0, 240)}`;
}

async function submitToJudge0(challenge, source, fetchImpl = fetch) {
  const baseUrl = process.env.JUDGE0_API_URL || DEFAULT_JUDGE0_URL;
  let endpoint;
  try {
    endpoint = new URL("/submissions?base64_encoded=true&wait=true", baseUrl);
  } catch {
    return { status: "runner-error", message: "JUDGE0_API_URL must be a valid HTTPS URL." };
  }
  if (endpoint.protocol !== "https:") {
    return { status: "runner-error", message: "The hosted Java runner requires an HTTPS Judge0 endpoint." };
  }
  const rapidApiHost = process.env.JUDGE0_RAPIDAPI_HOST || endpoint.hostname;
  const usesRapidApi = endpoint.hostname.endsWith(".rapidapi.com");
  const apiKey = process.env.JUDGE0_API_KEY;
  if (usesRapidApi && !apiKey) {
    return { status: "runner-error", message: "Add JUDGE0_API_KEY to use the Judge0 RapidAPI endpoint." };
  }
  const headers = { "Content-Type": "application/json" };
  if (usesRapidApi) {
    headers["X-RapidAPI-Key"] = apiKey;
    headers["X-RapidAPI-Host"] = rapidApiHost;
  }
  let response;
  try {
    response = await fetchImpl(endpoint, {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(JUDGE0_TIMEOUT_MS),
      body: JSON.stringify({
        source_code: Buffer.from(buildSubmissionSource(challenge, source), "utf8").toString("base64"),
        language_id: 62,
        cpu_time_limit: 2,
        cpu_extra_time: 1,
        wall_time_limit: 5,
        memory_limit: 262144,
        stack_limit: 65536,
        max_processes_and_or_threads: 64,
        enable_network: false
      })
    });
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return { status: "timeout", diagnostics: "The hosted Java runner did not respond within 35 seconds." };
    }
    return { status: "runner-error", message: "Could not connect to Judge0. Check the configured endpoint and try again." };
  }
  if (!response.ok) {
    let responseText = "";
    try {
      responseText = await response.text();
    } catch {
      responseText = "";
    }
    return { status: "runner-error", message: judge0ErrorMessage(response.status, responseText) };
  }

  let result;
  try {
    result = await response.json();
  } catch {
    return { status: "runner-error", message: "Judge0 returned an invalid response." };
  }
  if (result.status && result.status.id === 6) {
    return {
      status: "compile-error",
      diagnostics: decodeBase64(result.compile_output) || result.status.description || "Java compilation failed."
    };
  }
  if (result.status && result.status.id === 5) {
    return { status: "timeout", diagnostics: "Java execution exceeded its CPU time limit." };
  }
  if (result.status && ![3, 5, 6].includes(result.status.id)) {
    return {
      status: "runtime-error",
      diagnostics: decodeBase64(result.stderr) || result.message || result.status.description || "Java execution did not complete."
    };
  }
  const stdout = decodeBase64(result.stdout);
  const cases = parseHarnessResults(stdout, challenge.cases);
  if (cases.every((testCase) => testCase.actual === "Test process exited before returning a result.")) {
    return {
      status: "runtime-error",
      diagnostics: decodeBase64(result.stderr) || "The Java runner returned no test results."
    };
  }
  return { status: "complete", cases };
}

async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    sendJson(response, 405, { error: "Method not allowed." });
    return;
  }

  const host = request.headers.host;
  const origin = request.headers.origin;
  const expectedOrigin = `${process.env.NODE_ENV === "production" ? "https" : (request.headers["x-forwarded-proto"] || "http").split(",")[0]}://${host}`;
  if (!host || origin !== expectedOrigin) {
    sendJson(response, 403, { error: "Requests must come from this OOPs Lab deployment." });
    return;
  }
  if (!checkRateLimit(getClientAddress(request))) {
    sendJson(response, 429, { error: "Too many submissions. Wait a minute before trying again." });
    return;
  }

  const body = getRequestBody(request);
  if (!body || Array.isArray(body) || typeof body !== "object") {
    sendJson(response, 400, { error: "Request body must be valid JSON." });
    return;
  }
  const challenge = challengeTests[body.challengeId];
  if (!challenge) {
    sendJson(response, 400, { error: "Unknown coding challenge." });
    return;
  }
  if (typeof body.source !== "string" || body.source.trim().length === 0) {
    sendJson(response, 400, { error: "Java source code is required." });
    return;
  }
  if (body.source.length > MAX_SOURCE_CHARS) {
    sendJson(response, 413, { error: `Java source must be ${MAX_SOURCE_CHARS} characters or fewer.` });
    return;
  }
  const result = await submitToJudge0(challenge, body.source);
  const statusCode = result.status === "runner-error" ? 502 : 200;
  sendJson(response, statusCode, result);
}

handler.config = { maxDuration: 45 };
module.exports = handler;
module.exports.submitToJudge0 = submitToJudge0;
module.exports.DEFAULT_JUDGE0_URL = DEFAULT_JUDGE0_URL;
module.exports.buildSubmissionSource = buildSubmissionSource;
module.exports.checkRateLimit = checkRateLimit;

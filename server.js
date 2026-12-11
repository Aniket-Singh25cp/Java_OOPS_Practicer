const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const { spawn } = require("node:child_process");
const { randomBytes } = require("node:crypto");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 4173);
const MAX_BODY_BYTES = 40000;
const MAX_SOURCE_CHARS = 30000;
const MAX_PROCESS_OUTPUT = 128000;
const MAX_ACTIVE_RUNS = 2;
const RUN_TIMEOUT_MS = 4000;
const COMPILE_TIMEOUT_MS = 20000;
let activeRuns = 0;
const DEFAULT_JDK_ROOTS = process.platform === "win32"
  ? [
      path.join(process.env.ProgramFiles || "C:\\Program Files", "Eclipse Adoptium"),
      path.join(process.env.ProgramFiles || "C:\\Program Files", "Java"),
      path.join(process.env.ProgramFiles || "C:\\Program Files", "Microsoft"),
      path.join(process.env.ProgramFiles || "C:\\Program Files", "Amazon Corretto")
    ]
  : ["/usr/lib/jvm", "/Library/Java/JavaVirtualMachines"];

const challengeTests = {
  "OOP-204": {
    cases: [
      {
        id: "audio-summary",
        name: "Audio summary",
        input: 'new AudioTrack(7, "Morning", 10L).summary()',
        expected: "7 Morning AUDIO 80",
        action: '{ return new AudioTrack(7, "Morning", 10L).summary(); }'
      },
      {
        id: "photo-through-parent",
        name: "Polymorphic photo summary",
        input: 'MediaItem item = new PhotoCollection(8, "Trail", 12); item.summary()',
        expected: "8 Trail PHOTO 36",
        action: '{ MediaItem item = new PhotoCollection(8, "Trail", 12); return item.summary(); }'
      },
      {
        id: "large-storage-cost",
        name: "Large storage cost uses long",
        input: 'new AudioTrack(1, "Archive", 1000000000L).storageCost()',
        expected: "8000000000",
        action: '{ return new AudioTrack(1, "Archive", 1000000000L).storageCost(); }'
      }
    ]
  },
  "OOP-205": {
    cases: [
      {
        id: "vehicle-brand",
        name: "Inherited brand",
        input: 'new Car("Volvo").getBrand()',
        expected: "Volvo",
        action: '{ return new Car("Volvo").getBrand(); }'
      },
      {
        id: "another-vehicle-brand",
        name: "Second car keeps its own brand",
        input: 'new Car("Saab").getBrand()',
        expected: "Saab",
        action: '{ return new Car("Saab").getBrand(); }'
      }
    ]
  },
  "OOP-206": {
    cases: [
      {
        id: "circle-draw",
        name: "Circle output",
        input: 'new Circle().draw()',
        expected: "Drawing circle",
        captureOutput: true,
        action: '{ new Circle().draw(); return null; }'
      }
    ]
  },
  "OOP-207": {
    wrapMethod: true,
    cases: [
      {
        id: "divide-positive",
        name: "Positive division",
        input: "divide(20, 4)",
        expected: "5",
        action: "{ return UserSolution.divide(20, 4); }"
      },
      {
        id: "divide-negative",
        name: "Negative division",
        input: "divide(-21, 3)",
        expected: "-7",
        action: "{ return UserSolution.divide(-21, 3); }"
      },
      {
        id: "divide-zero",
        name: "Zero divisor exception",
        input: "divide(5, 0)",
        expected: "divisor must not be zero",
        action: '{ try { UserSolution.divide(5, 0); return "No exception"; } catch (IllegalArgumentException error) { return error.getMessage(); } }'
      }
    ]
  },
  "OOP-311": {
    cases: [
      {
        id: "renew-valid-days",
        name: "Valid renewal",
        input: "new Subscription(12); renew(30)",
        expected: "42",
        action: '{ Subscription subscription = new Subscription(12); subscription.renew(30); return subscription.getDaysRemaining(); }'
      },
      {
        id: "paused-before-invalid-days",
        name: "Paused plan is rejected first",
        input: "subscription.pause(); renew(0)",
        expected: "Subscription is paused",
        action: '{ Subscription subscription = new Subscription(12); subscription.pause(); try { subscription.renew(0); return "No exception"; } catch (PlanException error) { return error.getMessage(); } }'
      },
      {
        id: "invalid-days-details",
        name: "Invalid renewal reports its value",
        input: "renew(0)",
        expected: "Invalid renewal days: 0 | days=0",
        action: '{ try { new Subscription(12).renew(0); return "No exception"; } catch (InvalidDaysException error) { return error.getMessage() + " | days=" + error.getDays(); } catch (PlanException error) { return error.getClass().getSimpleName() + ": " + error.getMessage(); } }'
      },
      {
        id: "resume-renew",
        name: "Resumed plan can renew",
        input: "pause(); resume(); renew(5)",
        expected: "17",
        action: '{ Subscription subscription = new Subscription(12); subscription.pause(); subscription.resume(); subscription.renew(5); return subscription.getDaysRemaining(); }'
      }
    ]
  },
  "OOP-101": {
    cases: [
      {
        id: "wallet-spend",
        name: "Valid spend updates balance",
        input: 'new WorkshopWallet("Mira", 12); spend(5)',
        expected: "true;Mira | 7",
        action: '{ WorkshopWallet wallet = new WorkshopWallet("Mira", 12); return wallet.spend(5) + ";" + wallet.card(); }'
      },
      {
        id: "wallet-overdraw",
        name: "Overspending leaves balance unchanged",
        input: 'new WorkshopWallet("Omar", 3); spend(4)',
        expected: "false;Omar | 3",
        action: '{ WorkshopWallet wallet = new WorkshopWallet("Omar", 3); return wallet.spend(4) + ";" + wallet.card(); }'
      },
      {
        id: "wallet-nonpositive",
        name: "Non-positive spend is rejected",
        input: 'new WorkshopWallet("Ari", 6); spend(0); spend(-2)',
        expected: "false;false;Ari | 6",
        action: '{ WorkshopWallet wallet = new WorkshopWallet("Ari", 6); return wallet.spend(0) + ";" + wallet.spend(-2) + ";" + wallet.card(); }'
      },
      {
        id: "wallet-instance-state",
        name: "Wallet balances are independent",
        input: 'first.spend(2); inspect first and second',
        expected: "First | 3;Second | 8",
        action: '{ WorkshopWallet first = new WorkshopWallet("First", 5); WorkshopWallet second = new WorkshopWallet("Second", 8); first.spend(2); return first.card() + ";" + second.card(); }'
      }
    ]
  },
  "OOP-208": {
    cases: [
      {
        id: "email-channel",
        name: "Email channel formatting",
        input: 'dispatch(EmailChannel, "lee@example.test", "Build complete")',
        expected: "EMAIL|lee@example.test|Build complete",
        action: '{ MessageChannel channel = new EmailChannel(); return AlertService.dispatch(channel, "lee@example.test", "Build complete"); }'
      },
      {
        id: "push-channel",
        name: "Push channel formatting",
        input: 'dispatch(PushChannel, "device-42", "Review PR")',
        expected: "PUSH|device-42|Review PR",
        action: '{ MessageChannel channel = new PushChannel(); return AlertService.dispatch(channel, "device-42", "Review PR"); }'
      }
    ]
  },
  "OOP-312": {
    cases: [
      {
        id: "bank-deposit",
        name: "Deposit updates the balance",
        input: 'new BankAccount("Nia", 100); deposit(50)',
        expected: "150",
        action: '{ BankAccount account = new BankAccount("Nia", 100); account.deposit(50); return account.getBalance(); }'
      },
      {
        id: "bank-overdraft-preserves-balance",
        name: "Overdraft reports available funds",
        input: 'new BankAccount("Omar", 80); withdraw(120)',
        expected: "Insufficient funds: requested=120, available=80 | balance=80",
        action: '{ BankAccount account = new BankAccount("Omar", 80); try { account.withdraw(120); return "No exception"; } catch (InsufficientFundsException error) { return error.getMessage() + " | balance=" + account.getBalance(); } catch (BankingException error) { return error.getClass().getSimpleName() + ": " + error.getMessage(); } }'
      },
      {
        id: "bank-invalid-deposit",
        name: "Non-positive deposit is rejected",
        input: "deposit(0)",
        expected: "Amount must be positive: 0",
        action: '{ try { new BankAccount("Nia", 100).deposit(0); return "No exception"; } catch (BankingException error) { return error.getMessage(); } }'
      },
      {
        id: "bank-invalid-withdrawal-preserves-balance",
        name: "Invalid withdrawal leaves balance unchanged",
        input: "withdraw(-4)",
        expected: "Amount must be positive: -4 | balance=100",
        action: '{ BankAccount account = new BankAccount("Nia", 100); try { account.withdraw(-4); return "No exception"; } catch (BankingException error) { return error.getMessage() + " | balance=" + account.getBalance(); } }'
      }
    ]
  },
  "OOP-313": {
    cases: [
      {
        id: "vehicle-electric-polymorphism",
        name: "Electric quote through base type",
        input: 'Vehicle v = new ElectricCar("EV-21", 100, 200, 60); v.quote()',
        expected: "EV-21 ELECTRIC 282",
        action: '{ Vehicle vehicle = new ElectricCar("EV-21", 100, 200, 60); return vehicle.quote(); }'
      },
      {
        id: "vehicle-van-polymorphism",
        name: "Delivery quote through base type",
        input: 'Vehicle v = new DeliveryVan("VAN-4", 200, 400, 30); v.quote()',
        expected: "VAN-4 DELIVERY 354",
        action: '{ Vehicle vehicle = new DeliveryVan("VAN-4", 200, 400, 30); return vehicle.quote(); }'
      },
      {
        id: "vehicle-integer-engine-surcharge",
        name: "Engine surcharge uses integer division",
        input: 'new ElectricCar("EV-0", 0, 99, 20).dailyRate()',
        expected: "60",
        action: '{ return new ElectricCar("EV-0", 0, 99, 20).dailyRate(); }'
      }
    ]
  },
  "OOP-314": {
    cases: [
      {
        id: "payroll-fixed-payslip",
        name: "Fixed-pay payslip",
        input: 'new FixedPayMember(4, "Sana", 45000, 2000).payslip()',
        expected: "4 Sana FIXED 47000",
        action: '{ return new FixedPayMember(4, "Sana", 45000, 2000).payslip(); }'
      },
      {
        id: "payroll-shift-overtime",
        name: "Double-time hours after threshold",
        input: 'new ShiftPayMember(52, "Kai", 100, 165).monthlyPay()',
        expected: "17000",
        action: '{ return new ShiftPayMember(52, "Kai", 100, 165).monthlyPay(); }'
      },
      {
        id: "payroll-commission-round-down",
        name: "Commission uses integer arithmetic",
        input: "new SalesPayMember(9, \"Ira\", 99999, 350).monthlyPay()",
        expected: "3499",
        action: '{ return new SalesPayMember(9, "Ira", 99999, 350).monthlyPay(); }'
      },
      {
        id: "payroll-polymorphic-total",
        name: "Mixed payroll total",
        input: "sum fixed, shift, and sales members",
        expected: "70000",
        action: '{ PayrollMember[] members = { new FixedPayMember(1, "Mina", 45000, 2000), new ShiftPayMember(2, "Noah", 100, 165), new SalesPayMember(3, "Ira", 120000, 500) }; return PayrollReport.total(members); }'
      }
    ]
  },
  "OOP-315": {
    cases: [
      {
        id: "rank-score-order",
        name: "Higher scores rank first",
        input: "rank scores 91, 96, and 91",
        expected: "1:3:Ash:96|2:5:Cal:91|3:9:Bea:91",
        action: '{ return RankBoard.format(java.util.Arrays.asList(new RankStudent(9, "Bea", 91), new RankStudent(3, "Ash", 96), new RankStudent(5, "Cal", 91))); }'
      },
      {
        id: "rank-tie-by-roll-number",
        name: "Equal scores use ascending roll number",
        input: "rank two students tied at 88",
        expected: "1:2:Jo:88|2:8:Lee:88",
        action: '{ return RankBoard.format(java.util.Arrays.asList(new RankStudent(8, "Lee", 88), new RankStudent(2, "Jo", 88))); }'
      },
      {
        id: "rank-does-not-mutate-input",
        name: "Formatting leaves source order unchanged",
        input: "format an unsorted list and inspect its first entry",
        expected: "9",
        action: '{ List<RankStudent> students = new ArrayList<>(java.util.Arrays.asList(new RankStudent(9, "Bea", 91), new RankStudent(3, "Ash", 96))); RankBoard.format(students); return students.get(0).getRollNumber(); }'
      }
    ]
  },
  "OOP-316": {
    cases: [
      {
        id: "library-successful-loan",
        name: "Checkout decrements available copies",
        input: 'new BookLoan("Dune", 2); borrow(14)',
        expected: "1",
        action: '{ BookLoan book = new BookLoan("Dune", 2); book.borrow(14); return book.getAvailableCopies(); }'
      },
      {
        id: "library-no-copies",
        name: "Unavailable title reports its name",
        input: 'new BookLoan("CleanCode", 0); borrow(7)',
        expected: "No copy available: CleanCode | copies=0",
        action: '{ BookLoan book = new BookLoan("CleanCode", 0); try { book.borrow(7); return "No exception"; } catch (NoCopiesAvailableException error) { return error.getMessage() + " | copies=" + book.getAvailableCopies(); } catch (LibraryException error) { return error.getClass().getSimpleName() + ": " + error.getMessage(); } }'
      },
      {
        id: "library-invalid-period-first",
        name: "Loan duration is checked before inventory",
        input: 'new BookLoan("CleanCode", 0); borrow(31)',
        expected: "Loan period must be 1..30 days: 31 | copies=0",
        action: '{ BookLoan book = new BookLoan("CleanCode", 0); try { book.borrow(31); return "No exception"; } catch (LibraryException error) { return error.getMessage() + " | copies=" + book.getAvailableCopies(); } }'
      },
      {
        id: "library-return-capped",
        name: "Returns never exceed total copies",
        input: 'new BookLoan("Dune", 1); returnCopy() twice',
        expected: "1",
        action: '{ BookLoan book = new BookLoan("Dune", 1); book.returnCopy(); book.returnCopy(); return book.getAvailableCopies(); }'
      }
    ]
  }
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function respondJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > MAX_BODY_BYTES) throw new HttpError(413, "Request body is too large.");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Request body must be valid JSON.");
  }
}

function runProcess(command, args, cwd, timeoutMs) {
  return new Promise((resolve) => {
    let child;
    try {
      child = spawn(command, args, { cwd, windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
    } catch (error) {
      resolve({ error });
      return;
    }

    let stdout = "";
    let stderr = "";
    let outputLimitExceeded = false;
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({ stdout, stderr, ...result });
    };
    const appendOutput = (current, chunk) => {
      const next = current + chunk.toString("utf8");
      if (next.length > MAX_PROCESS_OUTPUT) {
        outputLimitExceeded = true;
        child.kill();
        return next.slice(0, MAX_PROCESS_OUTPUT);
      }
      return next;
    };
    child.stdout.on("data", (chunk) => { stdout = appendOutput(stdout, chunk); });
    child.stderr.on("data", (chunk) => { stderr = appendOutput(stderr, chunk); });
    child.once("error", (error) => finish({ error }));
    child.once("close", (code, signal) => finish({ code, signal, outputLimitExceeded }));
    const timer = setTimeout(() => {
      child.kill();
      finish({ timedOut: true, outputLimitExceeded });
    }, timeoutMs);
  });
}

function javaString(value) {
  return JSON.stringify(value);
}

function buildHarness(className, tests) {
  const calls = tests.map((test) =>
    `    runCase(${javaString(test.id)}, ${javaString(test.expected)}, () -> ${test.action}, ${Boolean(test.captureOutput)});`
  ).join("\n");
  return `import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

public class ${className} {
    private static final PrintStream PROTOCOL = System.out;
    private static final int CAPTURE_LIMIT = 16384;
    private interface TestAction { Object run() throws Throwable; }
    private static final class CappedOutputStream extends ByteArrayOutputStream {
        private boolean truncated;
        public synchronized void write(int value) {
            if (count < CAPTURE_LIMIT) super.write(value);
            else truncated = true;
        }
        public synchronized void write(byte[] bytes, int offset, int length) {
            int allowed = Math.min(length, CAPTURE_LIMIT - count);
            if (allowed > 0) super.write(bytes, offset, allowed);
            if (allowed < length) truncated = true;
        }
    }

    public static void main(String[] args) {
${calls}
    }

    private static void runCase(String id, String expected, TestAction action, boolean compareOutput) {
        CappedOutputStream captured = new CappedOutputStream();
        PrintStream captureStream;
        Object value = null;
        Throwable failure = null;
        try {
            captureStream = new PrintStream(captured, true, "UTF-8");
            System.setOut(captureStream);
            try {
                value = action.run();
            } catch (Throwable error) {
                failure = error;
            } finally {
                captureStream.flush();
                System.setOut(PROTOCOL);
                captureStream.close();
            }
        } catch (Throwable error) {
            System.setOut(PROTOCOL);
            failure = error;
        }

        String actual;
        if (failure != null) {
            actual = failure.getClass().getSimpleName() + ": " + String.valueOf(failure.getMessage());
        } else if (compareOutput) {
            actual = captured.toString(StandardCharsets.UTF_8).replaceAll("(?:\\\\r?\\\\n)+$", "");
            if (captured.truncated) actual += " [output truncated]";
        } else {
            actual = String.valueOf(value);
        }
        String encodedActual = Base64.getEncoder().encodeToString(actual.getBytes(StandardCharsets.UTF_8));
        PROTOCOL.println("@@OOPLAB@@" + (char) 9 + id + (char) 9 + expected.equals(actual) + (char) 9 + encodedActual);
    }
}
`;
}

function parseHarnessResults(stdout, tests) {
  const received = new Map();
  for (const line of stdout.split(/\r?\n/)) {
    if (!line.startsWith("@@OOPLAB@@\t")) continue;
    const [, id, passed, encodedActual] = line.split("\t");
    if (!id || !["true", "false"].includes(passed) || !encodedActual) continue;
    received.set(id, {
      passed: passed === "true",
      actual: Buffer.from(encodedActual, "base64").toString("utf8")
    });
  }
  return tests.map((test) => {
    const result = received.get(test.id);
    return {
      id: test.id,
      name: test.name,
      input: test.input,
      expected: test.expected,
      actual: result ? result.actual : "Test process exited before returning a result.",
      passed: Boolean(result && result.passed)
    };
  });
}

async function runTests(challengeId, source, commands) {
  const challenge = challengeTests[challengeId];
  if (!challenge) throw new HttpError(400, "Unknown coding challenge.");
  if (typeof source !== "string" || source.trim().length === 0) throw new HttpError(400, "Java source code is required.");
  if (source.length > MAX_SOURCE_CHARS) throw new HttpError(413, `Java source must be ${MAX_SOURCE_CHARS} characters or fewer.`);

  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "oops-lab-"));
  const harnessName = `OopLabHarness${randomBytes(6).toString("hex")}`;
  const solution = challenge.wrapMethod ? `class UserSolution {\n${source}\n}\n` : source;
  try {
    const javaCommands = await resolveJavaCommands(commands);
    await fs.writeFile(path.join(directory, "UserSolution.java"), solution, "utf8");
    await fs.writeFile(path.join(directory, `${harnessName}.java`), buildHarness(harnessName, challenge.cases), "utf8");

    const compilation = await runProcess(javaCommands.javac, [
      "-encoding", "UTF-8",
      "-proc:none",
      "-d", directory,
      path.join(directory, "UserSolution.java"),
      path.join(directory, `${harnessName}.java`)
    ], directory, COMPILE_TIMEOUT_MS);
    if (compilation.error && compilation.error.code === "ENOENT") {
      throw new HttpError(503, "Java compiler not found. Install JDK 17 or newer and add its bin directory to PATH or JAVA_HOME.");
    }
    if (compilation.error) throw new HttpError(500, "Could not start the Java compiler.");
    if (compilation.timedOut) {
      return { status: "compile-timeout", diagnostics: "Compilation exceeded the 20 second time limit." };
    }
    if (compilation.outputLimitExceeded) {
      return { status: "compile-error", diagnostics: "Compiler output exceeded the 128 KB limit." };
    }
    if (compilation.code !== 0) {
      return {
        status: "compile-error",
        diagnostics: `${compilation.stdout}${compilation.stderr}`.trim().slice(0, MAX_PROCESS_OUTPUT)
      };
    }

    const execution = await runProcess(javaCommands.java, [
      "-Xms16m",
      "-Xmx128m",
      "-Xss1m",
      "-XX:ActiveProcessorCount=1",
      "-cp", directory,
      harnessName
    ], directory, RUN_TIMEOUT_MS);
    if (execution.error && execution.error.code === "ENOENT") {
      throw new HttpError(503, "Java runtime not found. Install JDK 17 or newer and add its bin directory to PATH or JAVA_HOME.");
    }
    if (execution.error) throw new HttpError(500, "Could not start the Java runtime.");
    if (execution.timedOut) {
      return { status: "timeout", diagnostics: "Execution exceeded the 4 second time limit." };
    }
    if (execution.outputLimitExceeded) {
      return { status: "runtime-error", diagnostics: "Program output exceeded the 128 KB limit." };
    }
    const cases = parseHarnessResults(execution.stdout, challenge.cases);
    if (execution.code !== 0 && cases.every((testCase) => testCase.actual === "Test process exited before returning a result.")) {
      return {
        status: "runtime-error",
        diagnostics: `${execution.stderr}${execution.stdout}`.trim().slice(0, MAX_PROCESS_OUTPUT) || `Java process exited with code ${execution.code}.`
      };
    }
    return { status: "complete", cases };
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
}

async function resolveJavaCommands(commands) {
  if (commands.explicit) return commands;
  const executableSuffix = process.platform === "win32" ? ".exe" : "";
  const homes = [];
  if (process.env.JAVA_HOME) homes.push(process.env.JAVA_HOME);
  for (const root of DEFAULT_JDK_ROOTS) {
    try {
      const entries = await fs.readdir(root, { withFileTypes: true });
      entries
        .filter((entry) => entry.isDirectory() && /(?:jdk|temurin|corretto)/i.test(entry.name))
        .sort((left, right) => right.name.localeCompare(left.name, undefined, { numeric: true }))
        .forEach((entry) => homes.push(path.join(root, entry.name)));
    } catch (error) {
      if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
    }
  }
  const checked = new Set();
  for (const home of homes) {
    const normalizedHome = path.resolve(home);
    if (checked.has(normalizedHome)) continue;
    checked.add(normalizedHome);
    const bin = path.join(normalizedHome, "bin");
    const javac = path.join(bin, `javac${executableSuffix}`);
    const java = path.join(bin, `java${executableSuffix}`);
    try {
      await Promise.all([fs.access(javac), fs.access(java)]);
      return { javac, java, explicit: false };
    } catch {
      continue;
    }
  }
  return commands;
}

function createAppServer(options = {}) {
  const commands = {
    javac: options.javacCommand || (process.env.JAVA_HOME
      ? path.join(process.env.JAVA_HOME, "bin", process.platform === "win32" ? "javac.exe" : "javac")
      : (process.platform === "win32" ? "javac.exe" : "javac")),
    java: options.javaCommand || (process.env.JAVA_HOME
      ? path.join(process.env.JAVA_HOME, "bin", process.platform === "win32" ? "java.exe" : "java")
      : (process.platform === "win32" ? "java.exe" : "java")),
    explicit: Boolean(options.javacCommand || options.javaCommand)
  };
  const server = http.createServer(async (request, response) => {
    const expectedHost = `127.0.0.1:${server.address() ? server.address().port : PORT}`;
    if (request.headers.host !== expectedHost) {
      respondJson(response, 403, { error: "Use the local app address shown in the terminal." });
      return;
    }
    const url = new URL(request.url, `http://${expectedHost}`);
    if (url.pathname === "/api/run-tests") {
      if (request.method !== "POST") {
        response.writeHead(405, { Allow: "POST" });
        response.end("Method not allowed.");
        return;
      }
      const expectedOrigin = `http://${expectedHost}`;
      if (request.headers.origin !== expectedOrigin) {
        respondJson(response, 403, { error: "Requests must come from this local OOPs Lab page." });
        return;
      }
      if (activeRuns >= MAX_ACTIVE_RUNS) {
        respondJson(response, 429, { error: "The local runner is busy. Try again in a moment." });
        return;
      }
      activeRuns += 1;
      try {
        const body = await readJson(request);
        if (!body || typeof body !== "object" || Array.isArray(body)) {
          throw new HttpError(400, "Request body must be an object.");
        }
        const result = await runTests(body.challengeId, body.source, commands);
        respondJson(response, 200, result);
      } catch (error) {
        if (error instanceof HttpError) {
          respondJson(response, error.status, { error: error.message });
        } else {
          console.error("Local Java test run failed.", error);
          respondJson(response, 500, { error: "The local runner could not complete this request." });
        }
      } finally {
        activeRuns -= 1;
      }
      return;
    }

    if (request.method !== "GET") {
      response.writeHead(405, { Allow: "GET" });
      response.end("Method not allowed.");
      return;
    }
    const files = {
      "/": "index.html",
      "/index.html": "index.html",
      "/styles.css": "styles.css",
      "/app.js": "app.js"
    };
    const filename = files[url.pathname];
    if (!filename) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found.");
      return;
    }
    try {
      const content = await fs.readFile(path.join(ROOT, filename));
      const contentType = filename.endsWith(".html") ? "text/html; charset=utf-8"
        : filename.endsWith(".css") ? "text/css; charset=utf-8"
          : "text/javascript; charset=utf-8";
      response.writeHead(200, {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; connect-src 'self'; img-src 'self' data:"
      });
      response.end(content);
    } catch (error) {
      console.error(`Could not serve ${filename}.`, error);
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Could not read the app file.");
    }
  });
  return server;
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, "127.0.0.1", () => {
    console.log(`OOPs Lab is available at http://127.0.0.1:${PORT}`);
    console.log("Java submissions run locally with your account permissions; the runner is not a security sandbox.");
  });
}

module.exports = {
  createAppServer,
  runTests,
  challengeTests,
  resolveJavaCommands,
  buildHarness,
  parseHarnessResults
};

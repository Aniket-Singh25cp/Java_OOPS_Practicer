# OOPs Lab

## Run the app and Java tests locally

Install Node.js 18+ and a Java Development Kit (JDK) 17+. Make sure `java` and `javac` are available on `PATH`, or set `JAVA_HOME` to the JDK folder.
If you install the JDK while VS Code is open, restart VS Code or open a terminal that has refreshed its environment variables.

From this folder, run:

```powershell
npm start
```

Open the local address printed in the terminal (by default, `http://127.0.0.1:4173`). Use **Submit & run tests** to compile the current challenge and run its test cases. Compilation diagnostics and each test's expected and actual output are shown in the workspace.

The local Java runner executes with your Windows account permissions and is not sandboxed. Only run code you trust.

## Deploy to Vercel with sandboxed Java tests

The deployed app sends test submissions to Judge0 CE (`https://ce.judge0.com`) for sandboxed execution. This default endpoint does not require an account or API key, but it is a shared service and may apply availability or request limits.

For a managed RapidAPI plan, add these variables under the Vercel project's **Settings → Environment Variables**:

- `JUDGE0_API_URL`: `https://judge0-ce.p.rapidapi.com`
- `JUDGE0_API_KEY`: your private RapidAPI key. Never add it to browser JavaScript, chat, or source control.
- `JUDGE0_RAPIDAPI_HOST`: `judge0-ce.p.rapidapi.com` (optional; this is the default for that endpoint).

Select **Production**, **Preview**, and **Development** environments as needed, then redeploy after adding or changing the key. Submissions are sent to Judge0. The Vercel function applies per-run time, memory, process, and request-size limits; its in-memory rate limit is best-effort per function instance.

Deploy the project root using the Vercel CLI or connect a Git repository. The frontend is served as static assets from `dist/`, while `api/run-tests.js` runs the Judge0 integration. For Git-based deployments, commit the generated `dist/` files; run `npm run build` after frontend changes and before pushing so the deployed assets stay in sync with the source files.

Run the app checks with:

```powershell
npm test
```

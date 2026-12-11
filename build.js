const fs = require("node:fs/promises");
const path = require("node:path");

const root = __dirname;
const outputDirectory = path.join(root, "dist");
const assets = ["index.html", "app.js", "styles.css"];

async function build() {
  await fs.rm(outputDirectory, { recursive: true, force: true });
  await fs.mkdir(outputDirectory, { recursive: true });
  await Promise.all(assets.map((asset) =>
    fs.copyFile(path.join(root, asset), path.join(outputDirectory, asset))
  ));
}

build().catch((error) => {
  console.error("Could not build the static OOPs Lab assets.", error);
  process.exitCode = 1;
});

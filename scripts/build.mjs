import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const candidates = process.platform === "win32"
  ? [path.join(root, ".venv", "Scripts", "python.exe"), "python"]
  : [path.join(root, ".venv", "bin", "python"), "python3", "python"];
const python = process.env.PYTHON || candidates.find((candidate) =>
  candidate === "python" || candidate === "python3" || existsSync(candidate)
);

if (!python) {
  console.error("Python runtime not found. Install Python 3.11+ or create the project .venv.");
  process.exit(1);
}

const result = spawnSync(python, ["app/build.py"], { cwd: root, stdio: "inherit" });
if (result.error) {
  console.error(`Unable to start Python build: ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status ?? 1);

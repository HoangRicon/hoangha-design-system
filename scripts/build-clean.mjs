import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";

rmSync(".next", { recursive: true, force: true });
execFileSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  {
    stdio: "inherit",
    env: process.env,
  },
);

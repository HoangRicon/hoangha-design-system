import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import config from "../next.config.ts";

execFileSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  {
    stdio: "inherit",
    env: { ...process.env, HOANGHA_PAGES_EXPORT: "1" },
  },
);

const redirects = await config.redirects?.();
const lines = (redirects ?? []).map(({ source, destination, permanent }) =>
  [source, destination, permanent ? 301 : 302].join(" "),
);
writeFileSync("out/_redirects", lines.join("\n") + "\n");

import { execFileSync } from "node:child_process";
import {
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
  copyFileSync,
  readdirSync,
  mkdtempSync,
  rmSync,
} from "node:fs";
import { join, resolve, dirname } from "node:path";
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const exportsMap = {
  ".": "index",
  "./layout": "layout/index",
  "./logo": "logo",
  "./actions": "actions/index",
  "./display": "display/index",
  "./forms": "forms/index",
  "./feedback": "feedback/index",
  "./route-event": "feedback/route-event",
  "./overlays": "overlays/index",
  "./navigation": "navigation/index",
  "./provider": "provider",
  "./preferences": "preferences",
  "./variants": "foundation/variants",
  "./loading": "loading",
  "./data-grid": "data-grid/index",
  "./work": "work/index",
  "./charts": "report-chart",
  "./report-chart": "report-chart",
  "./pickers": "pickers",
  "./editor": "editor",
  "./uploader": "uploader",
};
const peers = { react: "^19.0.0", "react-dom": "^19.0.0" };
const optional = [
  "@fullcalendar/",
  "@tiptap/",
  "@tanstack/",
  "react-dropzone",
  "recharts",
  "date-fns",
  "@mui/x-date-pickers",
];
const dependencies = {},
  peerDependenciesMeta = {};
for (const [name, version] of Object.entries(pkg.dependencies)) {
  if (optional.some((prefix) => name.startsWith(prefix))) {
    peers[name] = version;
    peerDependenciesMeta[name] = { optional: true };
  } else if (
    ![
      "next",
      "react",
      "react-dom",
      "@mui/material-nextjs",
      "@mui/x-tree-view",
      "keen-slider",
      "flag-icons",
    ].includes(name)
  )
    dependencies[name] = version;
}
const entries = Object.fromEntries(
  Object.entries(exportsMap).map(([key, file]) => [
    key,
    {
      types: "./" + file + ".d.ts",
      import: "./" + file + ".js",
      default: "./" + file + ".js",
    },
  ]),
);
const manifest = {
  name: "@hoangha/ui",
  version: pkg.version,
  type: "module",
  license: "UNLICENSED",
  sideEffects: ["**/*.css"],
  dependencies,
  peerDependencies: peers,
  peerDependenciesMeta,
  exports: {
    ...entries,
    "./styles.css": "./styles/index.css",
    "./layout.css": "./layout/shell.css",
    "./work.css": "./work/styles.css",
    "./fonts.css": "./styles/fonts.css",
  },
};
const dist = resolve("dist");
mkdirSync(dist, { recursive: true });
const stage = mkdtempSync(join(dist, "ui-pack-"));
const run = (...args) =>
  execFileSync(process.execPath, args, { stdio: "inherit" });
try {
  run(
    "node_modules/typescript/bin/tsc",
    "-p",
    "tsconfig.ui.json",
    "--outDir",
    stage,
  );
  for (const rel of readdirSync("src/ui", { recursive: true })) {
    if (!rel.endsWith(".css")) continue;
    const dest = join(stage, rel);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(join("src/ui", rel), dest);
  }
  // Dùng đường dẫn ESM đầy đủ cho cả import động và tệp khai báo kiểu.
  for (const rel of readdirSync(stage, { recursive: true })) {
    if (!/\.(js|d\.ts)$/.test(rel)) continue;
    const file = join(stage, rel);
    const src = readFileSync(file, "utf8").replace(
      /(from\s+|import\s*\()(["'])(\.[^"']*)\2/g,
      (_, prefix, q, id) => {
        const base = resolve(dirname(file), id);
        const suffix = existsSync(base + ".js") ? ".js" : "/index.js";
        if (!existsSync(base + suffix))
          throw Error("Không tìm thấy " + id + " trong " + rel);
        return prefix + q + id + suffix + q;
      },
    );
    writeFileSync(file, src);
  }
  for (const dest of Object.values(exportsMap))
    for (const ext of [".js", ".d.ts"])
      if (!existsSync(join(stage, dest + ext))) throw Error(dest + ext);
  writeFileSync(join(stage, "package.json"), JSON.stringify(manifest, null, 2));
  if (existsSync("docs/su-dung-ui.md"))
    copyFileSync("docs/su-dung-ui.md", join(stage, "README.md"));
  run(
    process.env.npm_execpath,
    "pack",
    stage,
    "--pack-destination",
    dist,
    "--silent",
  );
} finally {
  if (dirname(stage) === dist) rmSync(stage, { recursive: true, force: true });
}

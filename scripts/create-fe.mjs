import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  copyFileSync,
} from "node:fs";
import { join, basename, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = process.argv[2];
if (!target || process.argv.length !== 3)
  throw Error("Dùng npm run create:fe -- ../ten-du-an");
const dest = resolve(process.cwd(), target);
if (existsSync(dest))
  throw Error(
    "Thư mục đã tồn tại. Hãy chọn thư mục mới để giữ nguyên dữ liệu.",
  );
const name = basename(dest)
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replaceAll("đ", "d")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");
if (!name || name.length > 200)
  throw Error("Tên thư mục cần có chữ Latin hoặc chữ số và tối đa 200 ký tự.");
const read = (p) => readFileSync(join(root, p), "utf8");
const template = "examples/next/";
const pkg = JSON.parse(read(template + "package.json"));
const version = JSON.parse(read("package.json")).version;
const archive = "hoangha-ui-" + version + ".tgz";
execFileSync(process.execPath, [process.env.npm_execpath, "run", "pack:ui"], {
  cwd: root,
  stdio: "inherit",
});
mkdirSync(dirname(dest), { recursive: true });
mkdirSync(dest);
mkdirSync(join(dest, "app"));
mkdirSync(join(dest, "vendor"));
for (const file of [
  "next.config.ts",
  "tsconfig.json",
  "app/layout.tsx",
  "app/page.tsx",
  "app/icon.svg",
  "README.md",
]) {
  copyFileSync(join(root, template, file), join(dest, file));
}
writeFileSync(
  join(dest, "app/settings.ts"),
  read(template + "app/settings.ts").replace(
    '"service-desk"',
    JSON.stringify(name),
  ),
);
copyFileSync(join(root, "dist", archive), join(dest, "vendor", archive));
pkg.name = name;
pkg.dependencies["@hoangha/ui"] = "file:vendor/" + archive;
writeFileSync(join(dest, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
writeFileSync(
  join(dest, ".gitignore"),
  "node_modules/\n.next/\n.env*\n*.tsbuildinfo\nnext-env.d.ts\n",
);
console.log(
  "Đã tạo " + dest + "\nChạy trong thư mục mới\nnpm install\nnpm run dev",
);

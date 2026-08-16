import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "docs");
const basePath = "/yeyyee";
const productionUrl = "https://congzhao5211-web.github.io/yeyyee";

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(root, "dist", "client"), output, { recursive: true });

const response = await fetch("http://localhost:3001/");
if (!response.ok) {
  throw new Error(`Unable to render the production page: ${response.status}`);
}

const html = (await response.text())
  .replaceAll("/_next/", `${basePath}/_next/`)
  .replaceAll("http://localhost:3001/og.png", `${productionUrl}/og.png`);

await writeFile(path.join(output, "index.html"), html);
await writeFile(path.join(output, ".nojekyll"), "");

const cssDirectory = path.join(output, "_next", "static", "css");
for (const filename of await readdir(cssDirectory)) {
  if (!filename.endsWith(".css")) continue;
  const cssPath = path.join(cssDirectory, filename);
  const css = (await readFile(cssPath, "utf8")).replaceAll("url(/", `url(${basePath}/`);
  await writeFile(cssPath, css);
}

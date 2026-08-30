import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the dawn.CC.FM home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="zh-CN"/i);
  assert.match(html, /<title>dawn\.CC\.FM — R&amp;B Only<\/title>/i);
  assert.match(html, /Welcome to CC(?:&apos;|&#x27;|')s FM/i);
  assert.match(html, /发现 R&amp;B/);
  assert.match(html, /Busking In the SunLight/);
  assert.match(html, /The Weeknd/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/i);
});

test("keeps the project identity and media credits in source control", async () => {
  const [layout, page, packageText, audioNotice] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../public/audio/NOTICE.md", import.meta.url), "utf8"),
  ]);
  const packageJson = JSON.parse(packageText);

  assert.equal(packageJson.name, "dawn-cc-fm");
  assert.match(layout, /title:\s*"dawn\.CC\.FM — R&B Only"/);
  assert.match(layout, /description:\s*"深海蓝色的 R&B 唱片体验/);
  assert.match(page, /const tracks:\s*Track\[\]/);
  assert.match(page, /const artists:\s*Artist\[\]/);
  assert.match(page, /const navItems\s*=/);
  assert.match(page, /audio-ssl\.itunes\.apple\.com/);
  assert.match(audioNotice, /Free Music Archive/i);
  assert.match(audioNotice, /CC0 1\.0 Universal/i);
});

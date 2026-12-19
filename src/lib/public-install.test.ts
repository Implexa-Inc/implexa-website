import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { renderSkillDescription } from "./skill-display.ts";
import { publicSource } from "./public-source.ts";

test("installation surfaces use a guide and never pipe downloads into a shell or copy commands", () => {
  for (const root of ["src/app", "src/components", "content"]) {
    for (const entry of readdirSync(root, { recursive: true })) {
      if (!/\.(?:tsx?|mdx?)$/.test(entry)) continue;
      const file = join(root, entry);
      assert.doesNotMatch(readFileSync(file, "utf8"),
        /(?:curl|wget)[^\n]*\|\s*(?:ba)?sh\b|clipboard\.writeText|core\.implexa\.ai\/install(?:-for-codex)?\.sh/i, file);
    }
  }
  for (const page of ["src/app/page.tsx", "src/app/built-with-ai/page.tsx"]) {
    assert.match(readFileSync(page, "utf8"), /href="\/install"/);
  }
});

test("a deliberate download identifies the publisher, destination and optional installer sources", () => {
  const guide = readFileSync("src/app/install/page.tsx", "utf8");
  assert.match(guide, /Signed by Implexa Inc\./);
  assert.match(guide, /https:\/\/app\.implexa\.ai\/download\/macos/);
  assert.match(guide, /<a href=\{MAC_DOWNLOAD_URL\}/);
  assert.doesNotMatch(guide, /useEffect|window\.location|autoFocus|\.click\(/);
  for (const repo of ["implexa-releases", "implexa-claude-plugin", "implexa-codex-plugin"]) {
    assert.ok(guide.includes("https://github.com/Implexa-Inc/" + repo + "/"));
  }
  assert.match(readFileSync("src/components/site-header.tsx", "utf8"), /Implexa Inc\..*app\.implexa\.ai/);
});

test("generated skill descriptions retain formatting without external content or controls", async () => {
  const html = await renderSkillDescription("## Guide\n\n**Read** [details](https://example.org) ![art](https://example.org/art)\n\n<form><button>Sign in</button></form>\n\n<iframe></iframe>\n\n<p class='example'>Body</p>");
  assert.match(html, /<h2>Guide<\/h2>/);
  assert.match(html, /<strong>Read<\/strong> details/);
  assert.match(html, /<p>Body<\/p>/);
  assert.doesNotMatch(html, /example\.org|<img|<a\b|iframe|form|class=|button|Sign in/);
});

test("external source references must be HTTPS with no embedded account", () => {
  assert.equal(publicSource("https://example.org/project"), "https://example.org/project");
  for (const url of [undefined, "http://example.org", "https://user@example.org/", "/relative"]) {
    assert.equal(publicSource(url), undefined);
  }
});

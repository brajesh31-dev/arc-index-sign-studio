const assert = require("node:assert/strict"), fs = require("node:fs"),
  path = require("node:path"), http = require("node:http"),
  { chromium } = require("playwright");
const root = path.resolve(__dirname, "../site"), prefix = "/arc-index-sign-studio/",
  known = new Set(fs.readdirSync(root, {
    recursive: true
  }).filter(f => fs.statSync(path.join(root, f)).isFile())), mime = {
  ".html": "text/html", ".mjs": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain"
};
const server = http.createServer((req, res) => {
  let u = new URL(req.url, "http://localhost"),
    file = u.pathname === prefix ? "index.html" : u.pathname.startsWith(prefix)
      ? u.pathname.slice(prefix.length) : "";
  let ok = known.has(file);
  if (!ok) file = "404.html";
  res.writeHead(ok ? 200: 404, {
    "Content-Type": mime [path.extname(file)] || "text/plain"
  });
  res.end(fs.readFileSync(path.join(root, file)));
});
async function journey(browser, url, width, motion) {
  const ctx = await browser.newContext({
    viewport: {
      width, height: 850
    }, hasTouch: width <= 390, reducedMotion: motion
  });
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  assert.equal((await page.goto(url)).status(), 200);
  const l = id => page.locator("#" + id), read = id => l(id).textContent();
  await l("count").waitFor();
  assert.equal(await read("count"), "14");
  assert.equal(await page.locator("#glyphs text").count(), 14);
  const before = await l("arc").getAttribute("d");
  await l("label").fill("AB");
  await l("radius").focus();
  await page.keyboard.press("End");
  await l("start").focus();
  await page.keyboard.press("Home");
  await l("sweep").focus();
  await page.keyboard.press("End");
  await l("tracking").focus();
  await page.keyboard.press("End");
  await l("align").selectOption({
    value: "start"
  });
  assert.equal(await read("count"), "14");
  assert.equal(await l("arc").getAttribute("d"), before);
  const apply = page.getByRole("button", {
    name: "Apply plate"
  });
  if (width <= 390) await apply.tap();
  else await apply.click();
  assert.equal(await read("count"), "2");
  assert.equal(await read("step"), "150.00°");
  assert.equal(await read("history"), "1");
  const g = page.locator("#glyphs text").first();
  assert.ok(Math.abs(Number(await g.getAttribute("x")) -
    (160 + 130 * Math.cos(-105 * Math.PI / 180))) < 1e-5);
  assert.ok((await g.getAttribute("transform")).startsWith("rotate(-15 "));
  await l("inspect").selectOption({
    value: "1"
  });
  assert.ok((await read("inspection")).includes("45.00°"));
  assert.equal(await page.locator("#glyphs .selected").getAttribute("data-slot"),
    "1");
  await l("undo").click();
  assert.equal(await read("count"), "14");
  assert.equal(await l("radius").inputValue(), "105");
  assert.equal(await l("align").inputValue(), "center");
  await l("label").fill("");
  await apply.click();
  assert.equal(await read("count"), "0");
  assert.ok(await l("inspect").isDisabled());
  await l("reset").click();
  assert.equal(await read("history"), "0");
  assert.equal(await read("count"), "14");
  await page.locator('[data-preset="halo"]').click();
  assert.equal(await l("radius").inputValue(), "120");
  assert.equal(await read("count"), "13");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    true);
  assert.equal((await page.goto(url + "absent")).status(), 404);
  assert.deepEqual(errors, []);
  await ctx.close();
}

(async () => {
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH, headless: true, args: ["--no-sandbox"]
  });
  try {
    for (const width of [1280, 768, 390, 320]) for (const motion of ["reduce", "no-preference"])
      await journey(browser, "http://127.0.0.1:" + server.address().port + prefix, width, motion);
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => {
  console.error(e);
  server.close();
  process.exitCode = 1;
});

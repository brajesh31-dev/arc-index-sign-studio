import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT, cleanLabel, normalize, layout, createBench } from "../site/model.mjs";
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + " != " + b);
test("independent angular and Cartesian oracle", () => {
  let cases = 0;
  for (const n of [0, 1, 2, 5, 18])
  for (const radius of [60, 73, 105, 130])
  for (const start of [-180, -155, -90, 0, 90, 180])
  for (const sweep of [30, 90, 179, 180, 181, 250, 300])
  for (const tracking of [50, 65, 82, 100])
  for (const align of ["start", "center", "end"]) {
    const m = layout({
      label: "A".repeat(n), radius, start, sweep, tracking, align
    });
    assert.equal(m.glyphs.length, n);
    near(m.arcLength, 2 * Math.PI * radius * sweep / 360);
    const occupied = n ? sweep * tracking / 100: 0, left = sweep - occupied,
      first = start + (align === "start" ? 0: align === "end" ? left: left / 2);
    for (let i = 0; i < n; i++) {
      const angle = first + occupied *(2 * i + 1) /(2 * n), g = m.glyphs[i];
      near(g.angle, angle);
      near(g.rotation - 90, angle);
      near(Math.hypot(g.x - 160, g.y - 160), radius);
      near((g.x - 160) / radius, Math.sin((90 - angle) * Math.PI / 180));
      near((g.y - 160) / radius, Math.cos((90 - angle) * Math.PI / 180));
      assert.ok(angle >= start && angle <= start + sweep);
    }
    cases++;
  }
  assert.equal(cases, 10080);
});
test("bounded cleanup and transactions", () => {
  assert.equal(cleanLabel("a🙂<&-z"), "A&-Z");
  const m = normalize({
    label: "X".repeat(100), radius: 999, start: -999, sweep: 0, tracking: 99.9,
    align: "invalid"
  });
  assert.deepEqual(m, {
    label: "X".repeat(18), radius: 130, start: -180, sweep: 30, tracking: 100,
    align: "center"
  });
  const b = createBench();
  assert.equal(b.apply(DEFAULT), false);
  for (let i = 0; i < 40; i++) b.apply({
    ...DEFAULT, radius: 60 + i
  });
  assert.equal(b.depth, 32);
  assert.equal(b.state.radius, 99);
  assert.ok(b.undo());
  assert.equal(b.state.radius, 98);
  b.reset();
  assert.deepEqual(b.state, DEFAULT);
  assert.equal(b.depth, 0);
  assert.equal(b.undo(), false);
  assert.equal(layout({
    label: ""
  }).glyphs.length, 0);
});

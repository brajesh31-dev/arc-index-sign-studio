import { DEFAULT, cleanLabel, layout, createBench } from "./model.mjs";
const $ = id => document.getElementById(id), 
  ids = ["label", "radius", "start", "sweep", "tracking", "align"],
  bench = createBench(), svgNS = "http://www.w3.org/2000/svg";
const presets = {
  ribbon: {
    label: "RIBBON / STUDY".replace("/", ""), radius: 90, start: -150,
    sweep: 150, tracking: 70, align: "start"
  }, halo: {
    label: "HALO IN PAPER", radius: 120, start: -180, sweep: 300, tracking: 95,
    align: "center"
  }, offset: {
    label: "OFFSET INDEX", radius: 100, start: -130, sweep: 260, tracking: 65,
    align: "end"
  }
};
let index = 0;
function draft() {
  return Object.fromEntries(ids.map(k => [k, $(k).value]));
}
function sync() {
  for (const k of ids) $(k).value = String(bench.state[k]);
  draftRead();
}
function draftRead() {
  for (const k of ["radius", "start", "sweep", "tracking"])
    $(k + "-value").textContent = $(k).value + (k === "tracking" ? "%" : k === "radius" ? "" : "°");
}
function inspection(m) {
  const g = m.glyphs[index];
  $("inspection").textContent = g
    ? "Slot " + (index + 1) + " · " + (g.char === " " ? "space" : g.char) + " · " + g.angle.toFixed(2)
      + "° · (" + g.x.toFixed(2) + ", " + g.y.toFixed(2) + ")"
    : "No characters to inspect.";
}
function render(message) {
  const m = layout(bench.state), g = $("glyphs"), sel = $("inspect");
  g.replaceChildren();
  sel.replaceChildren();
  index = Math.min(index, Math.max(0, m.glyphs.length - 1));
  $("arc").setAttribute("d",
    "M " + m.startPoint.x + " " + m.startPoint.y + " A " + m.radius + " " + m.radius +
    " 0 " + (m.sweep > 180 ? 1 : 0) + " 1 " + m.endPoint.x + " " + m.endPoint.y);
  $("origin").setAttribute("cx", m.startPoint.x);
  $("origin").setAttribute("cy", m.startPoint.y);
  m.glyphs.forEach((v, i) => {
    const node = document.createElementNS(svgNS, "text");
    node.setAttribute("x", v.x);
    node.setAttribute("y", v.y);
    node.setAttribute("transform", "rotate(" + v.rotation + " " + v.x + " " + v.y + ")");
    node.setAttribute("data-slot", String(i));
    node.setAttribute("class", i === index ? "selected": "");
    node.textContent = v.char;
    g.append(node);
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = "Slot " +(i + 1) + " · " +(v.char === " " ? "space": v.char);
    sel.append(o);
  });
  sel.disabled = !m.glyphs.length;
  sel.value = String(index);
  $("plate-title").textContent = "Circular label preview: " +(m.label || "empty");
  $("count").textContent = m.glyphs.length;
  $("length").textContent = m.arcLength.toFixed(2);
  $("step").textContent = m.step.toFixed(2) + "°";
  $("history").textContent = bench.depth;
  $("undo").disabled = !bench.depth;
  $("status").textContent = message;
  inspection(m);
}
$("settings").addEventListener("input", () => {
  draftRead();
  $("status").textContent = "Draft changed. Apply to update the plate.";
});
$("label").addEventListener("input", () => {
  $("label").value = cleanLabel($("label").value);
});
$("settings").addEventListener("submit", e => {
  e.preventDefault();
  const ok = bench.apply(draft());
  sync();
  render(ok ? "Plate registered.": "No change.");
});
$("undo").addEventListener("click", () => {
  bench.undo();
  sync();
  render("Previous plate restored.");
});
$("reset").addEventListener("click", () => {
  bench.reset();
  index = 0;
  sync();
  render("Opening plate restored.");
});
$("inspect").addEventListener("change", () => {
  index = Number($("inspect").value);
  render("Character selected.");
});
for (const b of document.querySelectorAll("[data-preset]")) b.addEventListener("click", () => {
  bench.apply(presets[b.dataset.preset]);
  index = 0;
  sync();
  render("Specimen registered.");
  $("bench").scrollIntoView({
    block: "start"
  });
});
sync();
render("Opening plate.");

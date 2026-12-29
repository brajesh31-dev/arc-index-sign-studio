export const DEFAULT = Object.freeze({
  label: "FORM IN MOTION", radius: 105, start: -155, sweep: 250, tracking: 82,
  align: "center"
});
export const cleanLabel = s => String(s ?? "").toUpperCase().replace(/[^A-Z0-9 .&-]/g, "").slice(0, 18);
const bound = (x, min, max, fallback) => {
  const n = Number(x);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : fallback;
};

export function normalize(s = {}) {
  return {
    label: cleanLabel(s.label ?? DEFAULT.label),
    radius: bound(s.radius, 60, 130, 105),
    start: bound(s.start, -180, 180, -155),
    sweep: bound(s.sweep, 30, 300, 250),
    tracking: bound(s.tracking, 50, 100, 82),
    align: ["start", "center", "end"].includes(s.align) ? s.align : "center"
  };
}
export function point(radius, angle) {
  const rad = angle * Math.PI / 180;
  return { x: 160 + radius * Math.cos(rad), y: 160 + radius * Math.sin(rad) };
}
export function layout(raw) {
  const s = normalize(raw), n = s.label.length,
    step = n ? s.sweep * s.tracking / (100 * n) : 0,
    span = step * n, free = s.sweep - span,
    offset = s.align === "start" ? 0 : s.align === "end" ? free : free / 2;
  const glyphs = Array.from(s.label, (char, i) => {
    const angle = s.start + offset + step * (i + .5);
    return { char, angle, rotation: angle + 90, ...point(s.radius, angle) };
  });
  return {
    ...s, step, span, offset, glyphs,
    arcLength: s.radius * s.sweep * Math.PI / 180,
    startPoint: point(s.radius, s.start),
    endPoint: point(s.radius, s.start + s.sweep)
  };
}
export function createBench(input = DEFAULT) {
  let current = normalize(input), history = [];
  return Object.freeze({
    get state() { return { ...current }; },
    get depth() { return history.length; },
    apply(draft) {
      const next = normalize(draft);
      if (JSON.stringify(next) === JSON.stringify(current)) return false;
      history.push(current);
      if (history.length > 32) history.shift();
      current = next;
      return true;
    },
    undo() {
      if (!history.length) return false;
      current = history.pop();
      return true;
    },
    reset() {
      current = normalize(input);
      history = [];
    }
  });
}

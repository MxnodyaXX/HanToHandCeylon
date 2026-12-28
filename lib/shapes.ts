// Cut-out ("notched") shapes used with clip-path: path().
// Each shape is a polygon of [x, y, cornerRadius] points built from the element's
// real pixel size, so notches keep a fixed size instead of stretching.
// Keep the numbers here in sync with the matching CSS (badges/pills sit in the cut-outs).

export type Pt = [number, number, number?];
export type Shape = (w: number, h: number) => Pt[];

const f = (n: number) => Math.round(n * 10) / 10;

/** Polygon → SVG path with every corner rounded (works for inner and outer corners). */
export function roundedPath(pts: Pt[], defaultR = 20): string {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const [x, y, r0] = pts[i];
    const [px, py] = pts[(i - 1 + n) % n];
    const [nx, ny] = pts[(i + 1) % n];
    const l1 = Math.hypot(x - px, y - py) || 1;
    const l2 = Math.hypot(nx - x, ny - y) || 1;
    const r = Math.min(r0 ?? defaultR, l1 / 2, l2 / 2);
    const ax = x + ((px - x) / l1) * r, ay = y + ((py - y) / l1) * r;
    const bx = x + ((nx - x) / l2) * r, by = y + ((ny - y) / l2) * r;
    d += `${i === 0 ? "M" : " L"} ${f(ax)} ${f(ay)} Q ${f(x)} ${f(y)} ${f(bx)} ${f(by)}`;
  }
  return d + " Z";
}

/**
 * Hero photo: V-notch at the top centre (buttons sit in it) and two cut-out
 * tabs at the bottom corners (info badges sit in them).
 * CSS mirror: notch height 64px; tabs = min(310px, 25%) wide × 76px tall.
 */
export const heroShape: Shape = (w, h) => {
  const r = 28, c = w / 2;
  if (w < 700) {
    const nw = w * 0.48, nd = 58;
    return [[0, 0, r], [c - nw, 0, 18], [c - nw * 0.84, nd, 18], [c + nw * 0.84, nd, 18], [c + nw, 0, 18], [w, 0, r], [w, h, r], [0, h, r]];
  }
  const nw = Math.min(300, w * 0.22), nd = 64;
  const tw = Math.min(310, w * 0.25), th = 76;
  return [
    [0, 0, r], [c - nw, 0, 26], [c - nw * 0.55, nd, 26], [c + nw * 0.55, nd, 26], [c + nw, 0, 26], [w, 0, r],
    [w, h - th, r], [w - tw, h - th, 26], [w - tw, h, 26],
    [tw, h, 26], [tw, h - th, 26], [0, h - th, r],
  ];
};

/**
 * Dark card with a raised "folder tab" in the top centre.
 * CSS mirror: tab height 60px (44px under 700px wide).
 */
export const tabShape: Shape = (w, h) => {
  const r = 28, c = w / 2;
  const small = w < 700;
  const tw = small ? w * 0.4 : Math.min(330, w * 0.27);
  const th = small ? 44 : 60;
  const s = small ? 28 : 56;
  return [[0, th, r], [c - tw - s, th, 22], [c - tw, 0, 24], [c + tw, 0, 24], [c + tw + s, th, 22], [w, th, r], [w, h, r], [0, h, r]];
};

/**
 * Photo card with a notch cut up from the bottom centre for a label pill.
 * CSS mirror: notch = 72% wide × 40px tall.
 */
export const pillShape: Shape = (w, h) => {
  const r = 20, c = w / 2, pw = w * 0.36, ph = 40, s = 12;
  return [[0, 0, r], [w, 0, r], [w, h, r], [c + pw + s, h, 12], [c + pw, h - ph, 14], [c - pw, h - ph, 14], [c - pw - s, h, 12], [0, h, r]];
};

/**
 * Photo with a square bite taken out of the top-right corner (a round badge sits in it).
 * CSS mirror: bite = 116px (84px under 700px wide).
 */
export const cornerShape: Shape = (w, h) => {
  const r = 26, b = w < 700 ? 84 : 116;
  return [[0, 0, r], [w - b, 0, 22], [w - b, b, 26], [w, b, 22], [w, h, r], [0, h, r]];
};

/**
 * Wide frame with a short tab cut down from the top-left (a label sits in it).
 * CSS mirror: tab = min(300px, 46%) wide × 58px tall.
 */
export const labelShape: Shape = (w, h) => {
  const r = 26, tw = Math.min(300, w * 0.46), th = 58;
  return [[0, th, r], [tw, th, 22], [tw + 34, 0, 22], [w, 0, r], [w, h, r], [0, h, r]];
};

// Twinlight Atelier — scene definitions and the little vector painter that draws them.
// Every scene is a list of placed elements; the right-hand panel is the same list with a
// handful of edits applied (recolour, remove, add, resize, move, flip). Those edits are
// the differences the player hunts. Panel space is 640 x 480.

export const PW = 640, PH = 480;

const E = (id, kind, x, y, s, c, extra = {}) => ({ id, kind, x, y, s, c, ...extra });

export const SCENES = [
  {
    name: "Harbour at Dawn", sub: "Fishing boats, first light, gulls arguing over breakfast.",
    sky: ["#f7c873", "#fde8c8"], far: "#e8a37c", ground: "#2e7d8c", groundY: 330, par: 150,
    elements: [
      E("sun", "sun", 520, 92, 1, "#ffdf6b"),
      E("cloud1", "cloud", 120, 70, 1, "#fff3e0"), E("cloud2", "cloud", 330, 52, 0.8, "#ffe9d2"),
      E("cloud3", "cloud", 560, 160, 0.65, "#fff3e0"),
      E("birds", "birds", 210, 120, 1, "#5b4a68"),
      E("hillL", "hill", 60, 340, 1.6, "#c96f5a"), E("hillR", "hill", 600, 345, 1.3, "#b85c4e"),
      E("light", "lighthouse", 92, 332, 1, "#e4572e"),
      E("house1", "house", 215, 338, 0.9, "#f4e3c1", { roof: "#b84a39", win: "#ffd166" }),
      E("house2", "house", 305, 342, 0.75, "#f9efe0", { roof: "#7a4a63", win: "#ffd166" }),
      E("house3", "house", 470, 340, 0.85, "#efe0c8", { roof: "#2e6f73", win: "#ffd166" }),
      E("boat1", "boat", 180, 408, 1, "#c0392b", { sail: "#fff7e6" }),
      E("boat2", "boat", 420, 428, 0.8, "#2e6f73", { sail: "#ffe3a3" }),
      E("boat3", "boat", 545, 395, 0.6, "#7a4a63", { sail: "#fff7e6" }),
      E("lamp1", "lamp", 150, 345, 0.9, "#3d405b"), E("lamp2", "lamp", 395, 348, 0.9, "#3d405b"),
      E("buoy", "buoy", 300, 452, 1, "#e4572e"),
      E("cat", "cat", 255, 352, 0.8, "#3d405b"),
    ],
    diffs: [
      { id: "sun", type: "recolor", c: "#ffb347" },
      { id: "cloud2", type: "remove" },
      { id: "house1", type: "recolor", field: "roof", c: "#2e6f73" },
      { id: "boat1", type: "recolor", field: "sail", c: "#ffd166" },
      { id: "lamp2", type: "remove" },
      { id: "buoy", type: "move", dx: 46, dy: -8 },
      { id: "cat", type: "flip" },
    ],
  },
  {
    name: "Forest Cabin", sub: "Pine shade, a woodpile, and somebody's laundry day.",
    sky: ["#a8d8ea", "#e8f6ef"], far: "#7fb69e", ground: "#4a7c59", groundY: 350, par: 150,
    elements: [
      E("sun", "sun", 84, 78, 0.85, "#fff3b0"),
      E("cloud1", "cloud", 300, 64, 0.9, "#ffffff"), E("cloud2", "cloud", 520, 96, 0.7, "#f4fbff"),
      E("mt1", "mountain", 150, 352, 1.5, "#6a9a8b"), E("mt2", "mountain", 500, 352, 1.8, "#5b8a7a"),
      E("pine1", "pine", 60, 400, 1.2, "#2d6a4f"), E("pine2", "pine", 130, 420, 0.95, "#40916c"),
      E("pine3", "pine", 545, 405, 1.15, "#2d6a4f"), E("pine4", "pine", 600, 430, 0.85, "#40916c"),
      E("pine5", "pine", 470, 425, 0.8, "#35795a"),
      E("cabin", "house", 320, 395, 1.25, "#b08968", { roof: "#6f4e37", win: "#ffe8a3" }),
      E("chimneySmoke", "smoke", 372, 268, 1, "#ffffff"),
      E("fence", "fence", 205, 432, 1, "#8a6642"),
      E("flowers1", "flowers", 170, 455, 1, "#ef476f"), E("flowers2", "flowers", 440, 460, 1, "#ffd166"),
      E("mush", "mushrooms", 105, 452, 1, "#e4572e"),
      E("deer", "deer", 505, 448, 0.9, "#a9744f"),
      E("sign", "sign", 248, 448, 0.9, "#6f4e37"),
      E("birds", "birds", 420, 130, 0.9, "#38618c"),
    ],
    diffs: [
      { id: "pine2", type: "resize", f: 1.35 },
      { id: "cabin", type: "recolor", field: "win", c: "#8ecae6" },
      { id: "flowers1", type: "recolor", c: "#9b5de5" },
      { id: "deer", type: "remove" },
      { id: "sign", type: "flip" },
      { id: "cloud1", type: "move", dx: -52, dy: 14 },
      { id: "mush", type: "recolor", c: "#2a9d8f" },
    ],
  },
  {
    name: "Market Street", sub: "Awnings, crates of oranges, and one very patient cat.",
    sky: ["#ffd9a0", "#fff1d6"], far: "#e0a878", ground: "#b08968", groundY: 380, par: 165,
    elements: [
      E("sun", "sun", 580, 70, 0.8, "#ffdf6b"),
      E("cloud1", "cloud", 140, 58, 0.85, "#fff8ec"),
      E("b1", "house", 105, 380, 1.5, "#f4a261", { roof: "#9d4edd", win: "#fff3b0" }),
      E("b2", "house", 265, 380, 1.7, "#e9c46a", { roof: "#c0392b", win: "#fff3b0" }),
      E("b3", "house", 435, 380, 1.45, "#f1fa8c", { roof: "#2a9d8f", win: "#fff3b0" }),
      E("b4", "house", 575, 380, 1.6, "#f4a6c0", { roof: "#6a4c93", win: "#fff3b0" }),
      E("stall1", "stall", 180, 432, 1, "#e4572e", { goods: "#ff9f1c" }),
      E("stall2", "stall", 360, 438, 1.05, "#2a9d8f", { goods: "#ef476f" }),
      E("stall3", "stall", 520, 430, 0.95, "#6a4c93", { goods: "#ffd166" }),
      E("lamp1", "lamp", 70, 420, 1, "#3d405b"), E("lamp2", "lamp", 470, 424, 1, "#3d405b"),
      E("balloons", "balloons", 300, 300, 1, "#ef476f"),
      E("cat", "cat", 255, 452, 0.9, "#f4a261"),
      E("bike", "bike", 610, 448, 0.9, "#c0392b"),
      E("bunting", "bunting", 320, 150, 1, "#e4572e"),
      E("crates", "crates", 95, 452, 1, "#b08968"),
    ],
    diffs: [
      { id: "b2", type: "recolor", field: "roof", c: "#2a9d8f" },
      { id: "stall1", type: "recolor", field: "goods", c: "#8ac926" },
      { id: "balloons", type: "remove" },
      { id: "cat", type: "recolor", c: "#3d405b" },
      { id: "lamp1", type: "resize", f: 1.3 },
      { id: "bike", type: "flip" },
      { id: "bunting", type: "recolor", c: "#2a9d8f" },
      { id: "crates", type: "move", dx: 40, dy: 0 },
    ],
  },
  {
    name: "Observatory Hill", sub: "Night shift: telescope up, kettle on, stars counted twice.",
    sky: ["#1b263b", "#415a77"], far: "#2c3e5d", ground: "#22304a", groundY: 360, par: 165,
    elements: [
      E("moon", "moon", 540, 88, 1, "#f4f1de"),
      E("stars1", "stars", 140, 90, 1, "#ffe8a3"), E("stars2", "stars", 340, 60, 0.8, "#ffffff"),
      E("stars3", "stars", 460, 170, 0.7, "#cfe8ff"),
      E("cloud1", "cloud", 200, 150, 0.8, "#33415c"),
      E("hillL", "hill", 90, 372, 1.7, "#2c3e5d"), E("hillR", "hill", 580, 375, 1.5, "#263650"),
      E("dome", "observatory", 320, 372, 1.2, "#e0e1dd", { roof: "#778da9" }),
      E("pine1", "pine", 90, 425, 1.1, "#1d3557"), E("pine2", "pine", 160, 445, 0.85, "#24476b"),
      E("pine3", "pine", 520, 430, 1.05, "#1d3557"), E("pine4", "pine", 590, 452, 0.8, "#24476b"),
      E("house", "house", 450, 420, 0.8, "#415a77", { roof: "#1b263b", win: "#ffd166" }),
      E("lamp", "lamp", 245, 430, 0.9, "#0d1b2a"),
      E("fence", "fence", 330, 452, 0.9, "#415a77"),
      E("cat", "cat", 385, 458, 0.8, "#0d1b2a"),
      E("shoot", "shooting", 180, 210, 1, "#ffe8a3"),
    ],
    diffs: [
      { id: "moon", type: "flip" },
      { id: "stars2", type: "remove" },
      { id: "dome", type: "recolor", field: "roof", c: "#e4572e" },
      { id: "house", type: "recolor", field: "win", c: "#8ecae6" },
      { id: "pine3", type: "resize", f: 0.72 },
      { id: "shoot", type: "move", dx: 70, dy: 26 },
      { id: "lamp", type: "remove" },
      { id: "cat", type: "recolor", c: "#e0e1dd" },
    ],
  },
  {
    name: "Desert Oasis", sub: "Palms, still water, and a camel who has seen it all.",
    sky: ["#ffb703", "#ffe8c2"], far: "#fb8500", ground: "#f2c879", groundY: 340, par: 180,
    elements: [
      E("sun", "sun", 110, 86, 1.1, "#fff3b0"),
      E("cloud1", "cloud", 420, 66, 0.8, "#fff8ec"),
      E("dune1", "hill", 120, 355, 2.0, "#eab676"), E("dune2", "hill", 560, 350, 1.8, "#e0a458"),
      E("palm1", "palm", 190, 420, 1.15, "#2a9d8f"), E("palm2", "palm", 470, 415, 1.0, "#21867a"),
      E("palm3", "palm", 545, 438, 0.8, "#2a9d8f"),
      E("pond", "pond", 325, 442, 1.2, "#48cae4"),
      E("tent", "tent", 105, 438, 1, "#c0392b"),
      E("camel", "camel", 420, 455, 0.95, "#c98a4b"),
      E("cactus1", "cactus", 60, 452, 0.9, "#2d6a4f"), E("cactus2", "cactus", 600, 458, 0.75, "#40916c"),
      E("rocks", "rocks", 250, 462, 1, "#9c6644"),
      E("birds", "birds", 300, 120, 0.9, "#7f4f24"),
      E("flowers", "flowers", 215, 460, 0.9, "#ef476f"),
      E("jar", "jar", 150, 462, 0.9, "#9d4edd"),
    ],
    diffs: [
      { id: "palm1", type: "flip" },
      { id: "tent", type: "recolor", c: "#2a9d8f" },
      { id: "camel", type: "resize", f: 0.78 },
      { id: "cactus2", type: "remove" },
      { id: "pond", type: "recolor", c: "#90e0a8" },
      { id: "birds", type: "move", dx: -64, dy: 30 },
      { id: "jar", type: "recolor", c: "#e4572e" },
      { id: "flowers", type: "remove" },
    ],
  },
  {
    name: "Snowy Village", sub: "Woodsmoke, string lights, and one very round snowman.",
    sky: ["#8ecae6", "#eaf6ff"], far: "#b8d8ea", ground: "#f4faff", groundY: 360, par: 180,
    elements: [
      E("sun", "sun", 555, 76, 0.8, "#fff3b0"),
      E("cloud1", "cloud", 150, 66, 0.9, "#ffffff"), E("cloud2", "cloud", 380, 50, 0.7, "#f4fbff"),
      E("mt1", "mountain", 110, 365, 1.6, "#a9c6de"), E("mt2", "mountain", 540, 365, 1.9, "#93b8d4"),
      E("h1", "house", 185, 408, 1.05, "#f1faee", { roof: "#c0392b", win: "#ffd166" }),
      E("h2", "house", 345, 415, 1.2, "#ffe8d6", { roof: "#457b9d", win: "#ffd166" }),
      E("h3", "house", 495, 405, 0.95, "#e8f6ef", { roof: "#6a4c93", win: "#ffd166" }),
      E("smoke", "smoke", 405, 292, 1, "#ffffff"),
      E("pine1", "pine", 70, 440, 1.1, "#2d6a4f"), E("pine2", "pine", 590, 445, 1.0, "#35795a"),
      E("snowman", "snowman", 270, 452, 1, "#ffffff", { scarf: "#e4572e" }),
      E("lamp1", "lamp", 120, 438, 0.95, "#1d3557"), E("lamp2", "lamp", 440, 442, 0.95, "#1d3557"),
      E("sled", "sled", 520, 460, 0.9, "#c0392b"),
      E("lights", "bunting", 320, 205, 1, "#ffd166"),
      E("cat", "cat", 160, 462, 0.8, "#457b9d"),
    ],
    diffs: [
      { id: "h1", type: "recolor", field: "roof", c: "#2a9d8f" },
      { id: "snowman", type: "recolor", field: "scarf", c: "#457b9d" },
      { id: "smoke", type: "remove" },
      { id: "pine1", type: "resize", f: 1.32 },
      { id: "sled", type: "flip" },
      { id: "lamp2", type: "remove" },
      { id: "lights", type: "recolor", c: "#ef476f" },
      { id: "cat", type: "move", dx: 52, dy: 0 },
    ],
  },
];

// Element origins sit at their base; click targets sit at their visual centre.
const CENTER_DY = { house: -72, pine: -88, lamp: -72, lighthouse: -88, boat: -42, stall: -56,
  observatory: -82, snowman: -86, camel: -72, deer: -66, tent: -46, palm: -82, cactus: -52,
  sign: -62, balloons: -42, bike: -36, fence: -22, flowers: -12, mushrooms: -20, crates: -30,
  sled: -26, jar: -30, cat: -28, buoy: -16, smoke: -36, mountain: -80, hill: -30 };

// Apply a scene's diffs to a deep copy of its elements (the right panel).
export function variantElements(scene) {
  const els = scene.elements.map((e) => ({ ...e }));
  const spots = [];
  for (const d of scene.diffs) {
    const el = els.find((e) => e.id === d.id);
    const orig = scene.elements.find((e) => e.id === d.id);
    if (!el || !orig) continue;
    if (d.type === "remove") els.splice(els.indexOf(el), 1);
    else if (d.type === "recolor") el[d.field || "c"] = d.c;
    else if (d.type === "resize") el.s *= d.f;
    else if (d.type === "move") { el.x += d.dx; el.y += d.dy; }
    else if (d.type === "flip") el.flip = !el.flip;
    const dy = (CENTER_DY[orig.kind] || 0) * orig.s;
    spots.push({
      id: d.id,
      x: (orig.x + (d.type === "move" ? el.x : orig.x)) / 2,
      y: (orig.y + (d.type === "move" ? el.y : orig.y)) / 2 + dy,
      r: Math.max(34, 52 * orig.s),
      label: labelFor(orig, d),
    });
  }
  return { els, spots };
}

function labelFor(el, d) {
  const names = { sun: "the sun", moon: "the moon", cloud: "a cloud", house: "a house", boat: "a boat",
    lamp: "a lamp", cat: "the cat", pine: "a pine tree", flowers: "the flowers", deer: "the deer",
    sign: "the sign", mushrooms: "the mushrooms", stall: "a market stall", balloons: "the balloons",
    bike: "the bicycle", bunting: "the bunting", crates: "the crates", stars: "a cluster of stars",
    observatory: "the observatory dome", shooting: "the shooting star", palm: "a palm tree",
    tent: "the tent", camel: "the camel", cactus: "a cactus", pond: "the pond", birds: "the birds",
    jar: "the jar", snowman: "the snowman", smoke: "the chimney smoke", sled: "the sled", buoy: "the buoy" };
  const what = names[el.kind] || "something";
  const verb = { recolor: "changed colour", remove: "vanished", resize: "changed size",
    move: "moved", flip: "turned around" }[d.type] || "changed";
  return `${what} ${verb}`;
}

// ---------- painter ----------
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function circ(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
function tri(ctx, x1, y1, x2, y2, x3, y3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}

const PAINT = {
  sun(ctx, e) {
    ctx.fillStyle = e.c; circ(ctx, 0, 0, 34);
    ctx.strokeStyle = e.c; ctx.lineWidth = 6; ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 44, Math.sin(a) * 44);
      ctx.lineTo(Math.cos(a) * 58, Math.sin(a) * 58); ctx.stroke();
    }
  },
  moon(ctx, e) {
    ctx.fillStyle = e.c; circ(ctx, 0, 0, 36);
    ctx.fillStyle = "rgba(27,38,59,0.92)"; circ(ctx, 16, -8, 30);
    ctx.fillStyle = "rgba(0,0,0,0.08)"; circ(ctx, -14, 12, 7); circ(ctx, -4, -18, 5);
  },
  cloud(ctx, e) {
    ctx.fillStyle = e.c;
    circ(ctx, -34, 8, 24); circ(ctx, 0, -6, 32); circ(ctx, 36, 8, 25);
    rr(ctx, -52, 2, 104, 26, 13); ctx.fill();
  },
  stars(ctx, e) {
    ctx.fillStyle = e.c;
    const pts = [[-40, -14], [-12, 8], [16, -20], [42, 4], [4, 26], [-30, 30], [34, 32]];
    for (const [x, y] of pts) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 3.2 : 8;
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath(); ctx.fill();
    }
  },
  shooting(ctx, e) {
    ctx.strokeStyle = e.c; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-52, -26); ctx.lineTo(26, 12); ctx.stroke();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-40, -34); ctx.lineTo(20, 2); ctx.stroke();
    ctx.fillStyle = "#ffffff"; circ(ctx, 32, 15, 6);
  },
  birds(ctx, e) {
    ctx.strokeStyle = e.c; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    for (const [x, y, s] of [[-38, 0, 1], [6, -16, 0.8], [42, 6, 0.65]]) {
      ctx.beginPath();
      ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
      ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
      ctx.stroke();
    }
  },
  mountain(ctx, e) {
    ctx.fillStyle = e.c; tri(ctx, -110, 0, 0, -170, 110, 0);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    tri(ctx, -30, -126, 0, -170, 30, -126);
    tri(ctx, -30, -126, -12, -112, 2, -124); tri(ctx, 2, -124, 16, -110, 30, -126);
  },
  hill(ctx, e) {
    ctx.fillStyle = e.c;
    ctx.beginPath(); ctx.ellipse(0, 26, 150, 74, 0, Math.PI, 0); ctx.fill();
  },
  pine(ctx, e) {
    ctx.fillStyle = "#6f4e37"; rr(ctx, -6, -26, 12, 28, 3); ctx.fill();
    ctx.fillStyle = e.c;
    tri(ctx, -44, -18, 0, -96, 44, -18);
    tri(ctx, -36, -62, 0, -132, 36, -62);
    tri(ctx, -27, -104, 0, -164, 27, -104);
  },
  palm(ctx, e) {
    ctx.strokeStyle = "#8a6642"; ctx.lineWidth = 11; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -70, 30, -128); ctx.stroke();
    ctx.strokeStyle = e.c; ctx.lineWidth = 7;
    for (const a of [-2.7, -2.1, -1.5, -0.9, -0.3]) {
      ctx.beginPath(); ctx.moveTo(30, -128);
      ctx.quadraticCurveTo(30 + Math.cos(a) * 52, -128 + Math.sin(a) * 40 - 14,
        30 + Math.cos(a) * 84, -128 + Math.sin(a) * 62 + 22);
      ctx.stroke();
    }
    ctx.fillStyle = "#6f4e37"; circ(ctx, 22, -118, 8); circ(ctx, 40, -116, 8);
  },
  cactus(ctx, e) {
    ctx.fillStyle = e.c;
    rr(ctx, -13, -96, 26, 96, 13); ctx.fill();
    rr(ctx, -40, -70, 15, 42, 7); ctx.fill(); rr(ctx, -40, -42, 28, 13, 6); ctx.fill();
    rr(ctx, 25, -82, 15, 48, 7); ctx.fill(); rr(ctx, 12, -48, 28, 13, 6); ctx.fill();
    ctx.fillStyle = "#ef476f"; circ(ctx, 0, -100, 7);
  },
  house(ctx, e) {
    ctx.fillStyle = e.c; rr(ctx, -52, -78, 104, 78, 4); ctx.fill();
    ctx.fillStyle = e.roof || "#b84a39"; tri(ctx, -64, -74, 0, -122, 64, -74);
    ctx.fillStyle = "rgba(0,0,0,0.14)"; rr(ctx, 30, -112, 15, 34, 3); ctx.fill();
    ctx.fillStyle = "#6f4e37"; rr(ctx, -13, -46, 26, 46, 10); ctx.fill();
    ctx.fillStyle = "#ffd166"; circ(ctx, 7, -23, 3);
    ctx.fillStyle = e.win || "#ffd166";
    rr(ctx, -44, -64, 22, 24, 3); ctx.fill(); rr(ctx, 22, -64, 22, 24, 3); ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 2.4;
    for (const wx of [-44, 22]) {
      ctx.beginPath(); ctx.moveTo(wx + 11, -64); ctx.lineTo(wx + 11, -40);
      ctx.moveTo(wx, -52); ctx.lineTo(wx + 22, -52); ctx.stroke();
    }
  },
  observatory(ctx, e) {
    ctx.fillStyle = e.c; rr(ctx, -64, -84, 128, 84, 6); ctx.fill();
    ctx.fillStyle = e.roof || "#778da9";
    ctx.beginPath(); ctx.arc(0, -84, 64, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#1b263b"; rr(ctx, -9, -152, 18, 70, 6); ctx.fill();
    ctx.save(); ctx.translate(24, -128); ctx.rotate(-0.62);
    ctx.fillStyle = "#e0e1dd"; rr(ctx, -10, -58, 20, 74, 8); ctx.fill();
    ctx.fillStyle = "#415a77"; rr(ctx, -13, -66, 26, 16, 5); ctx.fill(); ctx.restore();
    ctx.fillStyle = "#ffd166"; rr(ctx, -44, -58, 20, 22, 3); ctx.fill(); rr(ctx, 26, -58, 20, 22, 3); ctx.fill();
    ctx.fillStyle = "#415a77"; rr(ctx, -12, -44, 24, 44, 10); ctx.fill();
  },
  lighthouse(ctx, e) {
    ctx.fillStyle = "#f4f1de";
    ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-16, -128); ctx.lineTo(16, -128); ctx.lineTo(24, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = e.c;
    for (const [y, w] of [[-34, 21.5], [-76, 18.5], [-116, 16]]) {
      ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(w, y); ctx.lineTo(w - 1.6, y - 22); ctx.lineTo(-w + 1.6, y - 22); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "#3d405b"; rr(ctx, -19, -152, 38, 26, 4); ctx.fill();
    ctx.fillStyle = "#ffd166"; circ(ctx, 0, -139, 9);
    ctx.fillStyle = "#3d405b"; tri(ctx, -24, -150, 0, -172, 24, -150);
    ctx.fillStyle = "rgba(255,209,102,0.30)";
    tri(ctx, 8, -139, 128, -168, 128, -108);
  },
  boat(ctx, e) {
    ctx.strokeStyle = "#6f4e37"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -88); ctx.stroke();
    ctx.fillStyle = e.sail || "#fff7e6"; tri(ctx, 4, -86, 4, -16, 52, -16);
    ctx.fillStyle = "rgba(255,255,255,0.75)"; tri(ctx, -4, -78, -4, -16, -38, -16);
    ctx.fillStyle = e.c;
    ctx.beginPath(); ctx.moveTo(-58, -8); ctx.lineTo(58, -8); ctx.lineTo(40, 20); ctx.lineTo(-40, 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)"; rr(ctx, -58, -12, 116, 6, 3); ctx.fill();
    ctx.fillStyle = "#e4572e"; tri(ctx, 0, -88, 24, -80, 0, -72);
  },
  lamp(ctx, e) {
    ctx.strokeStyle = e.c; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -84); ctx.stroke();
    ctx.fillStyle = "rgba(255,209,102,0.28)"; circ(ctx, 0, -96, 26);
    ctx.fillStyle = "#ffd166"; circ(ctx, 0, -96, 12);
    ctx.fillStyle = e.c; tri(ctx, -17, -104, 0, -124, 17, -104);
    rr(ctx, -11, -4, 22, 6, 3); ctx.fill();
  },
  cat(ctx, e) {
    ctx.fillStyle = e.c;
    ctx.beginPath(); ctx.ellipse(0, -14, 22, 15, 0, 0, Math.PI * 2); ctx.fill();
    circ(ctx, 20, -30, 13);
    tri(ctx, 10, -40, 13, -54, 20, -42); tri(ctx, 24, -42, 32, -54, 33, -38);
    ctx.strokeStyle = e.c; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-20, -18); ctx.quadraticCurveTo(-38, -30, -34, -50); ctx.stroke();
    ctx.fillStyle = "#ffd166"; circ(ctx, 24, -31, 2.2);
  },
  deer(ctx, e) {
    ctx.fillStyle = e.c;
    ctx.beginPath(); ctx.ellipse(0, -46, 40, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(36, -62); ctx.rotate(0.5); rr(ctx, -9, -40, 18, 44, 8); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(56, -92, 17, 12, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#6f4e37"; ctx.lineWidth = 4; ctx.lineCap = "round";
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(48, -102);
      ctx.quadraticCurveTo(44 + s * 8, -126, 38 + s * 16, -134);
      ctx.moveTo(45 + s * 4, -118); ctx.lineTo(36 + s * 14, -122); ctx.stroke();
    }
    ctx.strokeStyle = e.c; ctx.lineWidth = 8;
    for (const x of [-28, -16, 22, 34]) { ctx.beginPath(); ctx.moveTo(x, -30); ctx.lineTo(x, 0); ctx.stroke(); }
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    circ(ctx, -14, -52, 5); circ(ctx, 8, -42, 4); circ(ctx, -30, -40, 4);
    ctx.fillStyle = "#2b2b2b"; circ(ctx, 62, -96, 2.6);
  },
  camel(ctx, e) {
    ctx.fillStyle = e.c;
    ctx.beginPath(); ctx.ellipse(0, -58, 48, 26, 0, 0, Math.PI * 2); ctx.fill();
    circ(ctx, -14, -84, 19); circ(ctx, 20, -82, 17);
    ctx.save(); ctx.translate(44, -72); ctx.rotate(0.42); rr(ctx, -10, -52, 20, 58, 9); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(74, -112, 19, 12, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = e.c; ctx.lineWidth = 9; ctx.lineCap = "round";
    for (const x of [-34, -22, 28, 40]) { ctx.beginPath(); ctx.moveTo(x, -40); ctx.lineTo(x + (x < 0 ? -3 : 3), 0); ctx.stroke(); }
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-47, -66); ctx.quadraticCurveTo(-60, -44, -54, -26); ctx.stroke();
    ctx.fillStyle = "#c0392b"; rr(ctx, -22, -96, 40, 16, 6); ctx.fill();
    ctx.fillStyle = "#2b2b2b"; circ(ctx, 78, -116, 2.6);
  },
  fence(ctx, e) {
    ctx.fillStyle = e.c;
    for (let i = 0; i < 6; i++) { rr(ctx, -72 + i * 26, -44, 13, 44, 4); ctx.fill(); }
    rr(ctx, -78, -36, 156, 8, 3); ctx.fill(); rr(ctx, -78, -16, 156, 8, 3); ctx.fill();
  },
  flowers(ctx, e) {
    ctx.strokeStyle = "#2d6a4f"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    const pts = [[-36, 0], [-18, -6], [0, 2], [18, -8], [36, 0], [-8, 8], [10, 9]];
    for (const [x, y] of pts) {
      ctx.beginPath(); ctx.moveTo(x, 14); ctx.lineTo(x, y - 8); ctx.stroke();
      ctx.fillStyle = e.c;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        circ(ctx, x + Math.cos(a) * 6.4, y - 12 + Math.sin(a) * 6.4, 5.4);
      }
      ctx.fillStyle = "#fff3b0"; circ(ctx, x, y - 12, 4.2);
    }
  },
  mushrooms(ctx, e) {
    for (const [x, s] of [[-24, 1], [8, 1.25], [34, 0.75]]) {
      ctx.fillStyle = "#f4f1de"; rr(ctx, x - 6 * s, -20 * s, 12 * s, 20 * s, 5 * s); ctx.fill();
      ctx.fillStyle = e.c;
      ctx.beginPath(); ctx.arc(x, -18 * s, 19 * s, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      circ(ctx, x - 7 * s, -28 * s, 3.6 * s); circ(ctx, x + 6 * s, -33 * s, 3 * s);
    }
  },
  sign(ctx, e) {
    ctx.fillStyle = "#6f4e37"; rr(ctx, -4, -52, 8, 52, 3); ctx.fill();
    ctx.fillStyle = e.c;
    ctx.beginPath();
    ctx.moveTo(-40, -78); ctx.lineTo(26, -78); ctx.lineTo(46, -64); ctx.lineTo(26, -50); ctx.lineTo(-40, -50);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f4e3c1"; rr(ctx, -30, -69, 44, 7, 3); ctx.fill();
  },
  smoke(ctx, e) {
    ctx.fillStyle = e.c;
    circ(ctx, 0, 0, 13); circ(ctx, 14, -22, 17); circ(ctx, 34, -46, 22); circ(ctx, 58, -72, 26);
  },
  stall(ctx, e) {
    ctx.fillStyle = "#8a6642"; rr(ctx, -56, -34, 112, 34, 4); ctx.fill();
    ctx.strokeStyle = "#6f4e37"; ctx.lineWidth = 6;
    for (const x of [-50, 50]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, -84); ctx.stroke(); }
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? "#fff7e6" : e.c;
      ctx.beginPath();
      ctx.moveTo(-64 + i * 21.4, -84); ctx.lineTo(-42.6 + i * 21.4, -84);
      ctx.lineTo(-48 + i * 21.4, -58); ctx.lineTo(-58 + i * 21.4, -58);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = e.goods || "#ff9f1c";
    for (let i = 0; i < 7; i++) circ(ctx, -42 + i * 14, -40 - (i % 2) * 7, 8.5);
  },
  balloons(ctx, e) {
    const cols = [e.c, "#ffd166", "#2a9d8f", "#6a4c93"];
    const pts = [[-26, -52], [2, -74], [30, -50], [14, -28]];
    ctx.strokeStyle = "rgba(61,64,91,0.7)"; ctx.lineWidth = 2;
    pts.forEach(([x, y], i) => {
      ctx.beginPath(); ctx.moveTo(0, 26); ctx.quadraticCurveTo(x * 0.4, 0, x, y + 24); ctx.stroke();
      ctx.fillStyle = cols[i];
      ctx.beginPath(); ctx.ellipse(x, y, 19, 24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath(); ctx.ellipse(x - 6, y - 8, 5, 9, -0.4, 0, Math.PI * 2); ctx.fill();
    });
  },
  bike(ctx, e) {
    ctx.strokeStyle = "#3d405b"; ctx.lineWidth = 4.4;
    circStroke(ctx, -30, -18, 18); circStroke(ctx, 32, -18, 18);
    ctx.strokeStyle = e.c; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-30, -18); ctx.lineTo(-4, -48); ctx.lineTo(26, -48); ctx.lineTo(32, -18);
    ctx.moveTo(-4, -48); ctx.lineTo(4, -18); ctx.lineTo(-30, -18);
    ctx.moveTo(4, -18); ctx.lineTo(26, -48); ctx.stroke();
    ctx.strokeStyle = "#3d405b"; ctx.lineWidth = 4.4;
    ctx.beginPath(); ctx.moveTo(-12, -54); ctx.lineTo(2, -54);
    ctx.moveTo(26, -48); ctx.lineTo(30, -60); ctx.lineTo(42, -58); ctx.stroke();
    ctx.fillStyle = "#8a6642"; rr(ctx, 34, -52, 24, 17, 3); ctx.fill();
  },
  bunting(ctx, e) {
    const cols = [e.c, "#ffd166", "#2a9d8f", "#ef476f", "#6a4c93"];
    ctx.strokeStyle = "rgba(61,64,91,0.75)"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-300, -34); ctx.quadraticCurveTo(0, 42, 300, -34); ctx.stroke();
    for (let i = 0; i < 13; i++) {
      const t = (i + 0.5) / 13;
      const x = -300 + 600 * t;
      const y = -34 * (1 - t) * (1 - t) + 84 * t * (1 - t) - 34 * t * t;
      ctx.fillStyle = cols[i % cols.length];
      tri(ctx, x - 13, y, x + 13, y, x, y + 30);
    }
  },
  crates(ctx, e) {
    for (const [x, y, s] of [[-30, 0, 1], [22, 0, 0.9], [-4, -38, 0.85]]) {
      ctx.fillStyle = e.c; rr(ctx, x - 26 * s, y - 38 * s, 52 * s, 38 * s, 3); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.28)"; ctx.lineWidth = 3;
      ctx.strokeRect(x - 26 * s, y - 38 * s, 52 * s, 38 * s);
      ctx.beginPath();
      ctx.moveTo(x - 26 * s, y - 38 * s); ctx.lineTo(x + 26 * s, y);
      ctx.moveTo(x + 26 * s, y - 38 * s); ctx.lineTo(x - 26 * s, y); ctx.stroke();
    }
    ctx.fillStyle = "#ff9f1c";
    circ(ctx, -16, -46, 9); circ(ctx, 2, -50, 9); circ(ctx, 18, -44, 8);
  },
  tent(ctx, e) {
    ctx.fillStyle = e.c; tri(ctx, -74, 0, 0, -96, 74, 0);
    ctx.fillStyle = "rgba(255,255,255,0.85)"; tri(ctx, -22, 0, 0, -96, 22, 0);
    ctx.fillStyle = "#3d405b"; tri(ctx, -15, 0, 0, -58, 15, 0);
    ctx.strokeStyle = "#6f4e37"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, -96); ctx.lineTo(0, -116); ctx.stroke();
    ctx.fillStyle = "#ffd166"; tri(ctx, 0, -116, 28, -108, 0, -100);
  },
  pond(ctx, e) {
    ctx.fillStyle = e.c;
    ctx.beginPath(); ctx.ellipse(0, 0, 128, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    for (const [x, y, w] of [[-64, -6, 34], [-8, 6, 44], [52, -10, 30]]) {
      ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - 7, x + w / 2, y); ctx.stroke();
    }
    ctx.fillStyle = "#2a9d8f";
    ctx.beginPath(); ctx.ellipse(-38, 4, 17, 7, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ef476f"; circ(ctx, -38, -2, 6);
  },
  rocks(ctx, e) {
    ctx.fillStyle = e.c;
    ctx.beginPath(); ctx.ellipse(-30, -12, 34, 20, 0, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.ellipse(16, -16, 42, 26, 0, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.ellipse(52, -9, 24, 14, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.beginPath(); ctx.ellipse(4, -30, 20, 9, -0.3, 0, Math.PI * 2); ctx.fill();
  },
  jar(ctx, e) {
    ctx.fillStyle = e.c;
    ctx.beginPath();
    ctx.moveTo(-13, -52); ctx.quadraticCurveTo(-30, -34, -26, -12);
    ctx.quadraticCurveTo(-22, 2, 0, 2); ctx.quadraticCurveTo(22, 2, 26, -12);
    ctx.quadraticCurveTo(30, -34, 13, -52); ctx.closePath(); ctx.fill();
    rr(ctx, -16, -60, 32, 10, 4); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(-24, -26); ctx.quadraticCurveTo(0, -16, 24, -26); ctx.stroke();
  },
  snowman(ctx, e) {
    ctx.strokeStyle = "#6f4e37"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-30, -64); ctx.lineTo(-64, -92);
    ctx.moveTo(-64, -92); ctx.lineTo(-76, -88); ctx.moveTo(-64, -92); ctx.lineTo(-70, -104);
    ctx.moveTo(30, -64); ctx.lineTo(62, -86); ctx.stroke();
    ctx.fillStyle = e.c;
    circ(ctx, 0, -30, 36); circ(ctx, 0, -82, 26); circ(ctx, 0, -122, 19);
    ctx.fillStyle = "#2b2b2b";
    circ(ctx, -6, -127, 2.6); circ(ctx, 6, -127, 2.6);
    circ(ctx, 0, -84, 3.2); circ(ctx, 0, -68, 3.2); circ(ctx, 0, -38, 3.4);
    ctx.fillStyle = "#fb8500"; tri(ctx, 2, -120, 30, -114, 2, -110);
    ctx.fillStyle = e.scarf || "#e4572e";
    rr(ctx, -19, -108, 38, 11, 5); ctx.fill(); rr(ctx, 8, -100, 12, 30, 5); ctx.fill();
    ctx.fillStyle = "#1d3557"; rr(ctx, -17, -146, 34, 7, 3); ctx.fill(); rr(ctx, -12, -168, 24, 24, 3); ctx.fill();
  },
  sled(ctx, e) {
    ctx.strokeStyle = "#6f4e37"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-52, -6); ctx.lineTo(44, -6);
    ctx.quadraticCurveTo(62, -6, 60, -22); ctx.stroke();
    ctx.fillStyle = e.c;
    for (let i = 0; i < 4; i++) { rr(ctx, -48 + i * 4, -34 + i * 0, 88, 7, 3); break; }
    rr(ctx, -48, -30, 92, 8, 4); ctx.fill();
    ctx.strokeStyle = e.c; ctx.lineWidth = 5;
    for (const x of [-36, -6, 26]) { ctx.beginPath(); ctx.moveTo(x, -22); ctx.lineTo(x, -8); ctx.stroke(); }
    ctx.fillStyle = "#2a9d8f"; rr(ctx, -30, -54, 34, 24, 5); ctx.fill();
    ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-13, -54); ctx.lineTo(-13, -30);
    ctx.moveTo(-30, -42); ctx.lineTo(4, -42); ctx.stroke();
  },
  buoy(ctx, e) {
    ctx.fillStyle = e.c; tri(ctx, -20, 8, 0, -34, 20, 8);
    ctx.fillStyle = "#f4f1de"; rr(ctx, -13, -14, 26, 9, 3); ctx.fill();
    ctx.fillStyle = "#ffd166"; circ(ctx, 0, -40, 7);
    ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-38, 14); ctx.quadraticCurveTo(0, 4, 38, 14); ctx.stroke();
  },
};

function circStroke(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); }

// Draw one panel: sky, far band, ground, then elements in list order.
export function paintPanel(ctx, scene, els, t = 0) {
  const g = ctx.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
  ctx.fillStyle = scene.far;
  ctx.beginPath(); ctx.ellipse(PW / 2, scene.groundY + 46, PW * 0.72, 64, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = scene.ground; ctx.fillRect(0, scene.groundY, PW, PH - scene.groundY);
  ctx.fillStyle = "rgba(255,255,255,0.10)"; ctx.fillRect(0, scene.groundY, PW, 5);
  for (const e of els) {
    const paint = PAINT[e.kind];
    if (!paint) continue;
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.scale((e.flip ? -1 : 1) * e.s, e.s);
    paint(ctx, e, t);
    ctx.restore();
  }
}

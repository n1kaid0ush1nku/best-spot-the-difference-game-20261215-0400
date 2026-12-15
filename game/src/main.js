// Twinlight Atelier — a spot-the-difference game.
// Two near-identical painted panels; click every place where the right one was edited.
// Six scenes, hints, a gentle clock, mistakes that cost seconds, stars for speed,
// and a magnifier lens for the really sneaky ones. Keyboard: H hint, P pause,
// M mute, L lens, 1-6 pick a scene on the title screen, Esc back to title.

import { SCENES, PW, PH, paintPanel, variantElements } from "./scenes.js";
import { sfx, setMuted, isMuted } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");
const W = 1344, H = 800;
canvas.width = W; canvas.height = H;

const PANEL_Y = 128, LEFT_X = 24, RIGHT_X = W - 24 - PW;
const params = new URLSearchParams(location.search);
const shot = params.get("shot");

const store = {
  get(k, d) { try { const v = localStorage.getItem("twinlight." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("twinlight." + k, JSON.stringify(v)); } catch {} },
};

let screen = "title"; // title | play | win | done
let level = 0, scene = null, spots = [], rightEls = [];
let found = new Set(), mistakes = 0, hintsLeft = 3, elapsed = 0, penalty = 0;
let paused = false, hintSpot = null, hintUntil = 0, lastWrong = null, wrongUntil = 0;
let particles = [], feed = [], mouse = { x: -99, y: -99 }, lens = false;
let winInfo = null;
const progress = store.get("progress", {}); // level -> {stars, best}

function say(msg) { statusEl.textContent = msg; }
function fmt(sec) {
  sec = Math.max(0, Math.floor(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function startLevel(i) {
  level = i; scene = SCENES[i];
  const v = variantElements(scene);
  rightEls = v.els; spots = v.spots;
  found = new Set(); mistakes = 0; hintsLeft = 3; elapsed = 0; penalty = 0;
  paused = false; hintSpot = null; lastWrong = null; particles = []; feed = [];
  screen = "play";
  say(`${scene.name}. Find ${spots.length} differences. ${scene.sub}`);
}

function totalTime() { return elapsed + penalty; }

function finishLevel() {
  const t = totalTime();
  const stars = t <= scene.par ? 3 : t <= scene.par * 1.7 ? 2 : 1;
  const score = Math.max(100, Math.round(1000 + scene.par * 6 - t * 4 - mistakes * 60 - (3 - hintsLeft) * 40));
  const prev = progress[level] || { stars: 0, best: Infinity };
  progress[level] = { stars: Math.max(prev.stars, stars), best: Math.min(prev.best, Math.round(t)) };
  store.set("progress", progress);
  winInfo = { t, stars, score, mistakes, hintsUsed: 3 - hintsLeft };
  screen = level === SCENES.length - 1 && SCENES.every((_, i) => progress[i]) ? "done" : "win";
  sfx.win();
  burst(W / 2, 300, 90);
  say(`Scene complete in ${fmt(t)}. ${stars} stars.`);
}

function burst(x, y, n) {
  const cols = ["#ffd166", "#ef476f", "#2a9d8f", "#8ecae6", "#f4a261"];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 260;
    particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130,
      life: 0, ttl: 0.9 + Math.random() * 0.9, c: cols[i % cols.length], r: 3 + Math.random() * 5 });
  }
}

// ---------- input ----------
const buttons = []; // rebuilt each frame: {id,x,y,w,h,label}
function addBtn(id, x, y, w, h, label) { const b = { id, x, y, w, h, label }; buttons.push(b); return b; }

function toGame(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * (W / r.width), y: (ev.clientY - r.top) * (H / r.height) };
}
canvas.addEventListener("pointermove", (ev) => { mouse = toGame(ev); });
canvas.addEventListener("pointerdown", (ev) => {
  const p = toGame(ev); mouse = p;
  const btn = [...buttons].reverse().find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (btn) { press(btn.id); return; }
  if (screen === "play" && !paused) clickPanel(p);
});

function press(id) {
  sfx.click();
  if (id.startsWith("level:")) startLevel(+id.slice(6));
  else if (id === "hint") useHint();
  else if (id === "pause") { paused = !paused; say(paused ? "Paused." : "Resumed."); }
  else if (id === "lens") { lens = !lens; say(lens ? "Magnifier on." : "Magnifier off."); }
  else if (id === "mute") setMuted(!isMuted());
  else if (id === "restart") startLevel(level);
  else if (id === "title") { screen = "title"; say("Twinlight Atelier. Choose a scene."); }
  else if (id === "next") startLevel(Math.min(level + 1, SCENES.length - 1));
  else if (id === "again") startLevel(0);
}

function useHint() {
  if (screen !== "play" || paused || hintsLeft <= 0) return;
  const left = spots.filter((s) => !found.has(s.id));
  if (!left.length) return;
  hintsLeft--;
  hintSpot = left[Math.floor(Math.random() * left.length)];
  hintUntil = performance.now() + 2600;
  sfx.hint();
  say(`Hint: look near ${hintSpot.label}. ${hintsLeft} hints left.`);
}

function clickPanel(p) {
  let px = null, side = null;
  if (p.x >= LEFT_X && p.x < LEFT_X + PW) { px = p.x - LEFT_X; side = "L"; }
  else if (p.x >= RIGHT_X && p.x < RIGHT_X + PW) { px = p.x - RIGHT_X; side = "R"; }
  if (px == null || p.y < PANEL_Y || p.y >= PANEL_Y + PH) return;
  const py = p.y - PANEL_Y;
  const hit = spots.find((s) => !found.has(s.id) && Math.hypot(s.x - px, s.y - py) <= s.r);
  if (hit) {
    found.add(hit.id);
    if (hintSpot && hintSpot.id === hit.id) hintSpot = null;
    sfx.found(found.size);
    burst(LEFT_X + hit.x, PANEL_Y + hit.y, 22);
    burst(RIGHT_X + hit.x, PANEL_Y + hit.y, 22);
    feed.unshift(`✓ ${hit.label}`);
    feed = feed.slice(0, 4);
    say(`Found: ${hit.label}. ${found.size} of ${spots.length}.`);
    if (found.size === spots.length) setTimeout(finishLevel, 650);
  } else {
    mistakes++; penalty += 5;
    lastWrong = { x: px, y: py, side };
    wrongUntil = performance.now() + 700;
    sfx.wrong();
    say(`Not there. +5 seconds. ${mistakes} mistake${mistakes === 1 ? "" : "s"}.`);
  }
}

addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (screen === "title" && k >= "1" && k <= String(SCENES.length)) startLevel(+k - 1);
  else if (k === "h") useHint();
  else if (k === "p" && screen === "play") press("pause");
  else if (k === "l" && screen === "play") press("lens");
  else if (k === "m") press("mute");
  else if (k === "r" && screen !== "title") press("restart");
  else if (k === "escape") press("title");
  else if ((k === "enter" || k === " ") && screen === "win") press("next");
});

// ---------- drawing helpers ----------
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function text(str, x, y, size, color, align = "center", weight = 600) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Avenir Next", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}
function drawBtn(b, primary = false) {
  const hover = mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = hover ? 14 : 7; ctx.shadowOffsetY = 3;
  rr(b.x, b.y, b.w, b.h, 14);
  ctx.fillStyle = primary ? (hover ? "#ffb703" : "#fb8500") : (hover ? "#3d5a80" : "#2c4460");
  ctx.fill();
  ctx.restore();
  text(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 19, primary ? "#2b1a08" : "#eaf2fb", "center", 700);
}

function drawPanel(x, els, isRight, now) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  rr(x - 6, PANEL_Y - 6, PW + 12, PH + 12, 18);
  ctx.fillStyle = "#f4ead8"; ctx.fill();
  ctx.restore();
  ctx.save();
  rr(x, PANEL_Y, PW, PH, 12); ctx.clip();
  ctx.translate(x, PANEL_Y);
  paintPanel(ctx, scene, els, now);
  for (const s of spots) {
    if (!found.has(s.id)) continue;
    ctx.strokeStyle = "#06d6a0"; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(s.x, s.y, Math.min(s.r, 46), 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(s.x, s.y, Math.min(s.r, 46) + 4, 0, Math.PI * 2); ctx.stroke();
  }
  if (hintSpot && now < hintUntil) {
    const ph = 0.5 + 0.5 * Math.sin(now / 160);
    ctx.strokeStyle = `rgba(255,183,3,${0.45 + ph * 0.55})`;
    ctx.lineWidth = 5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(hintSpot.x, hintSpot.y, 44 + ph * 16, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (lastWrong && now < wrongUntil && ((lastWrong.side === "R") === isRight)) {
    const a = Math.max(0, (wrongUntil - now) / 700);
    ctx.strokeStyle = `rgba(230,57,70,${a})`; ctx.lineWidth = 6; ctx.lineCap = "round";
    const { x: wx, y: wy } = lastWrong;
    ctx.beginPath();
    ctx.moveTo(wx - 16, wy - 16); ctx.lineTo(wx + 16, wy + 16);
    ctx.moveTo(wx + 16, wy - 16); ctx.lineTo(wx - 16, wy + 16);
    ctx.stroke();
  }
  ctx.restore();
  text(isRight ? "THE EDIT" : "THE ORIGINAL", x + PW / 2, PANEL_Y - 26, 15, "#9fb6cc", "center", 700);
}

function drawLens(now) {
  if (!lens || screen !== "play" || paused) return;
  let px = null, els = null;
  if (mouse.x >= LEFT_X && mouse.x < LEFT_X + PW) { px = mouse.x - LEFT_X; els = scene.elements; }
  else if (mouse.x >= RIGHT_X && mouse.x < RIGHT_X + PW) { px = mouse.x - RIGHT_X; els = rightEls; }
  if (px == null || mouse.y < PANEL_Y || mouse.y >= PANEL_Y + PH) return;
  const py = mouse.y - PANEL_Y, R = 92, Z = 1.9;
  ctx.save();
  ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "#22304a"; ctx.fillRect(mouse.x - R, mouse.y - R, R * 2, R * 2);
  ctx.translate(mouse.x, mouse.y); ctx.scale(Z, Z); ctx.translate(-px, -py);
  paintPanel(ctx, scene, els, now);
  ctx.restore();
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(mouse.x, mouse.y, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#8a6642"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(mouse.x + R * 0.72, mouse.y + R * 0.72);
  ctx.lineTo(mouse.x + R * 1.18, mouse.y + R * 1.18); ctx.stroke();
}

function backdrop(now) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#16233a"); g.addColorStop(0.6, "#1d2f4a"); g.addColorStop(1, "#142035");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#ffe8a3";
  for (let i = 0; i < 46; i++) {
    const x = (i * 293.7 + Math.sin(now / 2400 + i) * 9) % W;
    const y = (i * 167.3) % H;
    ctx.globalAlpha = 0.08 + 0.18 * (0.5 + 0.5 * Math.sin(now / 900 + i * 1.7));
    ctx.beginPath(); ctx.arc(x, y, 1.7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawTitle(now) {
  text("TWINLIGHT ATELIER", W / 2, 86, 58, "#f4ead8", "center", 800);
  text("spot the difference — two paintings, a few quiet edits", W / 2, 132, 22, "#9fb6cc");
  text("Click every place where the right painting differs from the left. Wrong clicks cost 5 seconds.", W / 2, 168, 18, "#c7d6e8");
  const cw = 392, ch = 196, gap = 26;
  const x0 = (W - cw * 3 - gap * 2) / 2, y0 = 210;
  SCENES.forEach((sc, i) => {
    const x = x0 + (i % 3) * (cw + gap), y = y0 + Math.floor(i / 3) * (ch + gap);
    const v = variantElements(sc);
    addBtn(`level:${i}`, x, y, cw, ch, "");
    const hover = mouse.x >= x && mouse.x <= x + cw && mouse.y >= y && mouse.y <= y + ch;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = hover ? 24 : 12; ctx.shadowOffsetY = 6;
    rr(x, y, cw, ch, 16); ctx.fillStyle = "#f4ead8"; ctx.fill();
    ctx.restore();
    ctx.save();
    rr(x + 7, y + 7, cw - 14, ch - 62, 11); ctx.clip();
    ctx.translate(x + 7, y + 7); ctx.scale((cw - 14) / PW, (ch - 62) / PH);
    paintPanel(ctx, sc, sc.elements, now);
    ctx.restore();
    ctx.save();
    rr(x + cw - 118, y + ch - 118, 104, 52, 8); ctx.clip();
    ctx.translate(x + cw - 118, y + ch - 118); ctx.scale(104 / PW, 52 / PH);
    paintPanel(ctx, sc, v.els, now);
    ctx.restore();
    ctx.strokeStyle = "rgba(20,32,53,0.35)"; ctx.lineWidth = 2;
    rr(x + cw - 118, y + ch - 118, 104, 52, 8); ctx.stroke();
    text(`${i + 1}. ${sc.name}`, x + 18, y + ch - 36, 21, "#22304a", "left", 800);
    const p = progress[i];
    const meta = p ? `${"★".repeat(p.stars)}${"☆".repeat(3 - p.stars)}  best ${fmt(p.best)}`
                   : `${sc.diffs.length} differences · par ${fmt(sc.par)}`;
    text(meta, x + 18, y + ch - 14, 15.5, "#5b718c", "left", 600);
    if (hover) { ctx.strokeStyle = "#ffb703"; ctx.lineWidth = 4; rr(x, y, cw, ch, 16); ctx.stroke(); }
  });
  const totalStars = SCENES.reduce((s, _, i) => s + (progress[i]?.stars || 0), 0);
  text(totalStars ? `Gallery stars: ${totalStars} / ${SCENES.length * 3}   ·   keys 1–6 choose · H hint · L lens · P pause · M mute`
                  : "keys 1–6 choose a scene · H hint · L magnifier · P pause · M mute",
    W / 2, H - 38, 17, "#8fa9c4");
}

function drawPlay(now) {
  text(scene.name.toUpperCase(), W / 2, 40, 34, "#f4ead8", "center", 800);
  text(scene.sub, W / 2, 72, 17.5, "#9fb6cc");
  drawPanel(LEFT_X, scene.elements, false, now);
  drawPanel(RIGHT_X, rightEls, true, now);

  const by = PANEL_Y + PH + 34;
  const pipW = 30, totalW = spots.length * pipW;
  spots.forEach((s, i) => {
    const x = W / 2 - totalW / 2 + i * pipW + pipW / 2;
    ctx.beginPath(); ctx.arc(x, by + 6, 10, 0, Math.PI * 2);
    ctx.fillStyle = found.has(s.id) ? "#06d6a0" : "rgba(159,182,204,0.28)";
    ctx.fill();
    if (found.has(s.id)) text("✓", x, by + 7, 13, "#07332a", "center", 800);
  });
  text(`${found.size} / ${spots.length} found`, W / 2, by + 38, 18, "#c7d6e8", "center", 700);
  feed.forEach((f, i) => text(f, W / 2, by + 66 + i * 22, 15.5, `rgba(159,182,204,${1 - i * 0.24})`));

  text(`⏱ ${fmt(totalTime())}`, LEFT_X + 6, by + 2, 30, "#f4ead8", "left", 800);
  text(`par ${fmt(scene.par)} · mistakes ${mistakes}${penalty ? ` (+${penalty}s)` : ""}`,
    LEFT_X + 6, by + 36, 16, "#9fb6cc", "left");
  const bw = 118, bh = 46, bx = W - 24 - bw * 4 - 30;
  drawBtn(addBtn("hint", bx, by - 16, bw, bh, `💡 Hint ×${hintsLeft}`));
  drawBtn(addBtn("lens", bx + (bw + 10), by - 16, bw, bh, lens ? "🔍 Lens on" : "🔍 Lens"));
  drawBtn(addBtn("pause", bx + (bw + 10) * 2, by - 16, bw, bh, paused ? "▶ Resume" : "⏸ Pause"));
  drawBtn(addBtn("mute", bx + (bw + 10) * 3, by - 16, bw, bh, isMuted() ? "🔇 Muted" : "🔊 Sound"));
  drawBtn(addBtn("restart", bx + (bw + 10) * 2, by + 42, bw, 40, "↺ Restart"));
  drawBtn(addBtn("title", bx + (bw + 10) * 3, by + 42, bw, 40, "☰ Scenes"));

  if (paused) {
    ctx.fillStyle = "rgba(10,18,32,0.72)"; ctx.fillRect(0, 0, W, H);
    text("PAUSED", W / 2, H / 2 - 30, 54, "#f4ead8", "center", 800);
    text("the paintings wait, politely", W / 2, H / 2 + 14, 20, "#9fb6cc");
    drawBtn(addBtn("pause", W / 2 - 110, H / 2 + 52, 220, 54, "▶ Resume"), true);
  }
  drawLens(now);
}

function drawWin(now) {
  drawPlay(now);
  ctx.fillStyle = "rgba(10,18,32,0.68)"; ctx.fillRect(0, 0, W, H);
  const cw = 560, ch = 430, x = (W - cw) / 2, y = (H - ch) / 2;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  rr(x, y, cw, ch, 22); ctx.fillStyle = "#f7efdd"; ctx.fill();
  ctx.restore();
  const done = screen === "done";
  text(done ? "THE WHOLE GALLERY, RESTORED" : "EVERY EDIT FOUND", W / 2, y + 52, 30, "#22304a", "center", 800);
  text(done ? "All six paintings match again. The atelier can close for the night."
            : `${scene.name} is whole again.`, W / 2, y + 88, 17.5, "#5b718c");
  for (let i = 0; i < 3; i++) {
    const sx = W / 2 + (i - 1) * 92, sy = y + 152;
    const on = i < winInfo.stars;
    const pop = 1 + 0.08 * Math.sin(now / 300 + i);
    ctx.save(); ctx.translate(sx, sy); ctx.scale(pop, pop);
    ctx.fillStyle = on ? "#ffb703" : "rgba(91,113,140,0.3)";
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 17 : 40;
      const px = Math.cos(a) * r, py = Math.sin(a) * r;
      k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  const rows = [
    ["Time", `${fmt(winInfo.t)}  (par ${fmt(scene.par)})`],
    ["Mistakes", `${winInfo.mistakes}`],
    ["Hints used", `${winInfo.hintsUsed} / 3`],
    ["Score", `${winInfo.score.toLocaleString()}`],
  ];
  rows.forEach(([k, v], i) => {
    text(k, x + 90, y + 222 + i * 34, 19, "#5b718c", "left", 600);
    text(v, x + cw - 90, y + 222 + i * 34, 19, "#22304a", "right", 800);
  });
  if (!done && level < SCENES.length - 1)
    drawBtn(addBtn("next", W / 2 - 236, y + ch - 72, 224, 52, "Next painting →"), true);
  else
    drawBtn(addBtn("again", W / 2 - 236, y + ch - 72, 224, 52, "↺ Play again"), true);
  drawBtn(addBtn("title", W / 2 + 12, y + ch - 72, 224, 52, "☰ All scenes"));
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (screen === "play" && !paused) elapsed += dt;
  buttons.length = 0;
  backdrop(now);
  if (screen === "title") drawTitle(now);
  else if (screen === "play") drawPlay(now);
  else drawWin(now);
  particles = particles.filter((p) => (p.life += dt) < p.ttl);
  for (const p of particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 330 * dt;
    ctx.globalAlpha = 1 - p.life / p.ttl;
    ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}

// screenshot staging (?shot=start|play|end)
if (shot === "play" || shot === "end") {
  startLevel(0);
  elapsed = 74;
  spots.slice(0, shot === "end" ? spots.length : 3).forEach((s) => found.add(s.id));
  feed = spots.slice(0, 3).map((s) => `✓ ${s.label}`);
  if (shot === "end") { winInfo = { t: 118, stars: 3, score: 1840, mistakes: 1, hintsUsed: 0 }; screen = "win"; }
}
say("Twinlight Atelier, a spot-the-difference game. Choose a scene to begin.");
requestAnimationFrame(frame);

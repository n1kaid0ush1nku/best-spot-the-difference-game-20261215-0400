// Tiny WebAudio chimes — no assets, created on first user gesture.
let ac = null, muted = false;
export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }
function ctx() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ac.state === "suspended") ac.resume();
  return ac;
}
function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const a = ctx(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, a.currentTime + at);
  g.gain.exponentialRampToValueAtTime(gain, a.currentTime + at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + at + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + at); o.stop(a.currentTime + at + dur + 0.05);
}
export const sfx = {
  found(n = 0) { const base = 523 * Math.pow(1.059, Math.min(n, 8)); tone(base, 0, 0.22); tone(base * 1.5, 0.07, 0.3); },
  wrong() { tone(196, 0, 0.2, "triangle", 0.14); tone(147, 0.08, 0.26, "triangle", 0.12); },
  hint() { tone(880, 0, 0.18, "sine", 0.1); tone(1175, 0.1, 0.24, "sine", 0.1); },
  click() { tone(660, 0, 0.08, "triangle", 0.07); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.42)); },
};

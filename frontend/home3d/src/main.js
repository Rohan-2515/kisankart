import * as THREE from "three";
import Lenis from "lenis";
import { cameraAt, lightAt, step } from "./env.js";
import { buildField, buildSky, buildAir } from "./field.js";
import { buildPlant, buildUnder, buildGates, SPOTS } from "./plant.js";
import { Post } from "./post.js";
import { Ambience } from "./sound.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = $("#k3d"), canvas = $("#k3d-canvas");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const chapters = $$(".ch", root);

/* ---------- the page: works with or without WebGL ---------- */
const lenis = calm ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
let tops = [], T = 0, shownT = -1;
function measure() { tops = chapters.map((c) => c.getBoundingClientRect().top + scrollY); tops.push(document.documentElement.scrollHeight - innerHeight + 1); }
function storyTime() {
  const y = scrollY; let i = 0;
  while (i < chapters.length - 1 && y >= tops[i + 1]) i++;
  return i + clamp((y - tops[i]) / Math.max(tops[i + 1] - tops[i], 1));
}
const goTo = (t) => { const i = Math.min(Math.floor(t), chapters.length - 1), y = tops[i] + (tops[i + 1] - tops[i]) * (t - i); lenis ? lenis.scrollTo(y, { duration: 2.2 }) : scrollTo(0, y); };

// text that comes and goes with the scroll: data-in="from to" in chapter progress
const cues = $$("[data-in]", root).map((el) => { const [a, b] = el.dataset.in.split(" ").map(Number); return { el, ch: chapters.indexOf(el.closest(".ch")), a, b, on: null }; });
function runCues(t) {
  for (const c of cues) {
    const q = t - c.ch, on = q >= c.a && q <= c.b;
    if (on !== c.on) { c.on = on; c.el.classList.toggle("on", on); c.el.classList.toggle("past", q > c.b); c.el.inert = !on; }
  }
}

// the little sun that shows how far the day has gone
const arc = $(".sunarc"), sunDot = $(".sunarc .dot"), arcName = $(".sunarc .name"), stops = $$(".sunarc [data-go]");
stops.forEach((b) => b.addEventListener("click", () => goTo(+b.dataset.go)));
let lastCh = -1;
function runArc(t) {
  const k = clamp(t / 8), a = Math.PI * (1 - k);
  sunDot.setAttribute("cx", 60 + Math.cos(a) * 50); sunDot.setAttribute("cy", 56 - Math.sin(a) * 46);
  const ch = Math.min(Math.floor(t + 0.08), 7);
  if (ch !== lastCh) { lastCh = ch; arcName.textContent = chapters[ch].dataset.name; stops.forEach((b, i) => b.toggleAttribute("aria-current", i === ch)); root.dataset.ch = ch; document.body.dataset.ch = ch; }
}

/* ---------- 3D product ring ---------- */
const ring = $(".ring"), cards = $$(".ring .pc"), ringState = { a: 0, v: 0, drag: null, moved: 0, target: null };
if (ring) {
  const n = cards.length;
  cards.forEach((c, i) => {
    c.style.setProperty("--a", (i * 360) / n + "deg"); c.draggable = false;
    c.addEventListener("focus", () => { if (c.matches(":focus-visible")) ringState.target = -(i * 360) / n; });
    c.addEventListener("click", (e) => { if (ringState.moved > 8) e.preventDefault(); });
  });
  const stage = $(".ringwrap");
  stage.addEventListener("pointerdown", (e) => { ringState.drag = e.clientX; ringState.moved = 0; ringState.target = null; });
  addEventListener("pointermove", (e) => { if (ringState.drag === null) return; const d = e.clientX - ringState.drag; ringState.drag = e.clientX; ringState.moved += Math.abs(d); ringState.v = d * 0.16; ringState.a += d * 0.16; });
  addEventListener("pointerup", () => { ringState.drag = null; }); addEventListener("pointercancel", () => { ringState.drag = null; });
  $$("[data-spin]").forEach((b) => b.addEventListener("click", () => { const s = 360 / n; ringState.target = Math.round((ringState.target ?? ringState.a) / s) * s - +b.dataset.spin * s; }));
}
function runRing(t, dt) {
  if (!ring || t < 4.8 || t > 6.2) return;
  if (ringState.target !== null) { ringState.a += (ringState.target - ringState.a) * (1 - Math.exp(-dt * 6)); ringState.v = 0; }
  else if (ringState.drag === null) { ringState.v *= Math.exp(-dt * 2.4); ringState.a += ringState.v * dt * 60 - (calm || $(".ringwrap:hover, .ringwrap:focus-within") ? 0 : 5 * dt); }
  const k = step(4.98, 5.3, t), out = step(5.86, 6.02, t);
  ring.style.transform = `translateY(${(1 - k) * 26 - out * 30}vh) rotateX(-5deg) rotateY(${ringState.a + (1 - k) * 110}deg)`;
  const n = cards.length;
  cards.forEach((c, i) => { const f = Math.cos(((i * 360) / n + ringState.a) * Math.PI / 180); c.style.filter = `brightness(${(0.42 + 0.58 * clamp(f * 0.5 + 0.6)).toFixed(3)})`; c.classList.toggle("back", f < 0.05); });
}

/* ---------- reading the leaf, choosing a nutrient ---------- */
const spots = $$(".hot"), result = $(".verdict"), count = $("[data-found]"); let found = 0, foundV = 0;
const reveal = () => { result.classList.add("open"); result.inert = false; };
spots.forEach((b) => b.addEventListener("click", () => {
  if (!b.classList.contains("got")) { b.classList.add("got"); b.setAttribute("aria-pressed", "true"); found++; count.textContent = found; if (found === spots.length) reveal(); }
}));
result.inert = true;
const NUT = { n: [0.45, 1.25, 0.22], p: [1.5, 0.62, 0.10], k: [1.35, 0.30, 0.42], z: [0.28, 0.85, 1.35] };
let nut = "n"; const nutNow = new THREE.Vector3(...NUT.n);
$$("[data-nut]").forEach((b) => b.addEventListener("click", () => {
  nut = b.dataset.nut; $$("[data-nut]").forEach((x) => x.setAttribute("aria-pressed", x === b)); $$("[data-nutinfo]").forEach((x) => { x.hidden = x.dataset.nutinfo !== nut; });
}));

/* ---------- the world ---------- */
const U = {}; for (const k of ["uTime", "uFog", "uCloud", "uStar", "uSick", "uHeal", "uRipe", "uNight", "uDis", "uScan", "uScanOn", "uFound", "uDew", "uExp", "uPx", "uNutOn", "uKind", "uGate"]) U[k] = { value: 0 };
for (const k of ["uTop", "uHor", "uSun", "uSunCol", "uAmb", "uSway", "uNut"]) U[k] = { value: new THREE.Vector3() };
U.uHand = { value: new THREE.Vector4() }; U.uHandVel = { value: new THREE.Vector2() }; U.uSpots = { value: SPOTS.map((s) => new THREE.Vector3(...s)) };

let renderer = null;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", stencil: false }); } catch (e) { root.classList.add("nogl"); }

const mouse = { x: 0, y: 0, sx: 0, sy: 0, seen: 0 };
addEventListener("pointermove", (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = -(e.clientY / innerHeight) * 2 + 1; mouse.seen = 1; }, { passive: true });
document.addEventListener("pointerleave", () => { mouse.seen = 0; });

let world = null;
function buildWorld() {
  renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.info.autoReset = true;
  const small = Math.min(innerWidth, innerHeight) < 620 || matchMedia("(pointer: coarse)").matches, weak = (navigator.hardwareConcurrency || 8) <= 4;
  // quality steps: the page moves down by itself when frames come late
  const Q = [{ dpr: 1.75, share: 1 }, { dpr: 1.35, share: 0.8 }, { dpr: 1, share: 0.6 }, { dpr: 0.8, share: 0.42 }, { dpr: 0.62, share: 0.28 }];
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.05, 900);
  const sky = buildSky(U), field = buildField(U), air = buildAir(U), plant = buildPlant(U), under = buildUnder(U), gates = buildGates(U);
  scene.add(sky, field.group, air, plant.group, under, gates.group);
  const post = new Post(renderer, U, small ? 2 : 4);
  world = { scene, camera, sky, field, air, plant, under, gates, post, Q, q: small ? 2 : weak ? 2 : 1, cam: { pos: new THREE.Vector3(), tgt: new THREE.Vector3() }, ray: new THREE.Raycaster(), hand: new THREE.Vector3(0, 0, 40), handS: new THREE.Vector3(0, 0, 40) };
  quality(world.q);
}
function quality(q) { const w = world; w.q = q; w.field.setShare(w.Q[q].share); resize(); }
function resize() {
  measure(); if (!world) return;
  const w = root.clientWidth, h = canvas.clientHeight || innerHeight, dpr = Math.min(devicePixelRatio || 1, world.Q[world.q].dpr);
  world.w = w; world.h = h; renderer.setPixelRatio(1); renderer.setSize(Math.round(w * dpr), Math.round(h * dpr), false);
  world.post.resize(Math.round(w * dpr), Math.round(h * dpr)); world.dpr = dpr; world.camera.aspect = w / h;
}

const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.7);
function leafAt(u, t, out) { // point on the main leaf, from its own mesh
  const p = world.plant.group.children[0].geometry.attributes.position, r = t * 72, c = (u + 1) * 3, r0 = Math.floor(r), c0 = Math.min(Math.floor(c), 5), fr = r - r0, fc = c - c0;
  out.set(0, 0, 0);
  for (const [a, b, w] of [[0, 0, (1 - fr) * (1 - fc)], [0, 1, (1 - fr) * fc], [1, 0, fr * (1 - fc)], [1, 1, fr * fc]]) { const i = (r0 + a) * 7 + c0 + b; out.x += p.getX(i) * w; out.y += p.getY(i) * w; out.z += p.getZ(i) * w; }
  return out.addScaledVector(U.uSway.value, t * t);
}

function draw(t, time, dt) {
  const W = world, cam = W.camera, c = cameraAt(t, W.cam), wide = W.w / W.h;
  if (wide < 1 && t > 2 && t < 4) { const k = step(2.6, 3.1, t) * (1 - step(3.9, 3.98, t)) * (0.055 + 0.075 * clamp((t - 3.1) / 0.75)); c.pos.x += k; c.tgt.x += k; }
  lightAt(t, U); U.uTime.value = time;
  const below = c.pos.y < -0.02;
  W.sky.visible = W.field.group.visible = W.air.visible = !below; W.plant.group.visible = !below; W.under.visible = below;
  W.plant.dew.visible = U.uDew.value > 0.01;
  // the visitor's head: small parallax, less when close
  const amt = calm ? 0 : clamp(c.pos.distanceTo(c.tgt) * 0.035, 0.02, 0.4);
  cam.position.copy(c.pos); cam.position.x += mouse.sx * amt; cam.position.y += mouse.sy * amt * 0.5 * (below ? 0.6 : 1); if (!below && cam.position.y < 0.05) cam.position.y = 0.05;
  cam.lookAt(c.tgt);
  // on tall screens keep the subject in frame, and lift it above the text
  const half = Math.tan((c.fov * Math.PI) / 360), need = 0.62; cam.fov = wide < 1 ? (Math.atan(half * Math.max(1, Math.min(need / wide, 1.5))) * 360) / Math.PI : c.fov;
  cam.near = c.focus && c.focus < 1.2 ? 0.02 : 0.05; cam.aspect = wide;
  if (Math.abs(c.shift) > 0.001) { const s = clamp(c.shift / 0.16, 0, 1.2); wide > 1 ? cam.setViewOffset(W.w, W.h, -c.shift * W.w, 0, W.w, W.h) : cam.setViewOffset(W.w, W.h, 0, 0.17 * s * W.h, W.w, W.h); } else cam.clearViewOffset();
  cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  U.uPx.value = (W.h * W.dpr) / (2 * Math.tan((cam.fov * Math.PI) / 360));

  // wind on the leaf, hand in the crop
  const g = calm ? 0 : 1; U.uSway.value.set(Math.sin(time * 0.9) * 0.008, Math.sin(time * 1.3 + 1) * 0.006, Math.sin(time * 0.7) * 0.005).multiplyScalar(g);
  W.ray.setFromCamera(tmp.set(mouse.x, mouse.y, 0), cam);
  const open = !below && (t < 2 || t > 5);
  if (mouse.seen && open && W.ray.ray.intersectPlane(plane, tmp) && tmp.distanceTo(cam.position) < 40) W.hand.copy(tmp);
  tmp2.copy(W.handS); W.handS.lerp(W.hand, 1 - Math.exp(-dt * 5)); tmp2.sub(W.handS).multiplyScalar(-1 / Math.max(dt, 0.008));
  const hs = U.uHand.value; hs.set(W.handS.x, W.handS.z, hs.z + ((mouse.seen && open && !calm ? 0.9 : 0) - hs.z) * (1 - Math.exp(-dt * 4)), 0);
  U.uHandVel.value.lerp(new THREE.Vector2(clamp(tmp2.x * 0.12, -1, 1), clamp(tmp2.z * 0.12, -1, 1)), 1 - Math.exp(-dt * 6));

  // chapter specific
  const q3 = t - 3; U.uScanOn.value = step(0.1, 0.16, q3) * (1 - step(0.86, 0.95, q3));
  U.uScan.value = q3 < 0.36 ? 0.36 + 0.60 * step(0.12, 0.36, q3) : 0.66 + Math.sin(time * 0.8) * 0.30;
  U.uFound.value = foundV * U.uNight.value;
  nutNow.lerp(tmp.set(...NUT[nut]), 1 - Math.exp(-dt * 4)); U.uNut.value.copy(nutNow); U.uKind.value = "npkz".indexOf(nut); U.uNutOn.value = step(4.3, 4.5, t);
  U.uGate.value = step(6.94, 7.2, t);
  placeGates(t);
  if (t > 3.2 && t < 3.97) for (const b of spots) { leafAt(+b.dataset.u, +b.dataset.v, tmp).project(cam); b.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * W.w}px,${(-tmp.y * 0.5 + 0.5) * W.h}px)`; }

  // passing through the soil: a short dark moment, no hard cut
  const dive = Math.max(1 - Math.abs(c.pos.y + 0.02) / 0.13, 0) * (t > 3.9 && t < 5.1 ? 1 : 0);
  W.post.render(W.scene, cam, { focus: c.focus, ap: calm ? c.ap * 0.6 : c.ap, glow: below ? 0.14 : 0.06 + U.uNight.value * 0.06, rays: below ? 0 : 1, fade: clamp(dive * 1.15), fadeCol: [0.055, 0.032, 0.02], warp: -0.05 });
}
const gateCards = $$(".gate");
function placeGates(t) {
  const W = world, G = W.gates, show = U.uGate.value > 0.001 && W.w > 820; G.group.visible = show; if (!show) return;
  const D = 10.5, cam = W.camera;
  G.gates.forEach((g, i) => {
    const r = gateCards[i].getBoundingClientRect(), nx = ((r.left + r.width / 2) / W.w) * 2 - 1, top = 1 - ((r.top - r.height * 0.13) / W.h) * 2, bot = 1 - ((r.bottom + r.height * 0.05) / W.h) * 2;
    const at = (x, y, o) => { o.set(x, y, 0.5).unproject(cam).sub(cam.position); return o.multiplyScalar(D / Math.max(-o.dot(tmp3.set(0, 0, 1).applyQuaternion(cam.quaternion)), 1e-4)).add(cam.position); };
    const a = at(nx, bot, new THREE.Vector3()), b = at(nx, top, new THREE.Vector3()), l = at(((r.left - 14) / W.w) * 2 - 1, bot, new THREE.Vector3()), s = b.y - a.y;
    g.scale.set(l.distanceTo(a), s / G.height, 1); g.position.copy(a); g.position.y -= (1 - U.uGate.value) * (s + 1); g.quaternion.copy(cam.quaternion);
    g.userData.hov.value += ((gateCards[i].matches(":hover, :focus-within") ? 1 : 0) - g.userData.hov.value) * 0.12;
  });
}
const tmp3 = new THREE.Vector3();

/* ---------- run ---------- */
const sound = new Ambience(), sb = $(".soundbtn");
sb.addEventListener("click", () => { const on = sound.toggle(); sb.setAttribute("aria-pressed", on); });

const REST = [0, 1.5, 2.72, 3.5, 4.5, 5.5, 6.6, 7.6];
let last = 0, clock = 0, slow = 0, seen = 0, manual = false;
function update(t, dt) { runCues(t); runArc(t); runRing(t, dt); if (t > 3.74 && t < 4) reveal(); foundV += ((found ? 1 : 0) - foundV) * (1 - Math.exp(-dt * 4)); sound.set(t); }
function frame(now) {
  requestAnimationFrame(frame); if (manual) return;
  const raw = (now - last) / 1000; last = now; const dt = clamp(raw, 0.001, 0.05); clock += calm ? 0 : dt;
  if (lenis) lenis.raf(now);
  T = storyTime();
  mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 2.5)); mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 2.5));
  update(T, dt); if (!world) return;
  const t = calm ? REST[Math.min(Math.floor(T), 7)] : T;
  if (calm && t === shownT && T < 3) return; shownT = t;
  draw(t, clock + 20, dt);
  // late frames for a second in a row: one quality step down
  if (document.visibilityState === "visible" && raw < 0.5) { seen++; slow = slow * 0.95 + raw * 0.05; if (seen > 45 && slow > 0.026 && world.q < world.Q.length - 1) { quality(world.q + 1); seen = 0; slow = 0.016; } }
}
measure(); addEventListener("resize", resize); addEventListener("load", resize); document.fonts?.ready.then(measure);
runCues(storyTime()); runArc(storyTime());
function start() {
  if (renderer) {
    try { buildWorld(); renderer.compile(world.scene, world.camera); draw(calm ? 0 : storyTime(), 20, 0.016); }
    catch (e) { console.error(e); world = null; root.classList.add("nogl"); }
  }
  root.classList.add("ready"); requestAnimationFrame((n) => { last = n; frame(n); });
}
canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); world = null; root.classList.add("nogl"); });
setTimeout(start, 30);

// For checking single moments of the story: kisanHome3d.still(3.5)
window.kisanHome3d = { still(t, time = 24) { manual = true; for (let i = 0; i < 40; i++) update(t, 0.05); if (world) draw(t, time, 0.05); }, play() { manual = false; }, info: () => ({ q: world?.q, dpr: world?.dpr, tris: renderer?.info.render.triangles, T }), quality: (q) => quality(q), goTo };

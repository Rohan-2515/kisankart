import * as THREE from "three";
import Lenis from "lenis";
import { cameraAt, lightAt, step, ANCHOR } from "./env.js";
import { buildOrchard, buildGround, buildGrass } from "./orchard.js";
import { buildSky, buildAir } from "./sky.js";
import { buildTrees, buildRain } from "./extras.js";
import { buildTractor, buildYard, buildPuffs } from "./machines.js";
import { Farmer, buildBody } from "./farmer.js";
import { buildFruit, onFruit } from "./fruit.js";
import { buildUnder } from "./under.js";
import { buildPom } from "./pom.js";
import { Post } from "./post.js";
import { Ambience } from "./sound.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = $("#k3d"), canvas = $("#k3d-canvas");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const chapters = $$(".ch", root), LAST = chapters.length - 1;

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
const arc = $(".sunarc"), sunDot = $(".sunarc .dot"), arcName = $(".sunarc .name b"), arcNo = $(".sunarc .no"), stops = $$(".sunarc [data-go]");
stops.forEach((b) => b.addEventListener("click", () => goTo(+b.dataset.go)));
let lastCh = -1;
function runArc(t) {
  const k = clamp(t / chapters.length), a = Math.PI * (1 - k);
  sunDot.setAttribute("cx", 60 + Math.cos(a) * 50); sunDot.setAttribute("cy", 56 - Math.sin(a) * 46);
  const ch = Math.min(Math.floor(t + 0.08), LAST);
  if (ch !== lastCh) { lastCh = ch; arcName.textContent = chapters[ch].dataset.name; arcNo.textContent = ch + 1; stops.forEach((b, i) => b.toggleAttribute("aria-current", i === ch)); root.dataset.ch = ch; document.body.dataset.ch = ch; }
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
  if (!ring || t < 6.8 || t > 8.2) return;
  if (ringState.target !== null) { ringState.a += (ringState.target - ringState.a) * (1 - Math.exp(-dt * 6)); ringState.v = 0; }
  else if (ringState.drag === null) { ringState.v *= Math.exp(-dt * 2.4); ringState.a += ringState.v * dt * 60 - (calm || $(".ringwrap:hover, .ringwrap:focus-within") ? 0 : 5 * dt); }
  const k = step(6.98, 7.3, t), out = step(7.86, 8.02, t);
  ring.style.transform = `translateY(${(1 - k) * 26 - out * 30}vh) rotateX(-5deg) rotateY(${ringState.a + (1 - k) * 110}deg)`;
  const n = cards.length;
  cards.forEach((c, i) => { const f = Math.cos(((i * 360) / n + ringState.a) * Math.PI / 180); c.style.filter = `brightness(${(0.42 + 0.58 * clamp(f * 0.5 + 0.6)).toFixed(3)})`; c.classList.toggle("back", f < 0.05); });
}

/* ---------- reading the fruit, choosing a nutrient ---------- */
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
const U = {}; for (const k of ["uTime", "uFog", "uCloud", "uStar", "uSick", "uHeal", "uNight", "uDis", "uScan", "uScanOn", "uFound", "uDew", "uExp", "uPx", "uNutOn", "uKind", "uShade", "uWet", "uPass", "uShOn"]) U[k] = { value: 0 };
for (const k of ["uTop", "uHor", "uSun", "uSunCol", "uAmb", "uNut", "uTrac", "uNoz", "uAim", "uFwd"]) U[k] = { value: new THREE.Vector3() };
const none = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); none.needsUpdate = true;
U.uHand = { value: new THREE.Vector4() }; U.uShM = { value: new THREE.Matrix4() }; U.uShMap = { value: none };

let renderer = null;
// Without a real graphics card the scene is far too slow: Google's page checker and old PCs get the pictures instead.
// Add ?3d=1 to the address to force the scene, for example in a test browser.
const force3d = new URLSearchParams(location.search).get("3d") === "1";
const softwareOnly = () => {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return true;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
};
try {
  if (!force3d && softwareOnly()) throw new Error("no graphics card");
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", stencil: false });
} catch (e) { root.classList.add("nogl"); }

const mouse = { x: 0, y: 0, sx: 0, sy: 0, seen: 0 };
addEventListener("pointermove", (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = -(e.clientY / innerHeight) * 2 + 1; mouse.seen = 1; }, { passive: true });
document.addEventListener("pointerleave", () => { mouse.seen = 0; });

let world = null, drawable = false;
function buildWorld() {
  renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.info.autoReset = true;
  const small = Math.min(innerWidth, innerHeight) < 620 || matchMedia("(pointer: coarse)").matches, weak = (navigator.hardwareConcurrency || 8) <= 4;
  // quality steps: the page moves down by itself when frames come late
  const Q = [{ dpr: 1.75, share: 1, sh: 2048 }, { dpr: 1.35, share: 0.8, sh: 2048 }, { dpr: 1, share: 0.55, sh: 1024 }, { dpr: 0.8, share: 0.35, sh: 1024 }, { dpr: 0.62, share: 0.2, sh: 512 }];
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.05, 900);
  const sky = buildSky(U), orchard = buildOrchard(U, renderer), ground = buildGround(U), grass = buildGrass(U), air = buildAir(U), trees = buildTrees(U), rain = buildRain(U), yard = buildYard(U), fruit = buildFruit(U), under = buildUnder(U), pom = buildPom(U);
  const tractor = buildTractor(U), body = buildBody(), driver = new Farmer(U, body, { tint: [1.15, 0.92, 0.72] }), sprayer = new Farmer(U, body, { spray: true });
  driver.group.position.set(0.06, 0.15, 0); driver.group.rotation.y = Math.PI / 2; tractor.body.add(driver.group); sprayer.group.rotation.y = Math.PI / 2;
  // dust behind the tines, smoke from the pipe, mist from the lance
  const dust = buildPuffs(U, 260, `float a=fract(uTime*.30+iR.x);p=vec3(uTrac.x-1.35-a*3.0,.06+a*(.25+.85*iR.y*iR.y),4.2+(iR.z-.5)*(1.8+a*1.4)+a*.35);p.x+=sin(uTime*.7+iR.w*20.)*.12*a;s=.12+.62*a;c=vec4(.44,.29,.185,uTrac.y*.24*smoothstep(0.,.10,a)*(1.-a)*(1.-a));`, { uTrac: U.uTrac });
  const smoke = buildPuffs(U, 46, `float a=fract(uTime*.55+iR.x);p=vec3(uTrac.x+1.58-a*1.5,2.0+a*.95+sin(uTime*2.+iR.y*9.)*.05*a,4.37+(iR.z-.5)*.4*a+a*.2);s=.03+.26*a;c=vec4(.16,.155,.15,uTrac.y*.20*(1.-a)*smoothstep(0.,.05,a));`, { uTrac: U.uTrac });
  const mist = buildPuffs(U, 420, `float a=fract(uTime*.85+iR.x);vec3 r=iR.yzw-.5;vec3 d=normalize(uAim+r*.34);p=uNoz+d*(1.9*(1.-exp(-2.6*a)))+vec3(.10*a,-.42*a*a+.10*a,.05*a)+r*.22*a;s=.012+.24*a;c=vec4(.86,.90,.92,.30*exp(-3.2*a)*smoothstep(0.,.02,a)+.035*(1.-a));`, { uNoz: U.uNoz, uAim: U.uAim });
  const fine = buildPuffs(U, 380, `float a=fract(uTime*1.25+iR.x);vec3 r=iR.yzw-.5;vec3 d=normalize(uAim+r*.40);p=uNoz+d*(2.3*(1.-exp(-2.0*a)))+vec3(0.,-.75*a*a,0.);s=.0028+.002*iR.y;c=vec4(1.,1.,1.,.75*(1.-a));vR=-1.;`, { uNoz: U.uNoz, uAim: U.uAim });
  scene.add(sky, ground, orchard.group, grass, trees, yard.group, tractor.group, sprayer.group, fruit.group, air, under, dust, smoke, mist, fine, rain, pom.group);
  const shRT = new THREE.WebGLRenderTarget(4, 4, { depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); shRT.depthTexture.minFilter = shRT.depthTexture.magFilter = THREE.NearestFilter;
  const post = new Post(renderer, U, small ? 2 : 4);
  world = { scene, camera, sky, orchard, ground, grass, air, trees, rain, yard, fruit, under, pom, tractor, driver, sprayer, dust, smoke, mist, fine, post, Q, q: small ? 2 : weak ? 2 : 1, shRT, shCam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    noCast: [sky, ground, grass, trees, air, under, dust, smoke, mist, fine, rain, pom.group, yard.splash], cam: { pos: new THREE.Vector3(), tgt: new THREE.Vector3() }, ray: new THREE.Raycaster(), hand: new THREE.Vector3(0, 0, 90), handS: new THREE.Vector3(0, 0, 90) };
  quality(world.q);
}
function quality(q) { const w = world; w.q = q; w.share = w.Q[q].share; w.grass.geometry.instanceCount = (w.grass.userData.full * w.share) | 0; w.shRT.setSize(w.Q[q].sh, w.Q[q].sh); resize(); }
function resize() {
  measure(); if (!world) return;
  const w = root.clientWidth, h = canvas.clientHeight || innerHeight, dpr = Math.min(devicePixelRatio || 1, world.Q[world.q].dpr);
  world.w = w; world.h = h; renderer.setPixelRatio(1); renderer.setSize(Math.round(w * dpr), Math.round(h * dpr), false);
  world.post.resize(Math.round(w * dpr), Math.round(h * dpr)); world.dpr = dpr; world.camera.aspect = w / h;
}

const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), tmp3 = new THREE.Vector3(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.5), ZERO = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const go = { trac: 0, tDist: 0, farm: 0, cut: 0 }, spots3 = spots.map((b) => onFruit(+b.dataset.u, +b.dataset.v, new THREE.Vector3()));

// the tractor and the farmer keep working while you read, whether or not you scroll
function actors(t, time, dt) {
  // at the end of the row the film cuts back to its start, so the work never stops
  if (go.cut || go.trac > 41 || go.farm > 41) { const was = go.cut; go.cut += dt / 0.6; if (was < 1 && go.cut >= 1) { go.trac = 5; go.farm = -2; } if (go.cut >= 2) go.cut = 0; }
  const W = world, onT = t > 1.80 && t < 3.2, onW = t > 1.95 && t < 3.05, onF = t < 1.0 || onW || (t > 7.85 && t < 9.05);
  if (onT) { const v = 0.95; go.trac += v * dt * (calm ? 0 : 1); U.uTrac.value.set(go.trac, calm ? 0.6 : clamp(v), 0); } else { go.trac = 5; U.uTrac.value.set(t < 1.8 ? -9 : 60, 0, 0); }
  W.tractor.group.visible = onT || t < 1.8 || t > 8.7; const rest = !onT; ANCHOR.tractor.set(go.trac, 0, 4.2);
  W.tractor.group.position.set(rest ? (t < 1.8 ? -9 : 30) : go.trac, 0, 4.2); W.tractor.roll(go.trac, time, onT && !calm); W.driver.group.visible = onT || t < 1.8; if (W.driver.group.visible) W.driver.sit(time, go.trac);
  W.dust.visible = W.smoke.visible = onT;
  if (onW && t < 2.62) go.farm = go.trac - 8; // he works the row the tractor has just left
  else if (onF) go.farm += 0.40 * dt * (calm ? 0 : 1); else go.farm = -2; ANCHOR.farmer.set(go.farm, 0, 2.62);
  W.sprayer.group.visible = W.mist.visible = W.fine.visible = onF;
  if (onF) { W.sprayer.group.position.copy(ANCHOR.farmer); W.sprayer.walk(go.farm, time, calm); U.uNoz.value.copy(W.sprayer.nozzle); U.uAim.value.copy(W.sprayer.aim); }
  const near = t > 2.95 && t < 6.1; W.fruit.group.visible = near; if (near) W.fruit.run(time, U.uWet.value);
  if (t < 2.2 || t > 8.6) W.yard.run(calm ? 4 : time);
}

// everything within reach of the camera is drawn once from the sun, to know what lies in shadow
function shadows(c, below) {
  const W = world, S = W.shCam, d = c.pos.distanceTo(c.tgt), on = !below && c.pos.y < 9; U.uShOn.value = on ? 1 : 0; if (!on) return;
  const R = clamp(d * 0.75, 0.22, 11), rng = R < 1 ? 1.1 : R + 7; tmp.copy(c.tgt); if (R > 3) { tmp.sub(c.pos).setY(0).normalize().multiplyScalar(R * 0.72).add(c.pos); tmp.y = 0.5; }
  S.left = S.bottom = -R; S.right = S.top = R; S.near = 0; S.far = rng * 2; S.up.set(0, 0, -1); S.position.copy(tmp).addScaledVector(U.uSun.value, rng); S.lookAt(tmp); S.updateMatrixWorld();
  // move in whole texels, so that shadow edges do not crawl
  const px = (2 * R) / W.shRT.width; tmp2.copy(tmp).applyMatrix4(S.matrixWorldInverse); const o = tmp3.copy(ZERO).applyMatrix4(S.matrixWorldInverse); S.left -= o.x % px; S.right -= o.x % px; S.top -= o.y % px; S.bottom -= o.y % px; S.updateProjectionMatrix();
  U.uShM.value.multiplyMatrices(S.projectionMatrix, S.matrixWorldInverse);
  const was = W.noCast.map((m) => m.visible); W.noCast.forEach((m) => { m.visible = false; }); U.uPass.value = 1; U.uShMap.value = none;
  renderer.setRenderTarget(W.shRT); renderer.render(W.scene, S); U.uPass.value = 0; U.uShMap.value = W.shRT.depthTexture; W.noCast.forEach((m, i) => { m.visible = was[i]; });
}

function draw(t, time, dt) {
  const W = world, cam = W.camera; actors(t, time, dt); const c = cameraAt(t, W.cam), wide = W.w / W.h;
  lightAt(t, U); U.uTime.value = time;
  const below = c.pos.y < -0.02;
  for (const m of [W.sky, W.ground, W.orchard.group, W.grass, W.air, W.trees, W.yard.group]) m.visible = !below;
  if (below) { W.fruit.group.visible = W.tractor.group.visible = false; } W.under.visible = below; W.rain.visible = !below && U.uWet.value > 0.01; W.grass.visible = !below && c.pos.y < 9; W.air.children[0].visible = c.pos.y < 9;
  // first seconds: the camera comes down to the farmer at work
  if (intro < 1 && t < 0.5) { const e = 1 - Math.pow(1 - intro, 3), k = 1 - e; c.pos.y += k * 3.2; c.pos.z += k * 6; c.pos.x += k * 3.5; c.focus += k * 7; }
  if (wide < 1) { if (c.pos.y > 8 && t < 1) c.pos.z += 6 * step(8, 15, c.pos.y); const k = (clamp((t - 7.95) / 0.15) * clamp((8.75 - t) / 0.15) + clamp((0.5 - t) / 0.15) + clamp((t - 2.6) / 0.12) * clamp((3.05 - t) / 0.1)) * 0.36; c.pos.x -= k; c.tgt.x -= k; const f = clamp((0.5 - t) / 0.15); c.pos.z += f * 2.2; c.focus += f * 2.2; c.tgt.y -= f * 0.45; }
  // the visitor's head: small parallax, less when close, and a little breath in the hand that holds the camera
  const reach = c.pos.distanceTo(c.tgt), amt = calm ? 0 : clamp(reach * 0.035, 0.012, 0.4), hand = calm || t > 9.1 ? 0 : clamp(reach * 0.0022, 0.0006, 0.02);
  cam.position.copy(c.pos); cam.position.x += mouse.sx * amt + Math.sin(time * 0.61) * hand; cam.position.y += mouse.sy * amt * 0.5 * (below ? 0.6 : 1) + Math.sin(time * 0.83 + 1) * hand * 0.7; if (!below && cam.position.y < 0.05) cam.position.y = 0.05;
  cam.lookAt(c.tgt);
  // on tall screens keep the subject in frame, and lift it above the text
  const half = Math.tan((c.fov * Math.PI) / 360), need = 0.62; cam.fov = wide < 1 ? (Math.atan(half * Math.max(1, Math.min(need / wide, 1.5))) * 360) / Math.PI : c.fov;
  cam.near = c.focus && c.focus < 1.2 ? 0.02 : c.pos.y > 9 && t < 9 ? 0.5 : 0.05; cam.aspect = wide;
  if (Math.abs(c.shift) > 0.001) { const s = clamp(Math.abs(c.shift) / 0.16, 0, 1.2); wide > 1 ? cam.setViewOffset(W.w, W.h, -c.shift * W.w, 0, W.w, W.h) : cam.setViewOffset(W.w, W.h, 0, 0.17 * s * W.h, W.w, W.h); } else cam.clearViewOffset();
  cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.getWorldDirection(U.uFwd.value);
  U.uPx.value = (W.h * W.dpr) / (2 * Math.tan((cam.fov * Math.PI) / 360));

  // the visitor's hand in the grass and the leaves
  W.ray.setFromCamera(tmp.set(mouse.x, mouse.y, 0), cam);
  const open = !below && (t < 3 || t > 6.95);
  if (mouse.seen && open && W.ray.ray.intersectPlane(plane, tmp) && tmp.distanceTo(cam.position) < 30) W.hand.copy(tmp);
  W.handS.lerp(W.hand, 1 - Math.exp(-dt * 5)); const hs = U.uHand.value; hs.set(W.handS.x, W.handS.z, hs.z + ((mouse.seen && open && !calm ? 0.9 : 0) - hs.z) * (1 - Math.exp(-dt * 4)), 0);

  // step specific
  const q5 = t - 5; U.uScanOn.value = step(0.1, 0.16, q5) * (1 - step(0.86, 0.95, q5));
  U.uScan.value = q5 < 0.36 ? -1.1 + 2.2 * step(0.12, 0.36, q5) : Math.cos(time * 0.8) * 1.05;
  U.uFound.value = foundV * U.uNight.value;
  nutNow.lerp(tmp.set(...NUT[nut]), 1 - Math.exp(-dt * 4)); U.uNut.value.copy(nutNow); U.uKind.value = "npkz".indexOf(nut); U.uNutOn.value = step(6.3, 6.5, t);
  if (t > 5.2 && t < 5.97) spots.forEach((b, i) => { tmp.copy(spots3[i]).project(cam); b.style.transform = `translate(${(tmp.x * 0.5 + 0.5) * W.w}px,${(-tmp.y * 0.5 + 0.5) * W.h}px)`; });
  placePom(t, dt);
  if (!below) { W.orchard.update(cam, W.share); shadows(c, below); }

  // passing through the soil: a short dark moment, no hard cut
  const dive = Math.max(1 - Math.abs(c.pos.y + 0.02) / 0.13, 0) * (t > 5.9 && t < 7.1 ? 1 : 0);
  W.post.render(W.scene, cam, { focus: c.focus || 1, ap: calm ? c.ap * 0.6 : c.ap, glow: below ? 0.10 : 0.022 + U.uNight.value * 0.05, rays: below ? 0 : 1, fade: clamp(Math.max(dive, go.cut ? 1.25 - Math.abs(go.cut - 1) * 1.25 : 0) * 1.15), fadeCol: [0.055, 0.032, 0.02], warp: -0.03 });
}

/* the last step: the pomegranate on the table opens, and each piece is a way into the site */
const gateCards = $$(".gate"), pomSlots = $$(".gate .pom");
function placePom(t, dt) {
  const W = world, P = W.pom, show = t > 8.98 && pomSlots.length === 3; P.group.visible = show; if (!show) return;
  const cam = W.camera, D = 4.4, th = Math.tan((cam.fov * Math.PI) / 360), hh = th * D, hw = hh * (W.w / W.h), desk = W.w > 820;
  const enter = step(9.0, 9.24, t), open = step(9.26, 9.60, t), crack = step(9.24, 9.30, t);
  // a level frame in front of the camera
  const f = tmp.copy(U.uFwd.value).setY(0).normalize().clone(), r = new THREE.Vector3().crossVectors(f, UP), at = (x, y, z) => new THREE.Vector3().copy(cam.position).addScaledVector(r, x).addScaledVector(UP, y).addScaledVector(f, z);
  const pitch = U.uFwd.value.y * D, yaw = Math.atan2(-f.x, -f.z);
  P.keyDir.set(0, 0, 0).addScaledVector(r, -0.50).addScaledVector(UP, 0.72).addScaledVector(f, -0.50).normalize();
  const slot = pomSlots.map((el) => { const b = el.getBoundingClientRect(); return { x: (((b.left + b.width / 2) / W.w) * 2 - 1) * hw, y: (1 - ((b.top + b.height / 2) / W.h) * 2) * hh + pitch, s: (b.height / W.h) * hh }; });
  const s0 = desk ? slot[1].s : hh * 0.36, mid = { x: 0, y: desk ? slot[1].y : pitch + hh * 0.05 }, drop = (1 - enter) * hh * 2.1, floor = slot[1].y - slot[1].s * 0.86 - drop;
  P.pieces.forEach((p, i) => {
    const S = slot[i], hot = gateCards[i].matches(":hover, :focus-within") && open > 0.95 ? 1 : 0, hv = p.userData.hov; hv.value += (hot - hv.value) * (1 - Math.exp(-dt * 7));
    const s = s0 + (S.s - s0) * open, hop = Math.sin(open * Math.PI) * 0.10 * hh, part = crack * 0.035 * s * (1 - open), a = p.userData.turn;
    p.position.copy(at(mid.x + (S.x - mid.x) * open + Math.sin(a) * -part * -1, mid.y + (S.y - mid.y) * open + hop - drop + hv.value * s * 0.13, D - hv.value * 0.10 + Math.cos(a) * part)); p.scale.setScalar(s);
    p.rotation.set(0, 0, 0); p.rotateY(yaw + a * (1 - open) + (1 - enter) * 2.4 + (calm ? 0 : Math.sin(clock * 0.5 + i * 2) * 0.05 * open + mouse.sx * 0.12 * open + hv.value * Math.sin(clock * 1.6) * 0.10)); p.rotateX(-0.16 * open - hv.value * 0.10); p.rotateZ((i - 1) * -0.07 * open);
    P.blobs[i].set(p.position.clone().applyMatrix4(cam.matrixWorldInverse).x, -D, s * 0.95, 1 - hv.value * 0.45);
    const L = P.loose[i]; L.visible = desk; L.position.copy(at(S.x, floor, D - s * 0.35)); L.rotation.y = yaw; L.scale.setScalar(s * 0.95);
  });
  P.grow.value = step(9.42, 9.62, t); P.table.visible = desk; P.table.position.copy(at(0, floor - 0.1, D - 0.9)); P.table.rotation.y = yaw; P.table.scale.set(hw * 3.2, 1, 5.2);
}

/* ---------- run ---------- */
const sound = new Ambience(), sb = $(".soundbtn");
sb.addEventListener("click", () => { const on = sound.toggle(); sb.setAttribute("aria-pressed", on); });

const REST = [0.1, 1.38, 2.5, 3.6, 4.85, 5.5, 6.5, 7.5, 8.4, 9.8];
let last = 0, clock = 0, slow = 0, seen = 0, manual = false, intro = calm ? 1 : 0;
function update(t, dt) { runCues(t); runArc(t); runRing(t, dt); if (t > 5.74 && t < 6) reveal(); foundV += ((found ? 1 : 0) - foundV) * (1 - Math.exp(-dt * 4)); sound.set(t); }
function frame(now) {
  requestAnimationFrame(frame); if (manual) return;
  const raw = (now - last) / 1000; last = now; const dt = clamp(raw, 0.001, 0.05); clock += calm ? 0 : dt; intro = Math.min(1, intro + dt / 4.6);
  if (lenis) lenis.raf(now);
  T = storyTime();
  mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 2.5)); mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 2.5));
  update(T, dt); if (!world || !drawable) return;
  const t = calm ? REST[Math.min(Math.floor(T), LAST)] : T;
  if (calm && t === shownT && (T < 5 || T > 8)) return; shownT = t;
  draw(t, clock + 20, dt);
  // late frames for a second in a row: one quality step down
  if (document.visibilityState === "visible" && raw < 0.5 && now - readyAt > 4000) { seen++; slow = slow * 0.95 + raw * 0.05; if (seen > 45 && slow > 0.026 && world.q < world.Q.length - 1) { quality(world.q + 1); seen = 0; slow = 0.016; } }
}
measure(); addEventListener("resize", resize); addEventListener("load", resize); document.fonts?.ready.then(measure);
runCues(storyTime()); runArc(storyTime());
const noPicture = (why) => { console.error("KisanKart 3D is off:", why); run++; world = null; drawable = false; root.classList.add("nogl"); };
let tries = 0, run = 0, readyAt = 0;
async function start() {
  const mine = ++run;  // a start that lost its graphics card half-way must not touch the next one
  if (renderer) {
    // a main shader the graphics driver refuses would leave a black page: show the pictures instead
    const broken = []; renderer.debug.onShaderError = (gl, prog, vs, fs) => { broken.push(gl.getProgramInfoLog(prog) || gl.getShaderInfoLog(fs) || gl.getShaderInfoLog(vs) || "shader"); };
    try {
      buildWorld();
      // drivers can need many seconds here; not waiting for them in one go keeps the page usable
      await Promise.race([Promise.all([renderer.compileAsync(world.scene, world.camera), renderer.compileAsync(world.post.warm(), world.post.cam)]), new Promise((ok) => setTimeout(ok, 20000))]);
      if (mine !== run) return;
      draw(calm ? REST[0] : storyTime(), 20, 0.016);
      if (broken.length) noPicture(broken.join(" | "));
      else { drawable = true; readyAt = performance.now(); }
    } catch (e) { if (mine !== run) return; noPicture(e); }
  }
  root.classList.add("ready");
}
canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); noPicture("context lost"); });
// the browser gave the graphics card back (low memory, sleep, driver restart): build the farm again
canvas.addEventListener("webglcontextrestored", () => { if (tries++ < 3) { root.classList.remove("nogl"); start(); } });
requestAnimationFrame((n) => { last = n; frame(n); });  // text and pictures follow the scroll while the 3D is still loading
setTimeout(start, 30);

// For checking single moments of the story: kisanHome3d.still(3.5)
window.kisanHome3d = { still(t, time = 24) { manual = true; intro = 1; for (let i = 0; i < 40; i++) update(t, 0.05); if (world) draw(t, time, 0.05); }, play() { manual = false; }, info: () => ({ q: world?.q, dpr: world?.dpr, tris: world?.post.tris, T }), quality: (q) => quality(q), go, sound: (t) => sound.set(t), goTo };

// All sounds are made in the browser, no audio files. Off until the visitor asks for it.
const band = (t, a, b, soft = 0.12) => Math.max(0, Math.min(1, (t - a) / soft + 1, (b - t) / soft + 1)); // 1 inside a..b, fading outside
export class Ambience {
  constructor() { this.on = false; }
  build() {
    const c = (this.c = new AudioContext()), out = (this.out = c.createGain()), safe = c.createDynamicsCompressor(); out.gain.value = 0; out.connect(safe).connect(c.destination); this.ch = {};
    const loop = (brown) => { // one long stretch of noise that repeats without a click
      const len = c.sampleRate * 6, x = 4000, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); let b = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = b * 0.98 + w * 0.02; d[i] = brown ? b * 6 : w * 0.5; } for (let i = 0; i < x; i++) { const k = i / x; d[i] = d[i] * k + d[len - x + i] * (1 - k); }
      const n = c.createBufferSource(); n.buffer = buf; n.loop = true; n.loopEnd = (len - x) / c.sampleRate; n.start(0, Math.random() * 4); return n; };
    const brown = loop(true), white = loop(false), gain = (v, to = out) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
    const filt = (type, f, q, to) => { const n = c.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.connect(to); return n; };
    const wave = (type, f, amt, param) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; g.gain.value = amt; o.connect(g).connect(param); o.start(); return o; };
    const ch = (k) => (this.ch[k] = gain(0));

    const wind = filt("bandpass", 420, 0.5, ch("wind")); brown.connect(wind); wave("sine", 0.11, 190, wind.frequency);
    const night = ch("night"); [4150, 4480].forEach((hz, i) => { const g = gain(0.012, night); const o = c.createOscillator(); o.frequency.value = hz; o.connect(g); o.start(); wave("square", 13 + i * 3, 0.012, g.gain); });
    // water: a low rush, and bright drops on top that keep changing pitch
    const water = ch("water"); const rush = filt("bandpass", 900, 0.4, gain(0.75, water)); white.connect(rush); wave("sine", 0.7, 160, rush.frequency); const gl = filt("bandpass", 2300, 3.2, gain(0.55, water)); white.connect(gl); wave("sine", 5.3, 700, gl.frequency); wave("triangle", 8.1, 420, gl.frequency);
    // tractor: slow diesel strokes through a dull pipe, with a rattle on each stroke
    const trac = ch("tractor"), pipe = filt("lowpass", 240, 1.2, gain(0.9, trac)), beat = gain(0.55, pipe); wave("square", 19, 0.45, beat.gain); wave("sawtooth", 38, 0.6, beat); wave("sawtooth", 57.4, 0.35, beat); brown.connect(beat); const rat = gain(0.05, trac); wave("square", 19, 0.05, rat.gain); white.connect(filt("bandpass", 1500, 0.8, rat));
    // spray: a fine hiss that breathes with the pump
    const spray = ch("spray"), hiss = gain(0.6, spray); white.connect(filt("highpass", 4300, 0.5, hiss)); wave("sine", 3.4 / 6.283, 0.18, hiss.gain);
    // rain: thick patter, with thunder far away
    const rain = ch("rain"); white.connect(filt("bandpass", 5200, 0.35, gain(0.5, rain))); white.connect(filt("bandpass", 1100, 0.5, gain(0.32, rain))); this.thunder = gain(0, rain); brown.connect(filt("lowpass", 95, 0.8, this.thunder));
    this.day = ch("day");
    setInterval(() => { if (!this.on || document.hidden) return; if (this.lv?.day > 0.3 && Math.random() < 0.45) this.chirp(); if (this.lv?.rain > 0.5 && Math.random() < 0.10) { const g = this.thunder.gain, n = c.currentTime; g.cancelScheduledValues(n); g.setTargetAtTime(4, n, 0.12); g.setTargetAtTime(0, n + 0.6, 1.3); } }, 900);
  }
  chirp() {
    const c = this.c, base = 2300 + Math.random() * 1500, n = 2 + ((Math.random() * 4) | 0);
    for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 0.13; o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * (1.25 + Math.random() * 0.3), t + 0.05); o.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.11); o.connect(g).connect(this.day); o.start(t); o.stop(t + 0.13); }
  }
  pop() { if (!this.on) return; const c = this.c, t = c.currentTime; for (let i = 0; i < 5; i++) { const o = c.createOscillator(), g = c.createGain(), s = t + i * 0.035 + Math.random() * 0.02; o.type = "triangle"; o.frequency.setValueAtTime(320 + Math.random() * 260, s); o.frequency.exponentialRampToValueAtTime(70, s + 0.06); g.gain.setValueAtTime(0.16, s); g.gain.exponentialRampToValueAtTime(0.001, s + 0.08); o.connect(g).connect(this.out); o.start(s); o.stop(s + 0.1); } }
  toggle() { if (!this.c) this.build(); this.on = !this.on; this.c.resume(); this.out.gain.setTargetAtTime(this.on ? 0.6 : 0, this.c.currentTime, 0.4); return this.on; }
  // how loud each sound is at this moment of the story
  levels(t) {
    const under = band(t, 6.05, 6.93, 0.05), night = band(t, 5.05, 5.95), rain = band(t, 4.35, 4.95);
    return { wind: under ? 0.12 : night ? 0.22 : rain ? 0.4 : 0.55, night, day: Math.max(band(t, -1, 4.1), band(t, 7.2, 11)) * (1 - 0.6 * band(t, 2, 2.9)), water: 0.10 * band(t, 1.1, 1.4) + 0.42 * band(t, 1.6, 2.0, 0.2), tractor: 0.08 * band(t, 0.6, 1.1, 0.2) + 0.55 * band(t, 2.1, 2.62, 0.15), spray: 0.20 * Math.max(band(t, -1, 0.42), band(t, 2.7, 2.95, 0.12), band(t, 8.05, 8.68, 0.15)), rain: 0.30 * rain };
  }
  set(t) { if (!this.on) return; const l = (this.lv = this.levels(t)), now = this.c.currentTime; for (const k in l) this.ch[k].gain.setTargetAtTime(l[k], now, 0.35); if (this.was < 9.27 && t >= 9.27) this.pop(); this.was = t; }
}

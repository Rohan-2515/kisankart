// Wind, birds and crickets made in the browser, no audio files. Off until the visitor asks for it.
export class Ambience {
  constructor() { this.on = false; }
  build() {
    const c = (this.c = new AudioContext()), out = (this.out = c.createGain()); out.gain.value = 0; out.connect(c.destination);
    const len = c.sampleRate * 6, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0); let b = 0;
    for (let i = 0; i < len; i++) { b = b * 0.98 + (Math.random() * 2 - 1) * 0.02; d[i] = b * 6; }
    for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[len - 4000 + i] * (1 - k); }
    const n = c.createBufferSource(); n.buffer = buf; n.loop = true; n.loopEnd = (len - 4000) / c.sampleRate;
    const f = (this.f = c.createBiquadFilter()); f.type = "bandpass"; f.frequency.value = 420; f.Q.value = 0.5; this.wind = c.createGain(); this.wind.gain.value = 0.5; n.connect(f).connect(this.wind).connect(out); n.start();
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.11; lg.gain.value = 190; lfo.connect(lg).connect(f.frequency); lfo.start();
    this.night = c.createGain(); this.night.gain.value = 0; this.night.connect(out);
    [4150, 4480].forEach((hz, i) => { const o = c.createOscillator(), g = c.createGain(), m = c.createOscillator(), mg = c.createGain(); o.frequency.value = hz; g.gain.value = 0.012; m.type = "square"; m.frequency.value = 13 + i * 3; mg.gain.value = 0.012; m.connect(mg).connect(g.gain); o.connect(g).connect(this.night); o.start(); m.start(); });
    this.day = c.createGain(); this.day.gain.value = 0; this.day.connect(out);
    this.timer = setInterval(() => { if (this.on && this.day.gain.value > 0.1 && Math.random() < 0.45) this.chirp(); }, 900);
  }
  chirp() {
    const c = this.c, base = 2300 + Math.random() * 1500, n = 2 + ((Math.random() * 4) | 0);
    for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 0.13; o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * (1.25 + Math.random() * 0.3), t + 0.05); o.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.11); o.connect(g).connect(this.day); o.start(t); o.stop(t + 0.13); }
  }
  toggle() { if (!this.c) this.build(); this.on = !this.on; this.c.resume(); this.out.gain.setTargetAtTime(this.on ? 0.6 : 0, this.c.currentTime, 0.4); return this.on; }
  set(t) {
    if (!this.on) return; const now = this.c.currentTime, under = t > 4.05 && t < 4.95, night = t > 3 && t < 4;
    this.wind.gain.setTargetAtTime(under ? 0.12 : night ? 0.25 : 0.55, now, 0.5); this.night.gain.setTargetAtTime(night ? 1 : 0, now, 0.6); this.day.gain.setTargetAtTime(t < 2.3 || t > 6 ? 1 : 0, now, 0.6);
  }
}

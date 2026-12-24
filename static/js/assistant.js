// Kisan Sahayak: chat window, speech to text and text to speech. The voice parts are the browser's own and free.
(function () {
  var root = document.querySelector("[data-assistant]");
  if (!root) return;
  var $ = function (name) { return root.querySelector("[data-ks-" + name + "]"); };
  var panel = root.querySelector(".ks-panel"), log = $("log"), input = $("input"), mic = $("mic"),
      statusBar = $("status"), langBox = $("lang"), auto = $("auto"), sendButton = $("send");
  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis;
  var LISTEN = { hinglish: "hi-IN", hi: "hi-IN", mr: "mr-IN", en: "en-IN" };
  var TEXT = {
    hinglish: { hello: "Namaste! Kheti ka koi bhi sawaal poochein. Bolne ke liye 🎤 dabayein.", listen: "Sun raha hoon, boliye...", wait: "Soch raha hoon...", hear: "🔊 Sunein", stop: "⏹ Rokein", silent: "Kuch sunai nahi diya. 🎤 dabakar phir bolein.", signs: "Shayad ye ho. In nishaanon se milayein:", login: "Log in karein",
      ask: ["Tamatar ke patte peele ho rahe hain, kya karun?", "Gehu mein pehla paani kab dein?", "Spray karte waqt kya nahi karna chahiye?"] },
    hi: { hello: "नमस्ते! खेती का कोई भी सवाल पूछें। बोलने के लिए 🎤 दबाएं।", listen: "सुन रहा हूं, बोलिए...", wait: "सोच रहा हूं...", hear: "🔊 सुनें", stop: "⏹ रोकें", silent: "कुछ सुनाई नहीं दिया। 🎤 दबाकर फिर बोलें।", signs: "शायद यह हो। इन निशानों से मिलाएं:", login: "लॉग इन करें",
      ask: ["टमाटर के पत्ते पीले हो रहे हैं, क्या करूं?", "गेहूं में पहला पानी कब दें?", "स्प्रे करते समय क्या नहीं करना चाहिए?"] },
    mr: { hello: "नमस्कार! शेतीचा कोणताही प्रश्न विचारा. बोलण्यासाठी 🎤 दाबा.", listen: "ऐकत आहे, बोला...", wait: "विचार करत आहे...", hear: "🔊 ऐका", stop: "⏹ थांबवा", silent: "काही ऐकू आले नाही. 🎤 दाबून पुन्हा बोला.", signs: "कदाचित हे असू शकते. ही लक्षणे तपासा:", login: "लॉग इन करा",
      ask: ["टोमॅटोची पाने पिवळी पडत आहेत, काय करू?", "गव्हाला पहिले पाणी कधी द्यावे?", "फवारणी करताना काय करू नये?"] },
    en: { hello: "Hello! Ask any farming question. Tap 🎤 to speak.", listen: "Listening, please speak...", wait: "Thinking...", hear: "🔊 Listen", stop: "⏹ Stop", silent: "I did not hear anything. Tap 🎤 and speak again.", signs: "It may be this. Compare these signs:", login: "Log in",
      ask: ["My tomato leaves are turning yellow. What should I do?", "When should I give wheat its first irrigation?", "What should I avoid while spraying?"] }
  };
  var busy = false, talking = false, recognition = null, loaded = false, speechRun = 0, speakingButton = null;

  function store(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (e) { return null; }
  }
  function t() { return TEXT[langBox.value]; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function link(href, text, cls) { var a = el("a", cls, text); a.href = href; return a; }
  function setStatus(text) { statusBar.textContent = text || ""; statusBar.hidden = !text; }

  // ---- messages ----
  function chips(questions) {
    log.querySelectorAll(".ks-chips").forEach(function (c) { c.remove(); });
    if (!questions.length) return;
    var box = el("div", "ks-chips");
    questions.forEach(function (q) {
      var b = el("button", "", q);
      b.type = "button";
      b.addEventListener("click", function () { ask(q, false); });
      box.appendChild(b);
    });
    log.appendChild(box);
  }
  function problemCard(p) {
    var card = el("div", "ks-card");
    if (!p.sure) card.appendChild(el("small", "", t().signs));
    card.appendChild(link(p.url, p.title + (p.hindi ? " (" + p.hindi + ")" : "")));
    var list = el("ul");
    p.signs.forEach(function (s) { list.appendChild(el("li", "", s)); });
    p.medicines.forEach(function (m) {
      var li = el("li");
      li.appendChild(link(m.url, m.name));
      li.appendChild(el("small", "", m.strength));
      li.appendChild(el("small", "", m.dose));
      list.appendChild(li);
    });
    card.appendChild(list);
    return card;
  }
  function productCard(p) {
    var card = el("div", "ks-card");
    card.appendChild(link(p.url, p.name + (p.price ? " · " + p.price : "")));
    if (p.dose) card.appendChild(el("small", "", p.dose));
    return card;
  }
  function show(m) {
    var box = el("div", "ks-msg " + m.role + (m.urgent ? " urgent" : ""));
    box.appendChild(el("p", "", m.text));
    if (m.role === "assistant") {
      m.calls.forEach(function (c) { box.appendChild(link("tel:" + c.number, "📞 " + c.label, "ks-call")); });
      m.problems.forEach(function (p) { box.appendChild(problemCard(p)); });
      m.products.forEach(function (p) { box.appendChild(productCard(p)); });
      if (m.link) box.appendChild(link(m.link.url, m.link.label, "btn btn-sm ks-link"));
      if (synth) {
        var b = el("button", "ks-speak", t().hear);
        b.type = "button";
        b.style.display = "block";
        b.addEventListener("click", function () {
          if (speakingButton === b) stopSpeaking(); else { stopTalking(); speak(m, b); }
        });
        box.appendChild(b);
        box.speakButton = b;
      }
    }
    log.appendChild(box);
    return box;
  }
  function showError(text, needsLogin) {
    var box = el("div", "ks-msg error");
    box.appendChild(el("p", "", text));
    if (needsLogin) box.appendChild(link(root.dataset.login, t().login, "btn btn-sm btn-primary ks-link"));
    log.appendChild(box);
    log.scrollTop = log.scrollHeight;
  }
  function welcome() {
    log.textContent = "";
    log.appendChild(el("div", "ks-msg", t().hello));
    chips(t().ask);
  }
  function post(url, body) {
    return fetch(url, { method: "POST", body: JSON.stringify(body || {}),
      headers: { "Content-Type": "application/json", "X-CSRFToken": root.dataset.csrf } });
  }

  function ask(text, byVoice) {
    text = text.trim();
    if (!text || busy) return;
    busy = true;
    sendButton.disabled = true;
    stopSpeaking();
    chips([]);
    show({ role: "user", text: text });
    input.value = "";
    log.scrollTop = log.scrollHeight;
    setStatus(t().wait);
    post(root.dataset.ask, { text: text, lang: langBox.value }).then(function (r) {
      return r.json().then(function (data) { return { status: r.status, data: data }; });
    }).then(function (r) {
      setStatus("");
      if (r.data.error) {
        talking = false;
        showError(r.data.error, r.status === 401);
        if (r.status !== 401) input.value = text;
        return;
      }
      var box = show(r.data);
      chips(r.data.next);
      box.scrollIntoView({ block: "start" });
      if (r.data.urgent) talking = false;
      if ((byVoice || auto.checked) && box.speakButton && !panel.hidden) speak(r.data, box.speakButton, function () { if (talking) listen(); });
    }).catch(function () {
      talking = false;
      setStatus("");
      showError("Internet ya server se connection nahi hua. Phir se poochein.");
      input.value = text;
    }).then(function () { busy = false; sendButton.disabled = false; });
  }

  // ---- speaking ----
  function voiceFor(lang) {
    var voices = synth.getVoices(), base = lang.slice(0, 2);
    var find = function (b) {
      return voices.filter(function (v) { return v.lang.replace("_", "-") === b + "-IN"; })[0] ||
             voices.filter(function (v) { return v.lang.slice(0, 2) === b; })[0];
    };
    // Marathi uses the same script, so a Hindi voice can read it when there is no Marathi one.
    return find(base) || (base === "mr" ? find("hi") : null);
  }
  function pieces(text) {
    // Chrome cuts off long speech, so read it in short parts.
    var out = [];
    text.split(/(?:[।!?\n]|\.(?=\s|$))+/).forEach(function (s) {
      s = s.trim();
      while (s.length > 160) {
        var cut = s.lastIndexOf(" ", 160);
        if (cut < 1) cut = 160;
        out.push(s.slice(0, cut));
        s = s.slice(cut).trim();
      }
      if (s) out.push(s);
    });
    return out;
  }
  function stopSpeaking() {
    speechRun++;
    if (synth) synth.cancel();
    if (speakingButton) speakingButton.textContent = t().hear;
    speakingButton = null;
  }
  function speak(m, button, done) {
    stopSpeaking();
    var run = speechRun, voice = voiceFor(m.speech_lang), parts = pieces(m.speak);
    if (!voice && synth.getVoices().length) {
      talking = false;
      setStatus("Is browser mein is bhasha ki awaaz nahi hai. Chrome ya Edge mein kholein.");
      return;
    }
    speakingButton = button;
    button.textContent = t().stop;
    (function next() {
      if (run !== speechRun) return;
      if (!parts.length) { stopSpeaking(); if (done) done(); return; }
      var u = new SpeechSynthesisUtterance(parts.shift());
      u.lang = voice ? voice.lang : m.speech_lang;
      if (voice) u.voice = voice;
      u.rate = 0.95;
      u.onend = next;
      u.onerror = function () { if (run === speechRun) { stopSpeaking(); talking = false; } };
      synth.speak(u);
    })();
  }

  // ---- listening ----
  function micOn(on) { mic.setAttribute("aria-pressed", on ? "true" : "false"); }
  function stopTalking() {
    talking = false;
    if (recognition) { var r = recognition; recognition = null; r.abort(); }
    micOn(false);
    setStatus("");
  }
  function listen() {
    var heard = "", problem = "", r = new Recognition();
    recognition = r;
    r.lang = LISTEN[langBox.value];
    r.interimResults = true;
    r.onresult = function (e) {
      if (recognition !== r) return;
      heard = "";
      for (var i = 0; i < e.results.length; i++) heard += e.results[i][0].transcript;
      input.value = heard;
    };
    r.onerror = function (e) { problem = e.error; };
    r.onend = function () {
      if (recognition !== r) return;
      recognition = null;
      micOn(false);
      setStatus("");
      if (heard.trim()) return ask(heard, true);
      talking = false;
      if (problem === "not-allowed" || problem === "service-not-allowed") setStatus("Mic band hai. Browser mein is website ko microphone ki permission dein.");
      else if (problem === "audio-capture") setStatus("Microphone nahi mila. Mic jodkar phir try karein.");
      else if (problem === "network") setStatus("Awaaz pehchanne ke liye internet chahiye. Phir try karein.");
      else setStatus(t().silent);
    };
    try { r.start(); } catch (e) { recognition = null; talking = false; return; }
    micOn(true);
    setStatus(t().listen);
  }
  mic.addEventListener("click", function () {
    if (recognition || talking) { stopTalking(); stopSpeaking(); return; }
    if (busy) return;
    if (!Recognition) { setStatus("Is browser mein bolkar poochna nahi chalta. Chrome ya Edge mein kholein, ya sawaal likhein."); return; }
    stopSpeaking();
    talking = true; // after a spoken answer the mic opens again, until it is tapped or hears nothing
    listen();
  });

  // ---- window ----
  function toggle(open) {
    panel.hidden = !open;
    root.classList.toggle("open", open);
    root.querySelector(".ks-fab").setAttribute("aria-expanded", open ? "true" : "false");
    if (!open) { stopTalking(); stopSpeaking(); root.querySelector(".ks-fab").focus(); return; }
    input.focus();
    if (loaded) return;
    loaded = true;
    welcome();
    if (!root.dataset.user) return;
    fetch(root.dataset.history).then(function (r) { return r.json(); }).then(function (d) {
      if (!d.messages.length || busy || log.querySelector(".user")) return;
      chips([]);
      d.messages.forEach(show);
      chips(d.messages[d.messages.length - 1].next || []);
      log.scrollTop = log.scrollHeight;
    }).catch(function () {});
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-ks-toggle]")) toggle(panel.hidden);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) toggle(false); });
  window.addEventListener("pagehide", function () { if (synth) synth.cancel(); });
  $("form").addEventListener("submit", function (e) { e.preventDefault(); stopTalking(); ask(input.value, false); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); stopTalking(); ask(input.value, false); }
  });
  langBox.addEventListener("change", function () {
    store("ks-lang", langBox.value);
    stopTalking();
    stopSpeaking();
    if (!log.querySelector(".user")) welcome();
  });
  auto.addEventListener("change", function () { store("ks-auto", auto.checked ? "1" : "0"); if (!auto.checked) stopSpeaking(); });
  $("clear").addEventListener("click", function () {
    if (busy) return;
    stopTalking();
    stopSpeaking();
    post(root.dataset.clear).then(function (r) { if (!r.ok) throw r; welcome(); }).catch(function () { setStatus("Purani baat hat nahi payi. Phir try karein."); });
  });
  if (TEXT[store("ks-lang")]) langBox.value = store("ks-lang");
  auto.checked = store("ks-auto") === "1";
  if (synth) synth.getVoices(); // Chrome loads its voices only after the first call
})();

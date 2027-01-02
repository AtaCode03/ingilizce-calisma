/* Shared core: data loading, saved state, routing, motion and the small UI parts every screen uses. */
(function () {
  "use strict";

  const App = (window.App = { pages: {} });

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const trLower = (s) => String(s ?? "").toLocaleLowerCase("tr");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = () => innerWidth <= 700;
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ---------- Icons ---------- */
  const svg = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const icon = {
    home: svg('<path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4Z"/>'),
    net: svg('<circle cx="12" cy="12" r="3.2"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="6" cy="19" r="2"/><path d="m6.5 6.5 3.2 3.2M17.4 7.3l-3 2.6M7.4 17.5l2.5-3"/>'),
    cards: svg('<path d="M8 4h11v13H8Z"/><path d="M5 8v12h11"/>'),
    branch: svg('<path d="M5 12h6m0 0 7-7m-7 7 7 7"/><circle cx="5" cy="12" r="1.6"/>'),
    bulb: svg('<path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.6-1 1.3-1 2.1h-5c0-.8-.3-1.5-1-2.1A6 6 0 0 1 12 3Z"/><path d="M10 20h4"/>'),
    book: svg('<path d="M12 6c-2-1.6-4.7-2-8-2v14c3.3 0 6 .4 8 2 2-1.6 4.7-2 8-2V4c-3.3 0-6 .4-8 2Zm0 0v14"/>'),
    exam: svg('<path d="M5 4h14v16H5Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
    star: svg('<path d="m12 4 2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8L7 19l1.1-5.5L4 9.7 9.6 9Z"/>'),
    theme: svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>'),
    all: svg('<path d="M5 7h14M5 12h14M5 17h14"/>'),
    right: svg('<path d="M5 12h14m-6-6 6 6-6 6"/>'),
    left: svg('<path d="M19 12H5m6-6-6 6 6 6"/>'),
    back: svg('<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6"/>'),
    check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    x: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    sound: svg('<path d="M4 10v4h4l5 4V6L8 10H4Z"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6"/>'),
    flip: svg('<path d="M4 9a8 8 0 0 1 14-3l2 2m0-5v5h-5M20 15a8 8 0 0 1-14 3l-2-2m0 5v-5h5"/>'),
    play: svg('<path d="M7 5v14l11-7Z"/>'),
    hand: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13.5V5a2 2 0 0 1 4 0v5.5c0-1 4-1 4 .8 0-1 4-.8 4 1V15a7 7 0 0 1-7 7c-3 0-4.5-1-6-3l-3.3-4.3a1.7 1.7 0 0 1 2.6-2.2L8 14.5"/></svg>',
  };

  /* ---------- Data files, loaded only when a screen needs them ---------- */
  const DATA = {
    book: ["BOOK", "data/book.js?v=11"],
    grammar: ["GRAMMAR", "data/grammar.js?v=15"],
    phrasal: ["PHRASAL_VERBS", "data/phrasal_verbs.js?v=11"],
    vocab: ["VOCAB", "data/vocab.js?v=19"],
    yds: ["YDS", "data/yds.js?v=23"],
    ydsvocab: ["YDS_VOCAB", "data/yds_vocab.js?v=1"],
  };
  const loading = {};
  function need(names) {
    return Promise.all(
      names.map((n) => {
        const [global, src] = DATA[n];
        if (window[global]) return null;
        return (loading[n] ||= new Promise((ok, fail) => {
          const s = document.createElement("script");
          s.src = src;
          s.onload = ok;
          s.onerror = () => {
            delete loading[n];
            s.remove();
            fail(new Error(src));
          };
          document.head.append(s);
        }));
      })
    );
  }

  /* ---------- Saved state ----------
     The key and every older field keep their meaning, so old progress and old backups still load. */
  const KEY = "raw-book-v2";
  const emptyState = () => ({
    v: 3,
    mode: "home",
    grammarView: "hub",
    num: 3,
    grammarId: 1,
    vocabUnit: 1,
    vocabBook: "ydsvocab",
    vocabUnitBooks: { vocab: 1, ydsvocab: 1 },
    vocabTab: "cards",
    vocabLearned: {},
    vocabSrs: {},
    lesson: null,
    doneDay: 0,
    mapWord: "avoid",
    seen: {},
    steps: {},
    ydsExamId: 1,
    ydsQIdx: 0,
    ydsHint: true,
    ydsAnswers: {},
    answers: {},
    notes: {},
    words: {},
    bookmarks: {},
    grammarBookmarks: {},
  });
  const validId = (id) => /^\d+$/.test(id) && ((+id >= 1 && +id <= 1500) || +id > 20000);

  const STEPS = ["intro", "link", "pick", "gap", "find", "write"];
  const cleanBox = (v) => (Array.isArray(v) && v.length === 2 && v.every(Number.isFinite) ? [clamp(Math.round(v[0]), 1, 5), Math.round(v[1])] : null);
  /* A saved lesson may come from an edited backup, so every part is checked; a broken one is dropped and the rest of the progress stays. */
  function cleanLesson(l, withHistory = true) {
    if (!isObj(l) || !["new", "review", "practice"].includes(l.kind) || !Array.isArray(l.ids) || !Array.isArray(l.q)) return null;
    const ids = l.ids.map(String);
    if (!ids.length || ids.length > 30 || l.q.length > 400 || !ids.every(validId) || !Number.isInteger(l.p) || l.p < 0 || l.p > l.q.length) return null;
    if (!l.q.every((s) => Array.isArray(s) && STEPS.includes(s[0]) && ids.includes(String(s[1])))) return null;
    const marks = (m) => Object.fromEntries(Object.keys(isObj(m) ? m : {}).filter((k) => m[k]).map((k) => [k, 1]));
    const out = { kind: l.kind, ids, q: l.q.map((s) => [s[0], String(s[1])]), p: l.p, bad: marks(l.bad), known: marks(l.known), box: {}, from: {}, max: Number.isFinite(l.max) ? clamp(l.max, 0, 1) : 0, hist: [] };
    for (const id of ids) {
      const b = isObj(l.box) ? l.box[id] : 0;
      out.box[id] = Number.isInteger(b) ? clamp(b, 0, 5) : 0;
      out.from[id] = cleanBox(isObj(l.from) ? l.from[id] : null);
    }
    if (["vocab", "ydsvocab"].includes(l.book) && Number.isInteger(l.unit) && Number.isInteger(l.part)) Object.assign(out, { book: l.book, unit: l.unit, part: l.part });
    if (withHistory && Array.isArray(l.hist))
      for (const h of l.hist.slice(-30)) {
        try {
          const old = cleanLesson(JSON.parse(h), false);
          if (!old) continue;
          delete old.hist;
          out.hist.push(JSON.stringify(old));
        } catch {}
      }
    return out;
  }
  function cleanAnswer(a) {
    const out = {};
    if (Number.isInteger(a.choice) && a.choice >= 0) out.choice = a.choice;
    if (typeof a.text === "string") out.text = a.text;
    for (const k of ["checked", "shown", "ok", "noteOpen"]) if (typeof a[k] === "boolean") out[k] = a[k];
    if (Array.isArray(a.out)) out.out = a.out.filter((x) => Number.isInteger(x) && x >= 0);
    if (Array.isArray(a.seq)) out.seq = a.seq.filter((x) => typeof x === "string");
    return out;
  }

  function cleanState(raw) {
    const s = emptyState();
    if (!isObj(raw)) return s;
    /* Before v3, ids above 20000 belonged to a list that no longer exists. */
    const current = raw.v === 3;
    const int = (x, lo, hi, d) => (Number.isFinite(x) ? clamp(Math.round(x), lo, hi) : d);
    s.num = int(raw.num, 1, 9999, s.num);
    s.grammarId = int(raw.grammarId, 1, 9999, s.grammarId);
    s.ydsExamId = int(raw.ydsExamId, 1, 999, 1);
    s.ydsQIdx = int(raw.ydsQIdx, 0, 79, 0);
    s.doneDay = current ? int(raw.doneDay, 0, 1e7, 0) : 0;
    if (typeof raw.ydsHint === "boolean") s.ydsHint = raw.ydsHint;
    if (current && ["vocab", "ydsvocab"].includes(raw.vocabBook)) s.vocabBook = raw.vocabBook;
    const units = isObj(raw.vocabUnitBooks) ? raw.vocabUnitBooks : {};
    s.vocabUnitBooks.vocab = int(current ? units.vocab : raw.vocabUnit ?? units.vocab, 1, 100, 1);
    if (current) s.vocabUnitBooks.ydsvocab = int(units.ydsvocab, 1, 9999, 1);
    if (isObj(raw.vocabLearned))
      for (const [id, v] of Object.entries(raw.vocabLearned)) if (v && validId(id) && (current || +id < 20000)) s.vocabLearned[id] = true;
    if (current && isObj(raw.vocabSrs))
      for (const [id, v] of Object.entries(raw.vocabSrs))
        if (validId(id) && cleanBox(v)) s.vocabSrs[id] = cleanBox(v);
    if (current) s.lesson = cleanLesson(raw.lesson);
    if (typeof raw.mapWord === "string") s.mapWord = raw.mapWord;
    if (isObj(raw.seen)) for (const [k, v] of Object.entries(raw.seen)) if (v) s.seen[k] = 1;
    if (isObj(raw.steps)) for (const [k, v] of Object.entries(raw.steps)) if (Number.isInteger(v) && v >= 0) s.steps[k] = v;
    if (isObj(raw.ydsAnswers))
      for (const [ex, map] of Object.entries(raw.ydsAnswers)) {
        if (!isObj(map)) continue;
        s.ydsAnswers[ex] = {};
        for (const [qi, c] of Object.entries(map)) if (Number.isInteger(c) && c >= 0 && c <= 4 && /^\d+$/.test(qi)) s.ydsAnswers[ex][qi] = c;
      }
    if (isObj(raw.answers)) for (const [id, v] of Object.entries(raw.answers)) if (isObj(v)) s.answers[id] = cleanAnswer(v);
    if (isObj(raw.words)) for (const [w, v] of Object.entries(raw.words)) if (isObj(v)) s.words[w] = { meaning: String(v.meaning ?? ""), learned: !!v.learned };
    if (isObj(raw.notes)) for (const [id, v] of Object.entries(raw.notes)) s.notes[id] = String(v);
    for (const k of ["bookmarks", "grammarBookmarks"]) if (isObj(raw[k])) for (const [id, v] of Object.entries(raw[k])) if (v) s[k][id] = true;
    return s;
  }

  /* Progress that cannot be read is never overwritten: it is copied aside first, or saving stays off. */
  let locked = false;
  let loadProblem = "";
  function loadState() {
    let saved;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      locked = true;
      loadProblem = "Tarayıcın kayıtlı ilerlemeyi okumama izin vermiyor. Bu oturumda yaptıkların kaydedilmeyecek.";
      return emptyState();
    }
    if (saved) {
      try {
        return cleanState(JSON.parse(saved));
      } catch {
        try {
          localStorage.setItem(`${KEY}-okunamayan`, saved);
          loadProblem = "Kayıtlı ilerlemen okunamadı, bu yüzden baştan başlıyorsun. Eski kaydın bir kopyasını sakladım. Elinde yedek dosyan varsa Ayarlar sayfasından yükle.";
        } catch {
          locked = true;
          loadProblem = "Kayıtlı ilerlemen okunamadı. Üstüne yazmamak için bu oturumda yaptıklarını kaydetmeyeceğim.";
        }
        return emptyState();
      }
    }
    const s = emptyState();
    try {
      for (const oldKey of ["raw-book-v1", "raw-state-v1"]) {
        const old = JSON.parse(localStorage.getItem(oldKey) || "null");
        for (const [w, v] of Object.entries(old?.words || {})) s.words[w] ||= { meaning: v.meaning || "", learned: !!v.learned };
      }
      const v0 = JSON.parse(localStorage.getItem("ing-durum") || "null");
      for (const [w, v] of Object.entries(v0?.kelimeler || {})) s.words[w] ||= { meaning: v.anlam || "", learned: v.kutu > 1 };
    } catch {}
    return s;
  }
  App.state = loadState();
  let warned = false;
  /* Returns whether the state really reached storage. */
  function save(quiet = false) {
    if (locked) return false;
    try {
      localStorage.setItem(KEY, JSON.stringify(App.state));
      return true;
    } catch {
      if (!warned && !quiet) {
        warned = true;
        notice("Tarayıcın kayıt yapamıyor. Sayfayı kapatırsan ilerlemen kaybolabilir.");
      }
      return false;
    }
  }
  /* Local calendar day, so a review falls due at the learner's own midnight. */
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);

  /* ---------- Motion ---------- */
  function spring(from, to, v, on, done, k = 210, c = 24) {
    if (reduced.matches) {
      on(to);
      done?.();
      return () => {};
    }
    let x = from;
    let t0 = performance.now();
    let id;
    const step = (t) => {
      const dt = Math.min(0.032, Math.max(0, t - t0) / 1000);
      t0 = t;
      for (let i = 0; i < 4; i++) {
        v += (-k * (x - to) - c * v) * (dt / 4);
        x += v * (dt / 4);
      }
      if (Math.abs(v) < 2 && Math.abs(x - to) < 0.4) {
        on(to);
        done?.();
        return;
      }
      on(x);
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }

  /* ---------- Screens ---------- */
  const main = $("#main");
  let cleanups = [];
  let busy = false;
  /* current: the page in the address bar. shown: the page whose data is loaded and drawn. */
  let current = null;
  let shown = null;
  let keyHandler = null;
  const onLeave = (f) => cleanups.push(f);
  const onKey = (f) => (keyHandler = f);

  function leave() {
    cleanups.forEach((f) => f());
    cleanups = [];
    keyHandler = null;
    closePopover();
  }

  /* Swaps the screen. Elements that share a view-transition-name morph into each other. */
  function swap(draw) {
    if (busy) return;
    busy = true;
    const run = () => {
      /* The address changed while the transition was starting; open() will draw the new page. */
      if (current !== shown) return (busy = false);
      leave();
      main.inert = false;
      try {
        draw();
      } finally {
        busy = false;
      }
      const h = $("h1", main);
      if (h && !main.contains(document.activeElement)) {
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }
    };
    if (!document.startViewTransition || reduced.matches || document.hidden) return run();
    const t = document.startViewTransition(run);
    t.ready.catch(() => {});
    t.finished.catch(() => {});
  }

  const parse = () => {
    const [name, ...args] = decodeURIComponent(location.hash.slice(1)).split("/");
    return App.pages[name] ? { name, args } : { name: "bugun", args: [] };
  };
  function draw() {
    const page = App.pages[shown.name];
    document.body.className = [page.focus && "is-focus", page.fixed && "is-fixed"].filter(Boolean).join(" ");
    page.render(...shown.args);
    $$(".nav a").forEach((a) => (a.dataset.nav === page.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  }
  async function open() {
    const target = (current = parse());
    /* While the next page loads, the old one must not react to keys or taps. */
    keyHandler = null;
    main.inert = true;
    const slow = setTimeout(() => {
      if (current !== target) return;
      leave();
      main.innerHTML = `<div class="page"><h1 class="title">Yükleniyor…</h1></div>`;
    }, 250);
    try {
      await need(App.pages[target.name].needs || []);
    } catch {
      clearTimeout(slow);
      if (current !== target) return;
      leave();
      main.inert = false;
      main.innerHTML = `<div class="page"><h1 class="title">Sayfa yüklenemedi.</h1><p class="lead">İnternet bağlantını kontrol et, sonra yeniden dene.</p><button class="btn primary" id="retry">Yeniden dene${icon.back}</button></div>`;
      $("#retry").onclick = open;
      return;
    }
    clearTimeout(slow);
    if (current !== target) return;
    busy = false;
    shown = target;
    swap(() => {
      draw();
      scrollTo(0, 0);
    });
  }
  const go = (hash) => (location.hash.slice(1) === hash ? open() : (location.hash = hash));
  const refresh = () => swap(draw);

  /* Every study screen has the same frame: progress on top, one sentence, the stage, one button below. */
  function screen({ top = "", task, stage, cls = "" }) {
    main.innerHTML = `${top}<h1 class="task">${task}</h1><div class="stage ${cls}">${stage}</div><div class="dock"></div>`;
  }
  const say = (text) => ($("#live").textContent = text);
  function dock(msg, buttons, mood = "") {
    const d = $(".dock", main);
    d.className = `dock ${mood}`;
    d.innerHTML = `<div class="msg">${msg}</div><div class="acts">${buttons}</div>`;
    say($(".msg", d).textContent);
    if (mood) $(".primary", d)?.focus({ preventScroll: true });
  }
  const button = (id, text, ic = icon.right, cls = "primary") => `<button type="button" class="btn ${cls}" id="${id}">${text}${ic}</button>`;
  const vt = (name) => `view-transition-name:${name}`;
  const listen = (text) => `<button type="button" class="listen" data-say="${esc(text)}">${icon.sound}Dinle</button>`;
  function speak(text) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.88;
      speechSynthesis.speak(u);
    } catch {}
  }

  /* fills: 0..1 per stop */
  const track = (fills, now, label) =>
    `<ol class="track" aria-label="${label}: ${fills.filter((f) => f >= 1).length} / ${fills.length}">${fills
      .map((f, i) => `<li class="${i === now ? "is-now" : ""}"><span class="rail"><i style="transform:scaleX(${f})"></i></span><span class="dot ${f >= 1 ? "is-full" : ""}">${icon.check}</span></li>`)
      .join("")}</ol>`;
  const topBar = (middle, canUndo) =>
    `<div class="top"><button type="button" class="quiet" id="quit">${icon.x}Çık</button>${middle}<button type="button" class="quiet" id="undo" ${canUndo ? "" : "disabled"}>${icon.back}Geri al</button></div>`;

  /* A drawn hand shows each new gesture once. */
  function showHand(key, host, frames) {
    if (App.state.seen[key] || reduced.matches) return () => {};
    const el = document.createElement("div");
    el.className = "hand";
    el.innerHTML = icon.hand;
    host.append(el);
    el.animate(frames, { duration: 1900, iterations: 3, delay: 700, fill: "both", easing: "cubic-bezier(.6,0,.3,1)" }).onfinish = () => el.remove();
    return () => {
      App.state.seen[key] = 1;
      save();
      el.remove();
    };
  }

  /* ---------- Answer parts ---------- */
  function bindOptions(onPick, host = main) {
    $(".opts", host).onclick = (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      $$(".opts button", host).forEach((x) => (x.disabled = true));
      onPick(b);
    };
  }
  /* Dragging a chip into the gap and tapping it do the same thing. */
  function bindGap(answer, onDone) {
    const slot = $(".slot", main);
    const chips = $$(".chips button", main);
    const stage = $(".stage", main);
    const over = (e) => {
      const r = slot.getBoundingClientRect();
      return e.clientX > r.left - 45 && e.clientX < r.right + 45 && e.clientY > r.top - 45 && e.clientY < r.bottom + 45;
    };
    const s0 = stage.getBoundingClientRect();
    const c0 = $(".chips", main).getBoundingClientRect();
    const y0 = slot.getBoundingClientRect();
    const a = { left: `${c0.left - s0.left + c0.width / 2}px`, top: `${c0.bottom - s0.top + 8}px` };
    const b = { left: `${y0.left - s0.left + y0.width / 2}px`, top: `${y0.top - s0.top + 10}px` };
    const handDone = showHand("gap", stage, [{ ...a, opacity: 0 }, { ...a, opacity: 1, offset: 0.2 }, { ...b, opacity: 1, offset: 0.75 }, { ...b, opacity: 0 }]);
    const place = (chip) => {
      handDone();
      const r = chip.getBoundingClientRect();
      chips.forEach((q) => (q.disabled = true));
      chip.style.cssText = "visibility:hidden";
      const ok = chip.dataset.v === answer;
      slot.textContent = chip.textContent;
      slot.className = `slot ${ok ? "ok" : "no"}`;
      const q = slot.getBoundingClientRect();
      if (!reduced.matches)
        slot.animate([{ transform: `translate(${r.left + r.width / 2 - q.left - q.width / 2}px,${r.top + r.height / 2 - q.top - q.height / 2}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" });
      onDone(ok, chip.dataset.v);
    };
    chips.forEach((chip) => {
      let p = null;
      let x = 0;
      let y = 0;
      let moved = false;
      chip.onpointerdown = (e) => {
        if (chip.disabled || e.button) return;
        p = [e.clientX, e.clientY];
        moved = false;
        chip.setPointerCapture(e.pointerId);
      };
      chip.onpointermove = (e) => {
        if (!p) return;
        x = e.clientX - p[0];
        y = e.clientY - p[1];
        if (Math.hypot(x, y) > 6) moved = true;
        if (!moved) return;
        chip.style.transform = `translate(${x}px,${y}px) scale(1.06)`;
        chip.style.zIndex = 9;
        slot.classList.toggle("is-ready", over(e));
      };
      chip.onpointerup = chip.onpointercancel = (e) => {
        if (!p) return;
        p = null;
        slot.classList.remove("is-ready");
        if (!moved) return;
        if (e.type === "pointerup" && over(e)) return place(chip);
        const [X, Y] = [x, y];
        spring(100, 0, 0, (m) => (chip.style.transform = `translate(${(X * m) / 100}px,${(Y * m) / 100}px)`), () => (chip.style.transform = chip.style.zIndex = ""));
      };
      chip.onclick = () => {
        if (moved) moved = false;
        else if (!chip.disabled) place(chip);
      };
    });
  }

  /* A physical card: tap to flip, throw right ("I know it") or left ("teach me"). */
  function Deck(host, { front, back, under = 0, name = "", yes, no, onFlip, onThrow }) {
    host.innerHTML = `${[2, 1].filter((n) => n <= under).map((n) => `<div class="under" style="--n:${n}"></div>`).join("")}
      <div class="card" style="${name ? vt(name) : ""}"><div class="inner"><div class="face">${front}</div><div class="face is-back" inert>${back}</div></div>
      <span class="stamp is-yes" aria-hidden="true">${yes}</span><span class="stamp is-no" aria-hidden="true">${no}</span></div>`;
    const card = $(".card", host);
    const [f, b] = $$(".face", card);
    const stampYes = $(".is-yes", card);
    const stampNo = $(".is-no", card);
    let flipped = false;
    let seen = false;
    const flip = (on = !flipped) => {
      flipped = on;
      card.classList.toggle("is-flipped", on);
      f.inert = on;
      b.inert = !on;
      if (on && !seen) {
        seen = true;
        onFlip();
      }
    };
    const put = (x, y) => {
      card.style.transform = `translate(${x}px,${y}px) rotate(${x / 24}deg)`;
      const o = Math.min(1, Math.abs(x) / 100);
      stampYes.style.opacity = x > 0 ? o : 0;
      stampNo.style.opacity = x < 0 ? o : 0;
    };
    let grab = null;
    let x = 0;
    let y = 0;
    let v = 0;
    let lastX = 0;
    let lastT = 0;
    let moved = 0;
    let stop;
    card.onpointerdown = (e) => {
      if (e.button || e.target.closest("button,summary")) return;
      stop?.();
      grab = [e.clientX - x, e.clientY - y];
      lastX = e.clientX;
      lastT = e.timeStamp;
      v = moved = 0;
      card.setPointerCapture(e.pointerId);
    };
    card.onpointermove = (e) => {
      if (!grab) return;
      const nx = e.clientX - grab[0];
      moved += Math.abs(nx - x);
      x = nx;
      y = (e.clientY - grab[1]) * 0.3;
      const dt = Math.max(1, e.timeStamp - lastT);
      v = 0.7 * v + 0.3 * (((e.clientX - lastX) / dt) * 1000);
      lastX = e.clientX;
      lastT = e.timeStamp;
      if (moved > 5) put(x, y);
    };
    card.onpointerup = card.onpointercancel = (e) => {
      if (!grab) return;
      grab = null;
      const up = e.type === "pointerup";
      if (moved <= 5 && up) {
        x = y = 0;
        put(0, 0);
        flip();
        return;
      }
      /* A finger that stopped before letting go is not a throw. */
      if (e.timeStamp - lastT > 80) v = 0;
      const aim = x + v * 0.16;
      if (up && Math.abs(aim) > 130) return onThrow(aim > 0);
      const [x0, y0] = [x || 1, y];
      stop = spring(x, 0, v, (n) => {
        x = n;
        y = (y0 * n) / x0;
        put(x, y);
      }, () => (x = y = 0));
    };
    onLeave(() => stop?.());
    return { flip, isSeen: () => seen };
  }

  /* ---------- Dialogs ---------- */
  function dialog(title, body) {
    const d = document.createElement("dialog");
    d.className = "sheet";
    d.innerHTML = `<div class="sheet-head"><h2>${title}</h2><button type="button" class="quiet" data-close>${icon.x}Kapat</button></div><div class="sheet-body">${body}</div>`;
    document.body.append(d);
    d.addEventListener("click", (e) => {
      if (e.target === d || e.target.closest("[data-close]")) d.close();
    });
    d.addEventListener("close", () => d.remove());
    d.showModal();
    return d;
  }
  function ask(title, text, yes) {
    return new Promise((ok) => {
      const d = dialog(title, `<p>${text}</p><div class="acts"><button type="button" class="btn" data-close>Vazgeç</button><button type="button" class="btn danger" data-yes>${yes}</button></div>`);
      let answer = false;
      $("[data-yes]", d).onclick = () => {
        answer = true;
        d.close();
      };
      d.addEventListener("close", () => ok(answer));
    });
  }
  const notice = (text) => dialog("Bilgi", `<p>${esc(text)}</p>`);

  /* ---------- Tap-to-translate ---------- */
  const pop = $("#popover");
  const cache = new Map();
  let ctrl = null;
  let justSelected = false;

  async function translate(raw, signal) {
    const q = raw.replace(/\s+/g, " ").trim();
    const key = q.toLowerCase();
    if (cache.has(key)) return cache.get(key);
    const keep = (out) => (cache.set(key, out), out);
    try {
      const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=tr&dt=t&dt=bd&q=${encodeURIComponent(q)}`, { signal });
      if (res.ok) {
        const data = await res.json();
        const text = (data?.[0] || []).map((s) => s?.[0] || "").join("").trim();
        const alts = [...new Set((data?.[1] || []).flatMap((g) => g?.[1] || []).map((a) => String(a).trim()))].filter((a) => a && trLower(a) !== trLower(text)).slice(0, 4);
        if (text) return keep({ text, alts });
      }
    } catch (err) {
      if (err?.name === "AbortError") throw err;
    }
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=en|tr`, { signal });
    if (!res.ok) throw new Error("network");
    const text = String((await res.json())?.responseData?.translatedText || "").trim();
    if (!text || /MYMEMORY WARNING/i.test(text)) throw new Error("empty");
    return keep({ text, alts: [] });
  }
  function closePopover() {
    ctrl?.abort();
    ctrl = null;
    pop.hidden = true;
    $$(".w.is-open").forEach((w) => w.classList.remove("is-open"));
  }
  function placePopover(r) {
    pop.style.left = `${clamp(r.left + r.width / 2 - pop.offsetWidth / 2, 12, innerWidth - pop.offsetWidth - 12)}px`;
    const below = r.bottom + 10;
    pop.style.top = `${below + pop.offsetHeight + 12 <= innerHeight ? below : Math.max(12, r.top - pop.offsetHeight - 10)}px`;
  }
  function openPopover(raw, rect, noteText = "") {
    const text = raw.replace(/\s+/g, " ").trim();
    if (!text || text.length > 450) return;
    closePopover();
    const key = text.toLowerCase();
    pop.innerHTML = `<p class="pop-en" lang="en">${esc(text)}</p><p class="pop-tr" role="status">Çevriliyor…</p>${noteText ? `<p>Kitabın notu: ${esc(noteText)}</p>` : ""}<div class="pop-acts">${listen(text)}<button type="button" class="listen" data-keep></button><button type="button" class="listen" data-shut>${icon.x}Kapat</button></div>`;
    const keep = $("[data-keep]", pop);
    const out = $(".pop-tr", pop);
    let meaning = noteText;
    const label = () => (keep.innerHTML = App.state.words[key] ? `${icon.check}Listende` : `${icon.star}Listeme ekle`);
    label();
    keep.onclick = () => {
      if (App.state.words[key]) delete App.state.words[key];
      else App.state.words[key] = { meaning, learned: false };
      save();
      label();
      $$(`.w[data-word="${CSS.escape(key)}"]`).forEach((w) => w.classList.toggle("is-saved", !!App.state.words[key]));
    };
    $("[data-shut]", pop).onclick = closePopover;
    pop.hidden = false;
    placePopover(rect);
    const mine = (ctrl = new AbortController());
    translate(text, mine.signal).then(
      (r) => {
        if (ctrl !== mine) return;
        meaning ||= r.text;
        if (App.state.words[key] && !App.state.words[key].meaning) {
          App.state.words[key].meaning = r.text;
          save();
        }
        out.innerHTML = `<b>${esc(r.text)}</b>${r.alts.length ? `<br>${r.alts.map(esc).join(", ")}` : ""}`;
        placePopover(rect);
      },
      (err) => {
        if (err?.name === "AbortError" || ctrl !== mine) return;
        out.innerHTML = `Çeviri alınamadı. İnternetini kontrol et. <button type="button" class="link" data-again>Yeniden dene</button>`;
        $("[data-again]", out).onclick = () => openPopover(raw, rect, noteText);
        placePopover(rect);
      }
    );
  }
  /* Wraps every English word so a tap can translate it. */
  const words = (text) =>
    String(text ?? "")
      .split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/)
      .map((part, i) => (i % 2 ? `<span class="w ${App.state.words[part.toLowerCase()] ? "is-saved" : ""}" data-word="${esc(part.toLowerCase())}">${esc(part)}</span>` : esc(part)))
      .join("");

  function onSelect(e) {
    if (e.target.closest?.("#popover, button, input, textarea, select, .card")) return;
    setTimeout(() => {
      const sel = getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      const range = sel.getRangeAt(0);
      const text = sel.toString().trim();
      if (!main.contains(range.commonAncestorContainer) || text.length < 2 || text.length > 450 || !/[A-Za-z]/.test(text)) return;
      const r = range.getBoundingClientRect();
      if (!r.width && !r.height) return;
      justSelected = true;
      setTimeout(() => (justSelected = false), 120);
      openPopover(text, r);
    }, 0);
  }
  main.addEventListener("mouseup", onSelect);
  main.addEventListener("touchend", onSelect, { passive: true });
  addEventListener("scroll", closePopover, { passive: true, capture: true });

  /* ---------- Global input ---------- */
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-say]");
    if (s) speak(s.dataset.say);
    const w = e.target.closest(".w");
    if (w && !justSelected && !getSelection()?.toString().trim()) {
      const wasOpen = w.classList.contains("is-open");
      closePopover();
      if (!wasOpen) {
        openPopover(w.dataset.word, w.getBoundingClientRect(), w.closest("[data-notes]") ? App.noteFor?.(w.dataset.word) : "");
        w.classList.add("is-open");
      }
    } else if (!pop.hidden && !justSelected && !pop.contains(e.target)) closePopover();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") return closePopover();
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input,textarea,select") || $("dialog[open]") || main.inert) return;
    if (/^[1-7]$/.test(e.key)) {
      const list = $$(".opts button, .chips button", main).filter((b) => !b.disabled);
      if (list.length) return list[e.key - 1]?.click();
    }
    if (e.key === "Enter" && !e.target.closest("button,a,summary")) return $(".dock .primary", main)?.click();
    keyHandler?.(e);
  });
  addEventListener("hashchange", open);

  if (loadProblem) notice(loadProblem);

  Object.assign(App, {
    isBusy: () => busy,
    $, $$, esc, isObj, clamp, trLower, reduced, narrow, shuffle, icon, need, emptyState, cleanState, save, today, spring, main, onLeave, onKey, swap, go, refresh, open,
    screen, dock, say, button, vt, listen, track, topBar, showHand, bindOptions, bindGap, Deck, dialog, ask, notice, words,
  });
})();

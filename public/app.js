/* İngilizce Çalışma — Okuma (Reader at Work), Konu Anlatımı & Phrasal Verbs.
   Tasarım: Google Stitch Alaska Reader / Longleat House bölünmüş ekran düzeni. */
(function () {
  "use strict";

  const BOOK = [...(window.BOOK || [])]
    .filter((p) => Array.isArray(p.sections) && p.sections.some((s) => Array.isArray(s.items) && s.items.length > 0))
    .sort((a, b) => a.num - b.num);
  const GRAMMAR = [...(window.GRAMMAR || [])].sort((a, b) => a.id - b.id);
  const GRAMMAR_GROUPS = [
    {
      id: "g1",
      code: "01",
      tag: "Temel Yapılar",
      title: "Temel Yapılar, İsimler ve Günlük Kalıplar",
      desc: "Kişi zamirleri, 'to be' köprüsü, artikeller, yer edatları, sayılar, saatler ve temel sahiplik-varoluş yapıları.",
      from: 1,
      to: 18,
    },
    {
      id: "g2",
      code: "02",
      tag: "Temel Zamanlar",
      title: "Temel Zamanlar, Edatlar ve Cümle Dizilimi",
      desc: "Can/can't, nesne zamirleri, şimdiki-geniş-geçmiş-gelecek zamanların mantığı, durum fiilleri ve SVOMPT dizilimi.",
      from: 19,
      to: 33,
    },
    {
      id: "g3",
      code: "03",
      tag: "Kipler & Kıyas",
      title: "Miktar, Kipler (Modallar) ve Karşılaştırma",
      desc: "Much/many/few/little, zorunluluk-olasılık-rica modalları, Past Continuous, bağlaçlar ve tüm karşılaştırma kalıpları.",
      from: 34,
      to: 50,
    },
    {
      id: "g4",
      code: "04",
      tag: "Perfect & Zamirler",
      title: "Perfect Zamanlar, Zarflar ve Zamirler",
      desc: "Present/Past/Future Perfect ailesi, Future in the Past, zarflar, belgisiz ve dönüşlü zamirler ile ileri 'THE' kullanımı.",
      from: 51,
      to: 65,
    },
    {
      id: "g5",
      code: "05",
      tag: "Koşul & Edilgen",
      title: "Karıştırılan Fiiller, Koşullar, Edilgen ve Ettirgen",
      desc: "Make/do, say/tell, Gerund/Infinitive, If Type 1–3 & Mixed, Wish, Past Modals, Passive Voice, Relative Clauses ve Causatives.",
      from: 66,
      to: 85,
    },
    {
      id: "g6",
      code: "06",
      tag: "İleri Cümle",
      title: "Dolaylı Anlatım, İleri Bağlaçlar ve Cümlecikler",
      desc: "So/such that, Reported & Indirect Speech, zıtlık-sebep-sonuç bağlaçları, 'GET', Noun Clause ve edat alan fiiller.",
      from: 86,
      to: 102,
    },
  ];
  const groupOfTopic = (id) => GRAMMAR_GROUPS.find((g) => id >= g.from && id <= g.to) || GRAMMAR_GROUPS[0];
  const PV_DATA = window.PHRASAL_VERBS || { particles: [], groups: [], questions: [] };
  const TOTAL_PV = PV_DATA.groups.reduce((acc, g) => acc + g.items.length, 0);
  /* Kelime kitabı: Zafer Hoca 1.500 kelime · 100 ünite (public/data/vocab.js). */
  const EMPTY_VOCAB = { totalWords: 0, perUnit: 15, units: [] };
  const VOCAB_BOOKS = {
    vocab: {
      data: window.VOCAB || EMPTY_VOCAB,
      search: "1.500 kelimede ara...",
      group: "15'er Kelime Grupları",
      unitsLabel: "Üniteler (15'erli)",
      drawer: "Kelimeler",
    },
  };
  let vocabBook = "vocab";
  let VOCAB = VOCAB_BOOKS.vocab.data;
  let VOCAB_UNITS = Array.isArray(VOCAB.units) ? VOCAB.units : [];
  const isVocabMode = (m) => (m || state.mode) === "vocab";
  const vocabTotalWords = () => VOCAB_UNITS.reduce((n, u) => n + (u.words?.length || 0), 0);
  const YDS = window.YDS || { exams: [] };
  const YDS_EXAMS = Array.isArray(YDS.exams) ? YDS.exams : [];

  const KEY = "raw-book-v2";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

  /* ================= Durum & Kalıcı Kayıt ================= */
  const emptyState = () => ({
    mode: "home",
    grammarView: "hub",
    num: BOOK[0]?.num ?? 3,
    grammarId: GRAMMAR[0]?.id ?? 1,
    vocabUnit: 1,
    vocabBook: "vocab",
    vocabUnitBooks: { vocab: 1 },
    vocabTab: "cards",
    vocabLearned: {},
    ydsExamId: YDS_EXAMS[0]?.id ?? 1,
    ydsQIdx: 0,
    ydsHint: true,
    ydsAnswers: {},
    answers: {},
    notes: {},
    words: {},
    bookmarks: {},
    grammarBookmarks: {},
  });

  function cleanState(raw) {
    const s = emptyState();
    if (!isObj(raw)) return s;
    if (raw.mode === "ydsvocab") s.mode = "vocab";
    else if (["home", "reading", "grammar", "phrasal", "vocab", "yds"].includes(raw.mode)) s.mode = raw.mode;
    s.vocabBook = "vocab";
    if (isObj(raw.vocabUnitBooks) && Number.isFinite(raw.vocabUnitBooks.vocab)) {
      s.vocabUnitBooks.vocab = Math.max(1, Math.min(100, Math.round(raw.vocabUnitBooks.vocab)));
    }
    if (["hub", "lesson"].includes(raw.grammarView)) s.grammarView = raw.grammarView;
    if (Number.isFinite(raw.num)) s.num = raw.num;
    if (Number.isFinite(raw.grammarId)) s.grammarId = raw.grammarId;
    if (Number.isFinite(raw.vocabUnit)) {
      s.vocabUnit = Math.max(1, Math.min(100, Math.round(raw.vocabUnit)));
    }
    if (["cards", "quiz", "fill"].includes(raw.vocabTab)) s.vocabTab = raw.vocabTab;
    if (isObj(raw.vocabLearned)) {
      for (const [id, v] of Object.entries(raw.vocabLearned)) {
        if (v && Number(id) >= 1 && Number(id) < 20000) s.vocabLearned[id] = true;
      }
    }
    if (Number.isFinite(raw.ydsExamId)) {
      const exists = YDS_EXAMS.some((ex) => ex.id === raw.ydsExamId);
      s.ydsExamId = exists ? raw.ydsExamId : YDS_EXAMS[0]?.id ?? 1;
    }
    if (Number.isFinite(raw.ydsQIdx)) s.ydsQIdx = Math.max(0, Math.round(raw.ydsQIdx));
    if (typeof raw.ydsHint === "boolean") s.ydsHint = raw.ydsHint;
    if (isObj(raw.ydsAnswers)) {
      for (const [exId, qMap] of Object.entries(raw.ydsAnswers)) {
        if (!isObj(qMap)) continue;
        s.ydsAnswers[exId] = {};
        for (const [qi, choice] of Object.entries(qMap)) {
          if (Number.isInteger(choice)) s.ydsAnswers[exId][qi] = choice;
        }
      }
    }
    for (const k of ["answers", "words"]) {
      if (isObj(raw[k])) {
        for (const [id, v] of Object.entries(raw[k])) if (isObj(v)) s[k][id] = v;
      }
    }
    if (isObj(raw.notes)) for (const [id, v] of Object.entries(raw.notes)) s.notes[id] = String(v);
    if (isObj(raw.bookmarks)) for (const [id, v] of Object.entries(raw.bookmarks)) if (v) s.bookmarks[id] = true;
    if (isObj(raw.grammarBookmarks)) for (const [id, v] of Object.entries(raw.grammarBookmarks)) if (v) s.grammarBookmarks[id] = true;
    return s;
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return cleanState(JSON.parse(saved));
      const s = emptyState();
      for (const oldKey of ["raw-book-v1", "raw-state-v1"]) {
        const old = JSON.parse(localStorage.getItem(oldKey) || "null");
        for (const [w, v] of Object.entries(old?.words || {})) {
          s.words[w] ||= { meaning: v.meaning || "", learned: !!v.learned };
        }
      }
      const v0 = JSON.parse(localStorage.getItem("ing-durum") || "null");
      for (const [w, v] of Object.entries(v0?.kelimeler || {})) {
        s.words[w] ||= { meaning: v.anlam || "", learned: v.kutu > 1 };
      }
      return s;
    } catch {
      return emptyState();
    }
  }

  let state = loadState();
  let warnedStorage = false;
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      if (!warnedStorage) alert("Tarayıcı kayıt yapamıyor; değişiklikler kaybolabilir.");
      warnedStorage = true;
    }
    updateWordCount();
  }

  let bookIndex = Math.max(0, BOOK.findIndex((p) => p.num === state.num));
  let grammarIndex = Math.max(0, GRAMMAR.findIndex((t) => t.id === state.grammarId));
  let hubGroupFilter = "all";
  let hubSearch = "";
  let hubPreviewId = GRAMMAR[grammarIndex]?.id ?? 1;
  let hubExpandedGroups = {};
  let pvFilter = "";
  let pvGroup = "all";
  let vocabWordIdx = 0;
  let vocabRange = Math.floor(((state.vocabUnit || 1) - 1) / 20);
  let vocabHideMeanings = false;
  let vocabRevealOnce = false;
  let vocabSearch = "";
  let vocabQuizData = null;
  let vocabFillData = null;
  let vocabLastFillInput = null;

  /* Aktif kelime kitabını (state.vocabBook) yükler; state.vocabUnit her zaman aktif kitabın ünitesidir. */
  function useVocabBook(book) {
    const b = VOCAB_BOOKS[book] ? book : "vocab";
    if (b !== vocabBook) {
      state.vocabUnitBooks[vocabBook] = state.vocabUnit;
      vocabBook = b;
      state.vocabUnit = state.vocabUnitBooks[b] || 1;
      vocabWordIdx = 0;
      vocabSearch = "";
      vocabQuizData = null;
      vocabFillData = null;
      vocabLastFillInput = null;
    }
    state.vocabBook = b;
    VOCAB = VOCAB_BOOKS[b].data;
    VOCAB_UNITS = Array.isArray(VOCAB.units) ? VOCAB.units : [];
    state.vocabUnit = Math.max(1, Math.min(Math.max(1, VOCAB_UNITS.length), state.vocabUnit || 1));
    vocabRange = Math.floor((state.vocabUnit - 1) / 20);
  }
  {
    const startBook = state.vocabBook;
    vocabBook = startBook;
    useVocabBook(startBook);
  }
  let ydsStruck = {};

  const passage = () => BOOK[bookIndex];
  const topic = () => GRAMMAR[grammarIndex];

  function topicProgress(t) {
    const qs = t?.questions || [];
    let done = 0;
    let right = 0;
    qs.forEach((q, qi) => {
      const res = evalResult(gKey(t, qi), q);
      if (res !== null) done++;
      if (res === true) right++;
    });
    return { done, right, total: qs.length };
  }

  function groupProgress(g) {
    const list = GRAMMAR.filter((t) => t.id >= g.from && t.id <= g.to);
    let done = 0;
    let right = 0;
    let total = 0;
    list.forEach((t) => {
      const tp = topicProgress(t);
      done += tp.done;
      right += tp.right;
      total += tp.total;
    });
    return { topics: list, done, right, total };
  }

  const qKey = (p, secIdx, qi, q) => {
    const dup = p.sections[secIdx].items.filter((x) => x.id === q.id).length > 1;
    return dup ? `${p.num}/${secIdx}/${q.id}#${qi}` : `${p.num}/${secIdx}/${q.id}`;
  };
  const gKey = (t, qi) => `g/${t.id}/${qi}`;
  const pvKey = (qi) => `pv/${qi}`;

  function updateWordCount() {
    const cnt = Object.keys(state.words).length;
    const badge = $("#wordCount");
    badge.textContent = cnt;
    badge.hidden = cnt === 0;
  }

  /* ================= Tıklanabilir İngilizce Kelimeler ================= */
  function clickWordsHTML(text, fnWords = [], usedFn = null) {
    return String(text ?? "")
      .split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/)
      .map((part, idx) => {
        if (!(idx % 2)) return esc(part);
        const w = part.toLowerCase();
        let sup = "";
        if (usedFn) {
          const fnIdx = fnWords.indexOf(w);
          if (fnIdx >= 0 && !usedFn.has(fnIdx)) {
            usedFn.add(fnIdx);
            sup = `<sup>${fnIdx + 1}</sup>`;
          }
        }
        return `<span class="w ${state.words[w] ? "saved" : ""}" data-word="${esc(w)}">${esc(part)}</span>${sup}`;
      })
      .join("");
  }

  /* ================= Ortak Soru Değerlendirme & Stitch Kartı ================= */
  const openKey = (q) => String(q.answer ?? q.answerText ?? "").trim();
  const hasKey = (q) => (q.type === "open" ? openKey(q) !== "" : Number.isInteger(q.answer));

  const normalize = (s) =>
    String(s ?? "")
      .toLowerCase()
      .replace(/[’‘']/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim()
      .replace(/^(a|an|the) /, "");

  function openMatches(text, key) {
    const mine = normalize(text);
    if (!mine) return false;
    const candidates = new Set();
    const addVariant = (v) => {
      const n = normalize(v);
      if (n) candidates.add(n);
    };
    const noParen = key.replace(/\([^)]*\)/g, " ");
    const unParen = key.replace(/[()]/g, " ");
    addVariant(key);
    addVariant(noParen);
    addVariant(unParen);
    for (const part of key.split(/\s+\/\s+/)) {
      addVariant(part);
      addVariant(part.replace(/\([^)]*\)/g, " "));
      addVariant(part.replace(/[()]/g, " "));
    }
    for (const part of unParen.split(/\s+\/\s+/)) addVariant(part);
    return candidates.has(mine);
  }

  function evalResult(key, q) {
    const a = state.answers[key];
    if (!a) return null;
    if (typeof a.ok === "boolean") return a.ok;
    if (q.type !== "open" && hasKey(q)) return a.checked && Number.isInteger(a.choice) ? a.choice === q.answer : null;
    if (q.type === "open" && hasKey(q)) return a.shown && String(a.text || "").trim() ? openMatches(a.text, openKey(q)) : null;
    return null;
  }

  function statusMeta(q, a, res) {
    if (res === true) return { label: "Doğru", cls: "correct" };
    if (res === false) return { label: "Yanlış", cls: "wrong" };
    const hasInput = q.type === "open" ? String(a.text || "").trim().length > 0 : Number.isInteger(a.choice);
    if (hasInput) return { label: q.type === "open" ? "Yazıldı" : "Seçildi", cls: "written" };
    return { label: "Bekliyor", cls: "" };
  }

  function renderCardHTML(key, q, meta = {}) {
    const a = state.answers[key] || {};
    const note = state.notes[key] || "";
    const noteOpen = !!a.noteOpen || !!note;
    const out = a.out || [];
    const res = evalResult(key, q);
    const st = statusMeta(q, a, res);
    let bodyHTML = "";

    if (q.events && q.events.length) {
      const seq = a.seq || [];
      bodyHTML += `<div class="events-box" data-events>${q.events
        .map((ev) => {
          const pos = seq.indexOf(ev.key);
          return `<button type="button" class="event-row ${pos >= 0 ? "picked" : ""}" data-ev="${esc(ev.key)}">
            <span class="order-badge">${pos >= 0 ? pos + 1 : "&nbsp;"}</span>
            <span class="mono-tag">${esc(ev.key)})</span>
            <span>${esc(ev.text)}</span>
          </button>`;
        })
        .join("")}</div>`;
    }

    const markButtons = `<div class="mark-group">
      <button type="button" class="mark-pill" data-mark="1" aria-pressed="${a.ok === true}">${a.ok === true ? "✓ " : ""}Doğru bildim</button>
      <button type="button" class="mark-pill bad" data-mark="0" aria-pressed="${a.ok === false}">${a.ok === false ? "✗ " : ""}Yanlış</button>
    </div>`;
    const noteToggle = `<button type="button" class="note-toggle-btn" data-toggle-note aria-expanded="${noteOpen}">✎ Kenar notu</button>`;
    const explainHTML = q.explanation ? `<p class="q-explain">${esc(q.explanation)}</p>` : "";

    if (q.type === "mcq" || q.type === "tf") {
      const checked = !!a.checked;
      const keyed = hasKey(q);
      bodyHTML += `<div class="options-list">${q.options
        .map((opt, k) => {
          const isChosen = a.choice === k;
          const cls = [
            "opt-row",
            out.includes(k) && "out",
            isChosen && "chosen",
            checked && keyed && k === q.answer && "correct",
            checked && keyed && isChosen && k !== q.answer && "wrong",
          ]
            .filter(Boolean)
            .join(" ");
          return `<div class="${cls}" data-k="${k}">
            <label class="opt-label">
              <input type="radio" name="q-${esc(key)}" value="${k}" ${isChosen ? "checked" : ""} ${checked ? "disabled" : ""}>
              <span>${esc(opt)}</span>
            </label>
            <button type="button" class="strike-btn" data-strike ${checked ? "disabled" : ""} title="Şıkkı ele (sağ tık)">✕</button>
          </div>`;
        })
        .join("")}</div>`;

      if (checked && keyed) {
        bodyHTML += `<div class="model-answer ${res ? "" : "err"}">
          <div class="model-answer-head"><span class="model-answer-label">${res ? "✓ Doğru" : "✗ Yanlış"}</span></div>
          <p class="model-answer-body">${res ? "Seçimin doğru." : `Doğru cevap: <b>${esc(q.options[q.answer])}</b>`}</p>
          ${explainHTML}
        </div>`;
      } else if (checked) {
        bodyHTML += `<div class="model-answer">
          <div class="model-answer-head"><span class="model-answer-label">Cevap Anahtarı Yok</span>${markButtons}</div>
          <p class="model-answer-body">Bu sorunun cevap anahtarı yok; cevabını kendin işaretleyebilirsin.</p>
        </div>`;
      }

      const showReset = checked || Number.isInteger(a.choice) || out.length > 0 || (a.seq && a.seq.length > 0);
      bodyHTML += `<div class="q-actions">
        <div class="q-actions-left">
          ${!checked ? `<button type="button" class="btn-primary" data-check ${Number.isInteger(a.choice) ? "" : "disabled"}>Kontrol Et</button>` : ""}
          ${showReset ? `<button type="button" class="btn-secondary" data-reset>Sıfırla</button>` : ""}
        </div>
        ${noteToggle}
      </div>`;
    } else {
      const keyed = hasKey(q);
      const hasTyped = String(a.text || "").trim().length > 0;
      const showReset = !!(a.shown || hasTyped || typeof a.ok === "boolean");
      bodyHTML += `<div class="answer-field">
        <label class="field-label" for="ans-${esc(key)}">Cevabın</label>
        <textarea id="ans-${esc(key)}" class="open-input" rows="3" data-field="text" placeholder="Cevabını buraya yaz...">${esc(a.text)}</textarea>
      </div>`;
      if (a.shown) {
        const labelText = !keyed ? "Cevap Anahtarı Yok" : res === true ? "✓ Doğru · Örnek Cevap" : "Örnek Cevap";
        bodyHTML += `<div class="model-answer ${res === false ? "err" : ""}">
          <div class="model-answer-head"><span class="model-answer-label">${labelText}</span>${markButtons}</div>
          <p class="model-answer-body">${keyed ? esc(openKey(q)) : "Bu soru için kitapta cevap anahtarı bulunamadı. Kendin değerlendirebilirsin."}</p>
          ${explainHTML}
        </div>`;
      }
      bodyHTML += `<div class="q-actions">
        <div class="q-actions-left">
          <button type="button" class="btn-primary" data-toggle-answer>${a.shown ? "Cevabı Gizle" : "Cevabı Göster"}</button>
          ${showReset ? `<button type="button" class="btn-secondary" data-reset>Sıfırla</button>` : ""}
        </div>
        ${noteToggle}
      </div>`;
    }

    return `<article class="q-card ${res === true ? "is-correct" : res === false ? "is-wrong" : ""}" data-key="${esc(key)}" data-sec="${meta.sec ?? 0}" data-qi="${meta.qi ?? 0}">
      <div class="q-card-head">
        <p class="q-stem"><span class="q-num">${esc(q.id)}.</span><span>${esc(q.q)}</span></p>
        <span class="status-pill ${st.cls}" data-status-pill>${st.label}</span>
      </div>
      ${bodyHTML}
      <div class="note-box" ${noteOpen ? "" : "hidden"}>
        <textarea class="note-input" rows="2" data-field="note" placeholder="Bu soru için kısa bir kenar notu ekle...">${esc(note)}</textarea>
      </div>
    </article>`;
  }

  function findQuestion(key) {
    if (state.mode === "grammar") {
      const t = topic();
      const idx = Number(key.split("/")[2]);
      return t?.questions?.[idx] || null;
    }
    if (state.mode === "home" || isVocabMode() || state.mode === "yds") return null;
    if (state.mode === "phrasal") {
      const idx = Number(key.split("/")[1]);
      return PV_DATA.questions[idx] || null;
    }
    const p = passage();
    if (!p) return null;
    const card = document.querySelector(`.q-card[data-key="${CSS.escape(key)}"]`);
    if (card) return p.sections[+card.dataset.sec]?.items[+card.dataset.qi] || null;
    return null;
  }

  function activeQuestionsList() {
    if (state.mode === "grammar") {
      const t = topic();
      return (t?.questions || []).map((q, qi) => ({ key: gKey(t, qi), q }));
    }
    if (state.mode === "home" || isVocabMode() || state.mode === "yds") return [];
    if (state.mode === "phrasal") {
      return (PV_DATA.questions || []).map((q, qi) => ({ key: pvKey(qi), q }));
    }
    const p = passage();
    const list = [];
    if (p) {
      p.sections.forEach((sec, si) => {
        sec.items.forEach((q, qi) => list.push({ key: qKey(p, si, qi, q), q }));
      });
    }
    return list;
  }

  function renderPosition() {
    if (state.mode === "home" || (state.mode === "grammar" && state.grammarView === "hub") || isVocabMode() || state.mode === "yds") {
      $("#progressSummary").hidden = true;
      return;
    }
    const items = activeQuestionsList();
    const total = items.length;
    let done = 0;
    let right = 0;
    items.forEach(({ key, q }) => {
      const res = evalResult(key, q);
      if (res !== null) done++;
      if (res === true) right++;
    });

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    if (state.mode === "reading") {
      $("#positionText").textContent = `${bookIndex + 1} / ${BOOK.length}${total ? ` · ${done}/${total} soru · ${right} doğru` : ""}`;
    } else if (state.mode === "grammar") {
      $("#positionText").textContent = `Konu ${grammarIndex + 1} / ${GRAMMAR.length}${total ? ` · ${done}/${total} soru · ${right} doğru` : ""}`;
    } else {
      $("#positionText").textContent = `Phrasal Verbs · ${TOTAL_PV} fiil · ${done}/${total} soru · ${right} doğru`;
    }

    $("#progressText").textContent = `${done}/${total} tamamlandı · ${right} doğru`;
    const bar = $("#questionProgressBar");
    const fill = $("#questionProgressFill");
    if (bar) bar.setAttribute("aria-valuenow", String(pct));
    if (fill) fill.style.width = `${pct}%`;
    $("#progressSummary").hidden = !total;
  }

  /* ================= 6+1 Modun Render İşlevleri ================= */
  function setLayoutClasses({ hub = false, home = false, vocab = false, yds = false, grammarLesson = false, lang = "en" } = {}) {
    const main = $("#readerMain");
    const fullWidth = hub || home || vocab || yds;
    main.classList.toggle("is-hub", fullWidth);
    main.classList.toggle("is-home", home);
    main.classList.toggle("is-vocab", vocab);
    main.classList.toggle("is-yds", yds);
    main.classList.toggle("is-grammar-lesson", grammarLesson);
    $("#questionsPane").hidden = fullWidth;
    $(".pager").hidden = fullWidth;
    $(".passage-header").hidden = fullWidth;
    $("#passageBody").setAttribute("lang", lang);
  }

  function closeNavRail() {
    const rail = $("#navRail");
    const shade = $("#railShade");
    const btn = $("#railToggleBtn");
    if (rail) rail.classList.remove("is-open");
    if (shade) shade.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function openNavRail() {
    const rail = $("#navRail");
    const shade = $("#railShade");
    const btn = $("#railToggleBtn");
    if (rail) rail.classList.add("is-open");
    if (shade) shade.hidden = false;
    if (btn) btn.setAttribute("aria-expanded", "true");
  }

  function renderHomeMode() {
    setLayoutClasses({ home: true, lang: "tr" });
    $("#folioBadge").hidden = true;
    $("#bookmarkBtn").hidden = true;
    $("#jumpQuestions").hidden = true;
    $("#footnotes").hidden = true;
    $("#footnotes").innerHTML = "";

    const baseUnits = Array.isArray(VOCAB_BOOKS.vocab.data.units) ? VOCAB_BOOKS.vocab.data.units : [];
    const totalBaseWords = baseUnits.reduce((n, u) => n + (u.words?.length || 0), 0);
    const totalVocabAll = totalBaseWords;

    const learnedKeys = Object.keys(state.vocabLearned).filter((k) => !!state.vocabLearned[k] && Number(k) < 20000);
    const learnedCount = learnedKeys.length;
    const learnedBaseCount = learnedCount;

    let readingDonePassages = 0;
    let readingSolvedQs = 0;
    BOOK.forEach((p) => {
      let hasDone = false;
      (p.sections || []).forEach((sec, si) => {
        (sec.items || []).forEach((q, qi) => {
          const res = evalResult(qKey(p, si, qi, q), q);
          if (res !== null) {
            readingSolvedQs++;
            hasDone = true;
          }
        });
      });
      if (hasDone) readingDonePassages++;
    });

    let grammarDoneTopics = 0;
    let grammarSolvedQs = 0;
    GRAMMAR.forEach((t) => {
      const tp = topicProgress(t);
      grammarSolvedQs += tp.done;
      if (tp.done > 0) grammarDoneTopics++;
    });

    let phrasalSolvedQs = 0;
    (PV_DATA.questions || []).forEach((q, qi) => {
      if (evalResult(pvKey(qi), q) !== null) phrasalSolvedQs++;
    });

    let ydsTotalQs = 0;
    let ydsAnswered = 0;
    let ydsCorrect = 0;
    YDS_EXAMS.forEach((ex) => {
      const qs = Array.isArray(ex.questions) ? ex.questions : [];
      ydsTotalQs += qs.length;
      const exAns = getYdsExamAnswers(ex.id);
      qs.forEach((q, i) => {
        if (Number.isInteger(exAns[i])) {
          ydsAnswered++;
          if (exAns[i] === q.correct) ydsCorrect++;
        }
      });
    });
    const ydsAccuracy = ydsAnswered > 0 ? `${Math.round((ydsCorrect / ydsAnswered) * 100)}%` : "—";
    const totalSolvedQs = readingSolvedQs + grammarSolvedQs + phrasalSolvedQs + ydsAnswered;

    const recentItems = [];
    const savedEntries = Object.entries(state.words || {}).reverse();
    for (const [k, v] of savedEntries) {
      if (recentItems.length >= 3) break;
      recentItems.push({
        en: v.word || k,
        tr: v.meaning || "Kayıtlı kelime",
        tag: "Kayıtlı",
        action: "words",
      });
    }
    if (recentItems.length < 3) {
      const sampleUnit = baseUnits.find((u) => u.words?.length);
      if (sampleUnit) {
        const prefixTag = `Ünite ${sampleUnit.id}`;
        for (let i = 0; i < sampleUnit.words.length && recentItems.length < 3; i++) {
          const w = sampleUnit.words[i];
          if (state.vocabLearned[w.id]) continue;
          if (recentItems.some((x) => x.en.toLowerCase() === w.en.toLowerCase())) continue;
          recentItems.push({
            en: w.en,
            tr: w.tr,
            tag: prefixTag,
            action: "jump",
            book: "vocab",
            unitId: sampleUnit.id,
            wordIdx: i,
          });
        }
      }
    }

    const progRow = (label, cur, total) => {
      const pct = total > 0 ? Math.min(100, Math.round((cur / total) * 100)) : 0;
      return `<div class="home-prog-item">
        <div class="home-prog-head">
          <span class="home-prog-label">${esc(label)}</span>
          <span class="home-prog-meta">${cur} / ${total}</span>
        </div>
        <div class="home-prog-track"><div class="home-prog-fill" style="width:${pct}%"></div></div>
      </div>`;
    };

    const recentHTML = recentItems.length
      ? recentItems
          .map((item) => {
            const attrs =
              item.action === "words"
                ? `data-home-word="words"`
                : `data-home-word="jump" data-home-book="${esc(item.book)}" data-home-unit="${item.unitId}" data-home-widx="${item.wordIdx}"`;
            return `<button type="button" class="home-word-row" ${attrs}>
              <span class="home-word-copy">
                <span class="home-word-en" lang="en">${esc(item.en)}</span>
                <span class="home-word-tr">${esc(item.tr)}</span>
              </span>
              <span class="home-word-tag">${esc(item.tag)}</span>
            </button>`;
          })
          .join("")
      : `<p class="muted">Henüz kaydedilmiş kelime yok.</p>`;

    $("#passageBody").innerHTML = `<div class="home-wrap">
      <section class="home-head">
        <h1 class="home-title">Hoş geldin!</h1>
        <p class="home-sub">Okuma, dilbilgisi, kelime ve YDS deneme ilerlemeni tek panelden takip et.</p>
      </section>

      <section class="home-kpi-grid" aria-label="Özet metrikler">
        <article class="home-kpi-card">
          <span class="home-kpi-icon is-primary" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v18H4.5A2.5 2.5 0 0 0 2 23"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v18h7.5a2.5 2.5 0 0 1 2.5 2"/><path d="M2 5.5V23"/><path d="M22 5.5V23"/></svg>
          </span>
          <div class="home-kpi-body">
            <span class="home-kpi-label">Toplam Kelime</span>
            <span class="home-kpi-val">${totalVocabAll}</span>
          </div>
        </article>
        <article class="home-kpi-card">
          <span class="home-kpi-icon is-good" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
          </span>
          <div class="home-kpi-body">
            <span class="home-kpi-label">Öğrenilen</span>
            <span class="home-kpi-val">${learnedCount}</span>
          </div>
        </article>
        <article class="home-kpi-card">
          <span class="home-kpi-icon is-tertiary" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
          </span>
          <div class="home-kpi-body">
            <span class="home-kpi-label">Çözülen Soru</span>
            <span class="home-kpi-val">${totalSolvedQs}</span>
          </div>
        </article>
        <article class="home-kpi-card">
          <span class="home-kpi-icon is-neutral" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>
          </span>
          <div class="home-kpi-body">
            <span class="home-kpi-label">YDS Başarı</span>
            <span class="home-kpi-val">${ydsAccuracy}</span>
          </div>
        </article>
      </section>

      <section class="home-mid-grid">
        <article class="home-card">
          <h2 class="home-card-title">Öğrenme İlerlemesi</h2>
          <div class="home-prog-list">
            ${progRow("Okuma Parçaları", readingDonePassages, BOOK.length)}
            ${progRow("Konu Anlatımı", grammarDoneTopics, GRAMMAR.length)}
            ${progRow("Temel Kelimeler", learnedBaseCount, totalBaseWords)}
            ${progRow("YDS Denemeleri", ydsAnswered, ydsTotalQs)}
          </div>
        </article>

        <article class="home-card">
          <h2 class="home-card-title">Son Kelimeler</h2>
          <div class="home-words-list">${recentHTML}</div>
        </article>
      </section>

      <section class="home-card home-actions-card">
        <h2 class="home-card-title">Hızlı İşlemler</h2>
        <div class="home-actions-grid">
          <button type="button" class="home-action-btn is-primary" data-home-mode="vocab">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/><path d="M8 15h4"/></svg>
            <span>Kelime Çalış</span>
          </button>
          <button type="button" class="home-action-btn" data-home-mode="yds">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>
            <span>YDS Denemesi Çöz</span>
          </button>
          <button type="button" class="home-action-btn" data-home-mode="reading">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v18H4.5A2.5 2.5 0 0 0 2 23"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v18h7.5a2.5 2.5 0 0 1 2.5 2"/><path d="M2 5.5V23"/><path d="M22 5.5V23"/></svg>
            <span>Okumaya Devam Et</span>
          </button>
        </div>
      </section>
    </div>`;
  }

  function renderReadingMode() {
    setLayoutClasses({ hub: false, grammarLesson: false, lang: "en" });
    const p = passage();
    if (!p) {
      $("#articleTitle").textContent = "data/book.js içinde metin bulunamadı.";
      return;
    }
    $("#folioBadge").textContent = p.bookPage ? `p. ${p.bookPage}` : `Text ${p.num}`;
    $("#folioBadge").hidden = false;
    $("#passageEyebrow").textContent = `TEXT ${p.num} · ${p.chapter}`;
    $("#articleTitle").textContent = p.title;

    const bm = $("#bookmarkBtn");
    bm.hidden = false;
    const isBm = !!state.bookmarks[p.num];
    bm.setAttribute("aria-pressed", String(isBm));
    bm.textContent = isBm ? "★" : "☆";

    const fnWords = (p.footnotes || []).map((f) => f.word.toLowerCase());
    const usedFn = new Set();
    $("#passageBody").innerHTML = p.paragraphs.map((t) => `<p>${clickWordsHTML(t, fnWords, usedFn)}</p>`).join("");

    const fnEl = $("#footnotes");
    if (p.footnotes && p.footnotes.length) {
      fnEl.hidden = false;
      fnEl.innerHTML = p.footnotes.map((f, i) => `<li><sup>${i + 1}</sup> <b>${esc(f.word)}</b>: ${esc(f.meaning)}</li>`).join("");
    } else {
      fnEl.hidden = true;
      fnEl.innerHTML = "";
    }

    const qWrap = $("#questions-section");
    qWrap.hidden = false;
    if (p.sections && p.sections.length) {
      $("#jumpQuestions").hidden = false;
      qWrap.innerHTML = p.sections
        .map(
          (sec, si) => `<div class="q-section">
          ${sec.label || sec.instruction ? `<p class="q-section-head">${sec.label ? `<span class="sec-lbl">${esc(sec.label)}.</span>` : ""}${esc(sec.instruction)}</p>` : ""}
          ${sec.items.map((q, qi) => renderCardHTML(qKey(p, si, qi, q), q, { sec: si, qi })).join("")}
        </div>`
        )
        .join("");
    } else {
      $("#jumpQuestions").hidden = true;
      qWrap.innerHTML = `<p class="muted">Bu metnin soru sayfası taranmış PDF içinde bulunamadı.</p>`;
    }

    $("#prevBtn").textContent = "← Önceki Metin";
    $("#nextBtn").textContent = "Sonraki Metin →";
    $("#prevBtn").disabled = bookIndex === 0;
    $("#nextBtn").disabled = bookIndex === BOOK.length - 1;
  }

  function previewCardInnerHTML(t) {
    if (!t) return "";
    const g = groupOfTopic(t.id);
    const tp = topicProgress(t);
    const raw = String(t.logic?.[0] || "");
    const excerpt = raw.length > 155 ? raw.slice(0, 152).replace(/\s+\S*$/, "") + "…" : raw;
    return `<div class="hub-preview-top">
      <span class="hub-preview-badge">KONU ${t.id} · ${esc(g.tag)}</span>
      <span class="hub-preview-meta">${tp.done}/${tp.total} soru · ${(t.examples || []).length} örnek</span>
    </div>
    <p class="hub-preview-title">${esc(t.title)}</p>
    <p class="hub-preview-desc">${esc(excerpt)}</p>
    <div class="hub-preview-foot">
      <button type="button" class="btn-primary hub-preview-btn" data-open-topic="${t.id}">Konuyu Aç →</button>
    </div>`;
  }

  function updateHubPreview(id) {
    const t = GRAMMAR.find((x) => x.id === Number(id));
    if (!t) return;
    hubPreviewId = t.id;
    const box = $("#hubPreviewCard");
    if (box) box.innerHTML = previewCardInnerHTML(t);
  }

  function renderHubGridOnly() {
    const box = $("#hubGridBox");
    if (!box) return;
    const q = hubSearch.trim().toLowerCase();
    let html = "";
    let shownGroups = 0;

    GRAMMAR_GROUPS.forEach((g) => {
      if (hubGroupFilter !== "all" && hubGroupFilter !== g.id) return;
      const gp = groupProgress(g);
      const filtered = gp.topics.filter((t) => !q || `${t.id} ${t.title} ${g.tag} ${g.title}`.toLowerCase().includes(q));
      if (!filtered.length) return;
      shownGroups++;
      const expanded = !!q || !!hubExpandedGroups[g.id];
      const visible = expanded ? filtered : filtered.slice(0, 5);
      const pct = gp.total > 0 ? Math.round((gp.done / gp.total) * 100) : 0;

      const rowsHTML = visible
        .map((t) => {
          const tp = topicProgress(t);
          const isCur = t.id === state.grammarId;
          const isDone = tp.total > 0 && tp.done === tp.total;
          const status = isDone ? `✓ ${tp.right}/${tp.total}` : tp.done > 0 ? `${tp.done}/${tp.total}` : `${tp.total} soru`;
          return `<button type="button" class="hub-topic-row ${isCur ? "is-current" : ""} ${isDone ? "is-done" : ""}" data-open-topic="${t.id}" data-preview-topic="${t.id}">
            <span class="hub-topic-left">
              <span class="hub-topic-num">${String(t.id).padStart(2, "0")}</span>
              <span class="hub-topic-title">${esc(t.title)}</span>
            </span>
            <span class="hub-topic-meta">${status}</span>
          </button>`;
        })
        .join("");

      const toggleHTML =
        !q && filtered.length > 5
          ? `<button type="button" class="hub-more-btn" data-toggle-group="${g.id}">${
              expanded ? "Daha az göster ▴" : `Tüm ${filtered.length} konuyu göster ▾`
            }</button>`
          : "";

      html += `<article class="hub-card" data-group-card="${g.id}">
        <div class="hub-banner hub-banner-${g.code}">
          <div class="hub-banner-badges">
            <span class="hub-code-pill">${esc(g.code)}</span>
            <span class="hub-tag-pill">${esc(g.tag)}</span>
          </div>
          <span class="hub-progress-pill">${gp.done}/${gp.total} soru</span>
          <div class="hub-banner-bar"><span style="width:${pct}%"></span></div>
        </div>
        <div class="hub-card-body">
          <div class="hub-meta-row">
            <div class="hub-meta-pills">
              <span>${gp.topics.length} Konu</span>
              <span>${gp.total} Soru</span>
            </div>
            <span class="hub-range-label">#${g.from}–#${g.to}</span>
          </div>
          <div class="hub-card-head">
            <h2>${esc(g.code)} — ${esc(g.title)}</h2>
            <p>${esc(g.desc)}</p>
          </div>
          <div class="hub-topic-list">
            <span class="hub-list-label">Konu Başlıkları</span>
            ${rowsHTML}
            ${toggleHTML}
          </div>
          <div class="hub-card-cta">
            <button type="button" class="hub-cta-btn" data-open-group="${g.id}">
              <span>${esc(g.code)} · Konu Anlatımını Aç</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>`;
    });

    box.innerHTML = shownGroups
      ? `<div class="hub-grid">${html}</div>`
      : `<div class="hub-empty">Aramana uygun konu başlığı bulunamadı.</div>`;
  }

  function renderGrammarHub() {
    setLayoutClasses({ hub: true, grammarLesson: false, lang: "tr" });
    $("#folioBadge").textContent = `${GRAMMAR.length} Konu · ${GRAMMAR_GROUPS.length} Grup`;
    $("#folioBadge").hidden = false;
    $("#bookmarkBtn").hidden = true;
    $("#jumpQuestions").hidden = true;
    $("#footnotes").hidden = true;
    $("#footnotes").innerHTML = "";

    let totalDone = 0;
    let totalRight = 0;
    let totalQ = 0;
    GRAMMAR.forEach((t) => {
      const tp = topicProgress(t);
      totalDone += tp.done;
      totalRight += tp.right;
      totalQ += tp.total;
    });

    const previewTopic = GRAMMAR.find((t) => t.id === hubPreviewId) || GRAMMAR[grammarIndex] || GRAMMAR[0];
    const filterHTML =
      `<button type="button" class="hub-filter-btn" data-hub-filter="all" aria-pressed="${hubGroupFilter === "all"}">Tümü</button>` +
      GRAMMAR_GROUPS.map(
        (g) =>
          `<button type="button" class="hub-filter-btn" data-hub-filter="${g.id}" aria-pressed="${hubGroupFilter === g.id}" title="${esc(g.title)}">${esc(g.code)}</button>`
      ).join("");

    $("#passageBody").innerHTML = `<div class="hub-wrap">
      <div class="hub-bar">
        <div class="hub-bar-left">
          <span class="hub-bar-mono">KONU ANLATIMI · 1–${GRAMMAR.length}</span>
          <input type="search" class="search-input hub-search" id="hubSearch" placeholder="Konu adı veya numara ara..." value="${esc(hubSearch)}" aria-label="Konu ara">
        </div>
        <div class="hub-filters" role="group" aria-label="Konu grubu filtresi">${filterHTML}</div>
      </div>

      <section class="hub-intro">
        <div class="hub-hero">
          <span class="hub-eyebrow">Dilbilgisi ve Konu Anlatımları</span>
          <h1 class="hub-title">Konunu Seç, Mantığıyla Öğren</h1>
          <p class="hub-desc">
            ${GRAMMAR.length} sıralı konu anlatımı, tıklanıp çevrilen bilişsel kartlar, temel mantık tabloları ve ${totalQ} etkileşimli pekiştirme sorusu. Bir konu grubundan doğrudan derse geçebilirsin.
          </p>
          <div class="hub-stats-row">
            <span class="hub-stat-pill">${GRAMMAR.length} Konu</span>
            <span class="hub-stat-pill">${totalDone}/${totalQ} Soru Çözüldü</span>
            <span class="hub-stat-pill">${totalRight} Doğru</span>
          </div>
        </div>
        <aside class="hub-preview" id="hubPreviewCard" aria-label="Seçili konu önizlemesi">${previewCardInnerHTML(previewTopic)}</aside>
      </section>

      <div id="hubGridBox"></div>
    </div>`;

    renderHubGridOnly();
  }

  function buildFlipCards(t) {
    const cards = [];
    const headers = t.table?.headers || [];
    const rows = t.table?.rows || [];
    rows.slice(0, 4).forEach((row) => {
      const rest = row
        .slice(1)
        .map((cell, i) => {
          const val = String(cell ?? "").trim();
          if (!val) return "";
          const hdr = headers[i + 1];
          return hdr ? `<strong>${esc(hdr)}:</strong> ${esc(val)}` : esc(val);
        })
        .filter(Boolean)
        .join("<br>");
      cards.push({
        label: headers[0] || "Kavram",
        front: String(row[0] ?? ""),
        backHTML: rest || esc(String(row[0] ?? "")),
      });
    });
    if (cards.length < 4 && Array.isArray(t.mistakes)) {
      t.mistakes.forEach((m) => {
        if (cards.length >= 4) return;
        cards.push({
          label: "Sık Yapılan Hata",
          front: `Neden yanlış? ${m.wrong}`,
          backHTML: `<strong>✓ ${esc(m.right)}</strong><br>${esc(m.why)}`,
        });
      });
    }
    return cards;
  }

  function renderGrammarMode() {
    if (state.grammarView === "hub") {
      renderGrammarHub();
      return;
    }

    setLayoutClasses({ hub: false, grammarLesson: true, lang: "tr" });
    const t = topic();
    if (!t) {
      $("#articleTitle").textContent = "data/grammar.js içinde konu bulunamadı.";
      return;
    }
    const grp = groupOfTopic(t.id);
    $("#folioBadge").textContent = `Konu ${t.id}/${GRAMMAR.length}`;
    $("#folioBadge").hidden = false;
    $("#passageEyebrow").innerHTML = `<span class="eyebrow-row">
      <button type="button" class="back-hub-pill" data-back-hub>← Konu Haritası</button>
      <span class="eyebrow-pill">KONU ANLATIMI · ${t.id} / ${GRAMMAR.length}</span>
      <span class="eyebrow-tag">${esc(grp.code)} · ${esc(grp.tag)}</span>
    </span>`;
    $("#articleTitle").textContent = t.title;

    const bm = $("#bookmarkBtn");
    bm.hidden = false;
    const isBm = !!state.grammarBookmarks[t.id];
    bm.setAttribute("aria-pressed", String(isBm));
    bm.textContent = isBm ? "★" : "☆";

    $("#footnotes").hidden = true;
    $("#footnotes").innerHTML = "";

    const ytURL = `https://www.youtube.com/watch?v=${encodeURIComponent(t.videoId)}`;
    let html = `<a class="video-banner" href="${ytURL}" target="_blank" rel="noopener">
      <span class="video-banner-left"><span class="video-ico" aria-hidden="true">▶</span><span>Kaynak Video: ${esc(t.videoTitle)}</span></span>
      <span class="video-arrow" aria-hidden="true">↗</span>
    </a>`;

    if (t.ready) {
      const hasTips = Array.isArray(t.mergedTips) && t.mergedTips.length > 0;
      const flipCards = buildFlipCards(t);

      html += `<nav class="lesson-nav" aria-label="Konu bölümleri">
        <a href="#sec-neden" class="lesson-nav-pill">1. Bu Yapı Neden Var?</a>
        ${flipCards.length ? `<a href="#sec-kartlar" class="lesson-nav-pill">2. Bilişsel Kartlar</a>` : ""}
        ${t.table ? `<a href="#sec-tablo" class="lesson-nav-pill">3. Temel Mantık Tablosu</a>` : ""}
        ${t.examples?.length ? `<a href="#sec-ornekler" class="lesson-nav-pill">4. Bağlamlı Örnekler</a>` : ""}
        ${t.mistakes?.length ? `<a href="#sec-hatalar" class="lesson-nav-pill">5. Sık Yapılan Hatalar</a>` : ""}
        ${hasTips ? `<a href="#sec-ipuclari" class="lesson-nav-pill">6. Hızlı İpuçları</a>` : ""}
      </nav>`;

      const conceptLabels = [
        { name: "Temel Mantık", badge: "Çekirdek Fikir" },
        { name: "Kritik Ayrım & Kural", badge: "Nasıl Çalışır?" },
        { name: "Ekstra Not", badge: "Derinleşme" },
      ];
      const conceptCards = (t.logic || [])
        .map((para, i) => {
          const meta = conceptLabels[i] || { name: `Not ${i + 1}`, badge: "Detay" };
          const pull = t.examples?.[i];
          return `<article class="concept-card ${i === 2 ? "is-wide" : ""}">
            <div class="concept-head">
              <span class="concept-title">${esc(meta.name)}</span>
              <span class="concept-badge ${i === 1 ? "is-tint" : ""}">${esc(meta.badge)}</span>
            </div>
            <p class="concept-body">${esc(para)}</p>
            ${pull ? `<div class="concept-quote" lang="en">${clickWordsHTML(pull.en)}</div>` : ""}
          </article>`;
        })
        .join("");

      const tipSummary =
        t.examples?.[0]?.why ||
        (t.table?.rows?.[0] ? t.table.rows[0].filter(Boolean).join(" · ") : "");

      html += `<section class="canvas-sec" id="sec-neden">
        <div class="sec-heading"><span class="sec-num">01</span><h2>Bu Yapı Neden Var?</h2></div>
        <div class="concept-grid">${conceptCards}</div>
        ${
          tipSummary
            ? `<div class="callout-tip">
                <span class="callout-ico" aria-hidden="true">💡</span>
                <div><span class="callout-label">Pratik İpucu</span><p>${esc(tipSummary)}</p></div>
              </div>`
            : ""
        }
      </section>`;

      if (flipCards.length) {
        html += `<section class="canvas-sec" id="sec-kartlar">
          <div class="sec-heading-row">
            <div class="sec-heading"><span class="sec-num">02</span><h2>Bilişsel Kartlar (Tıkla & Çevir)</h2></div>
            <span class="sec-count">${flipCards.length} Kart</span>
          </div>
          <div class="flip-grid">${flipCards
            .map(
              (c) => `<button type="button" class="flip-card" data-flip-card aria-pressed="false">
                <div class="flip-head">
                  <span class="flip-side">ÖN YÜZ</span>
                  <span class="flip-hint">${esc(c.label)} ⇄</span>
                </div>
                <div class="flip-front">${esc(c.front)}</div>
                <div class="flip-back" hidden>${c.backHTML}</div>
              </button>`
            )
            .join("")}</div>
        </section>`;
      }

      if (t.table) {
        html += `<section class="canvas-sec" id="sec-tablo">
          <div class="sec-heading"><span class="sec-num">03</span><h2>Temel Mantık Tablosu</h2></div>
          <div class="table-wrap"><table class="lesson-table">
            <thead><tr>${t.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>${t.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
        </section>`;
      }

      if (t.examples && t.examples.length) {
        html += `<section class="canvas-sec" id="sec-ornekler">
          <div class="sec-heading"><span class="sec-num">04</span><h2>Bağlamlı Örnekler</h2></div>
          <div class="example-grid">${t.examples
            .map(
              (ex) => `<article class="example-card">
                <div class="example-en" lang="en">${clickWordsHTML(ex.en)}</div>
                <div class="example-tr">${esc(ex.tr)}</div>
                <div class="example-why"><span aria-hidden="true">💡</span><span>${esc(ex.why)}</span></div>
              </article>`
            )
            .join("")}</div>
        </section>`;
      }

      if (t.mistakes && t.mistakes.length) {
        html += `<section class="canvas-sec" id="sec-hatalar">
          <div class="sec-heading"><span class="sec-num">05</span><h2>Sık Yapılan Hatalar</h2></div>
          <div class="callout-rule">
            <span class="callout-ico" aria-hidden="true">📌</span>
            <div><span class="callout-label">Altın Kural</span><p>${esc(t.mistakes[0].why)}</p></div>
          </div>
          <div class="mistake-list">${t.mistakes
            .map(
              (m) => `<article class="mistake-card">
                <div class="mistake-compare">
                  <div class="mistake-bad"><span>✗</span><span>${esc(m.wrong)}</span></div>
                  <div class="mistake-good"><span>✓</span><span>${esc(m.right)}</span></div>
                </div>
                <div class="mistake-why">${esc(m.why)}</div>
              </article>`
            )
            .join("")}</div>
        </section>`;
      }

      if (hasTips) {
        html += `<section class="canvas-sec" id="sec-ipuclari">
          <div class="sec-heading"><span class="sec-num">06</span><h2>İliştirilen Hızlı İpuçları</h2></div>
          <div class="tips-grid">${t.mergedTips.map((tip) => `<div class="tip-chip">⏱ ${esc(tip)}</div>`).join("")}</div>
        </section>`;
      }
    } else {
      html += `<div class="pending-box">
        <strong>Bu konunun ayrıntılı mantık anlatımı sıraya alındı.</strong>
        <span>İstersen şimdilik yukarıdaki kaynak videodan çalışabilirsin.</span>
      </div>`;
    }

    $("#passageBody").innerHTML = html;

    const qWrap = $("#questions-section");
    qWrap.hidden = false;
    if (t.questions && t.questions.length) {
      $("#jumpQuestions").hidden = false;
      qWrap.innerHTML = `<div class="q-section">
        <p class="q-section-head"><span class="sec-lbl">Pekiştirme.</span>Konuyu mantığıyla kavramak için soruları çöz.</p>
        ${t.questions.map((q, qi) => renderCardHTML(gKey(t, qi), q, { sec: 0, qi })).join("")}
      </div>`;
    } else {
      $("#jumpQuestions").hidden = true;
      qWrap.innerHTML = `<p class="muted">Bu konunun pekiştirme soruları sonraki partide eklenecek.</p>`;
    }

    $("#prevBtn").textContent = "← Önceki Konu";
    $("#nextBtn").textContent = "Sonraki Konu →";
    $("#prevBtn").disabled = grammarIndex === 0;
    $("#nextBtn").disabled = grammarIndex === GRAMMAR.length - 1;
  }

  function renderPVListOnly() {
    const box = $("#pvListBox");
    if (!box) return;
    const q = pvFilter.trim().toLowerCase();
    let html = "";
    let count = 0;

    PV_DATA.groups.forEach((g) => {
      if (pvGroup !== "all" && String(g.groupId) !== String(pvGroup)) return;
      const items = g.items.filter(
        (it) => !q || `${it.pv} ${it.tr} ${it.particle} ${it.logic} ${it.ex}`.toLowerCase().includes(q)
      );
      if (!items.length) return;
      count += items.length;
      html += `<div class="pv-group" id="pv-g-${g.groupId}">
        <div class="pv-group-head">
          <h3>${esc(g.label)}</h3>
          <a class="source-link" href="https://www.youtube.com/watch?v=${encodeURIComponent(g.videoId)}" target="_blank" rel="noopener">▶ Video ↗</a>
        </div>
        ${items
          .map((it) => {
            const wKey = it.pv.toLowerCase();
            const isSaved = !!state.words[wKey];
            return `<div class="pv-row">
              <div class="pv-row-top">
                <div class="pv-title-line">
                  <span class="pv-term" lang="en">${esc(it.pv)}</span>
                  <span class="pv-tag">${esc(it.particle)}</span>
                  <span class="pv-tr">${esc(it.tr)}</span>
                </div>
                <button type="button" class="pv-save-btn ${isSaved ? "saved" : ""}" data-save-pv="${esc(it.pv)}" data-pv-meaning="${esc(it.tr)}">${isSaved ? "✓ Listede" : "+ Kelime"}</button>
              </div>
              <div class="pv-logic">💡 ${esc(it.logic)}</div>
              <div class="pv-ex" lang="en">${clickWordsHTML(it.ex)} <span class="muted">— ${esc(it.exTr)}</span></div>
            </div>`;
          })
          .join("")}
      </div>`;
    });

    box.innerHTML = count ? html : `<p class="muted" style="margin-top:14px">Aramana uygun phrasal verb bulunamadı.</p>`;
  }

  function renderPhrasalMode() {
    setLayoutClasses({ hub: false, grammarLesson: false, lang: "tr" });
    $("#folioBadge").textContent = `${TOTAL_PV} Phrasal Verb`;
    $("#folioBadge").hidden = false;
    $("#passageEyebrow").textContent = `PHRASAL VERBS · ${PV_DATA.groups.length} GRUP · ${TOTAL_PV} FİİL`;
    $("#articleTitle").textContent = "Phrasal Verbs";
    $("#bookmarkBtn").hidden = true;
    $("#footnotes").hidden = true;
    $("#footnotes").innerHTML = "";

    const particlesHTML = PV_DATA.particles
      .map(
        (pt) => `<div class="particle-card">
          <div class="particle-name">${esc(pt.particle)}</div>
          <div class="particle-idea">${esc(pt.coreIdea)}</div>
          <div class="particle-desc">${esc(pt.metaphor)}</div>
          <div class="particle-ex">${esc(pt.examples.join(" · "))}</div>
        </div>`
      )
      .join("");

    const chipsHTML =
      `<button type="button" class="pv-chip" data-pv-group="all" aria-pressed="${pvGroup === "all"}">Tümü (${TOTAL_PV})</button>` +
      PV_DATA.groups
        .map((g) => `<button type="button" class="pv-chip" data-pv-group="${g.groupId}" aria-pressed="${String(pvGroup) === String(g.groupId)}">${esc(g.label.split("·")[0].trim())}</button>`)
        .join("");

    $("#passageBody").innerHTML = `
      <div class="lesson-section" id="pvParticlesSection">
        <h2>Parçacık Mantığı</h2>
        <p class="lesson-p">Phrasal verb'leri tek tek ezberlemek yerine sondaki küçük parçacığın (edat/zarf) kattığı yön ve mecaz mantığını görürsen çoğu anlamı kendiliğinden çıkarabilirsin:</p>
        <div class="particle-grid">${particlesHTML}</div>
      </div>
      <div class="lesson-section" id="pvListSection">
        <h2>Tüm Phrasal Verbs Listesi</h2>
        <div class="pv-toolbar">
          <input type="search" class="search-input" id="pvSearch" placeholder="Phrasal verb, Türkçe anlam veya ipucu ara..." value="${esc(pvFilter)}">
          <div class="pv-chips">${chipsHTML}</div>
        </div>
        <div id="pvListBox"></div>
      </div>`;

    renderPVListOnly();

    const qWrap = $("#questions-section");
    qWrap.hidden = false;
    $("#jumpQuestions").hidden = false;
    qWrap.innerHTML = `<div class="q-section">
      <p class="q-section-head"><span class="sec-lbl">Alıştırma.</span>Sık kullanılan phrasal verb'leri bağlam içinde dene.</p>
      ${PV_DATA.questions.map((q, qi) => renderCardHTML(pvKey(qi), q, { sec: 0, qi })).join("")}
    </div>`;

    $("#prevBtn").textContent = "← Önceki";
    $("#nextBtn").textContent = "Sonraki →";
    $("#prevBtn").disabled = true;
    $("#nextBtn").disabled = true;
  }

  /* ================= Kelimeler · 100 Ünite (Stitch VocabularyUnits) ================= */
  const getVocabUnit = (id) => VOCAB_UNITS.find((u) => u.id === Number(id)) || VOCAB_UNITS[0] || null;
  const unitLearnedCount = (u) => (u?.words || []).filter((w) => !!state.vocabLearned[w.id]).length;
  const totalVocabLearned = () => Object.values(state.vocabLearned).filter(Boolean).length;

  function shuffleArr(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function makeClueMask(word) {
    const clean = String(word || "").trim();
    const parts = clean.split(/(\s+|-|\(|\))/).map((tok) => {
      if (!tok || /^(\s+|-|\(|\))$/.test(tok)) return tok;
      if (tok.length <= 2) return tok[0] + (tok.length === 2 ? " _" : "");
      return tok[0] + " " + Array(tok.length - 2).fill("_").join(" ") + " " + tok[tok.length - 1];
    });
    const letterCount = (clean.match(/[A-Za-z]/g) || []).length;
    return `${parts.join("")} · ${letterCount} harf`;
  }

  function buildVocabQuiz(u) {
    if (!u || !u.words.length) return { unitId: 0, questions: [], answered: {} };
    const selected = shuffleArr(u.words).slice(0, Math.min(5, u.words.length));
    const questions = selected.map((item) => {
      const distractors = shuffleArr(u.words.filter((x) => x.id !== item.id)).slice(0, 2);
      const opts = shuffleArr([item, ...distractors]);
      return { item, opts };
    });
    return { unitId: u.id, questions, answered: {} };
  }

  function buildVocabFill(u) {
    if (!u || !u.words.length) return { unitId: 0, items: [], bank: [], status: {}, values: {} };
    const items = shuffleArr(u.words).slice(0, Math.min(5, u.words.length));
    const bank = shuffleArr(items);
    return { unitId: u.id, items, bank, status: {}, values: {} };
  }

  function vocabSidebarUnitsHTML() {
    const start = vocabRange * 20 + 1;
    const end = Math.min(VOCAB_UNITS.length, start + 19);
    let html = "";
    for (let id = start; id <= end; id++) {
      const u = getVocabUnit(id);
      if (!u) continue;
      const done = unitLearnedCount(u);
      const isCur = id === state.vocabUnit;
      const isComplete = done === u.words.length && u.words.length > 0;
      const isEmpty = u.words.length === 0;
      html += `<button type="button" class="vocab-unit-btn ${isComplete ? "is-complete" : ""} ${isEmpty ? "is-empty" : ""}" data-vocab-unit="${id}" ${isCur ? 'aria-current="true"' : ""}>
        <span>Ünite ${String(id).padStart(2, "0")}</span>
        <span class="vocab-unit-meta">${isEmpty ? "boş" : `${isComplete ? "✓ " : ""}${done}/${u.words.length}`}</span>
      </button>`;
    }
    return html;
  }

  function vocabOverallHTML() {
    const learned = totalVocabLearned();
    const total = vocabTotalWords() || 1;
    const pct = total > 0 ? Math.round((learned / total) * 100) : 0;
    return `<div class="vocab-overall-row">
        <span>Genel İlerleme</span>
        <span class="vocab-overall-count">${learned} / ${total}</span>
      </div>
      <div class="vocab-track"><div class="vocab-fill" style="width:${pct}%"></div></div>`;
  }

  function vocabStageHTML(u) {
    const words = u?.words || [];
    if (!words.length) {
      return `<article class="vocab-stage"><h2 class="vocab-word-main">Bu ünite boş</h2><p class="vocab-word-tr">Bu ünitede henüz kelime bulunmuyor.</p></article>`;
    }
    vocabWordIdx = Math.max(0, Math.min(words.length - 1, vocabWordIdx));
    const item = words[vocabWordIdx];
    const isLearned = !!state.vocabLearned[item.id];
    const savedKey = item.en.toLowerCase();
    const isSaved = !!state.words[savedKey];
    const hideNow = vocabHideMeanings && !vocabRevealOnce;
    const dotsHTML = words
      .map((w, i) => {
        const cls = i === vocabWordIdx ? "is-active" : state.vocabLearned[w.id] ? "is-learned" : "";
        return `<button type="button" class="vocab-dot ${cls}" data-vocab-dot="${i}" aria-label="${i + 1}. kelime: ${esc(w.en)}"></button>`;
      })
      .join("");

    return `<article class="vocab-stage ${isLearned ? "is-learned" : ""}" id="vocabStageCard">
      <div class="vocab-stage-top">
        <div class="vocab-stage-meta">
          <span class="vocab-num-mono">${String(vocabWordIdx + 1).padStart(2, "0")} / ${words.length}</span>
          ${item.no === null ? "" : `<span class="vocab-pill-tag">#${item.no ?? item.id}</span>`}
          <span class="vocab-pill-tag">${esc(u.section)}</span>
        </div>
        <div class="vocab-stage-actions">
          <button type="button" class="vocab-action-btn ${isSaved ? "is-active" : ""}" data-vocab-save-word="${esc(item.en)}" data-vocab-meaning="${esc(item.tr)}">${isSaved ? "✓ Kelimelerimde" : "+ Kelimelerime Ekle"}</button>
          <button type="button" class="vocab-action-btn ${isLearned ? "is-active" : ""}" data-vocab-learn="${item.id}">${isLearned ? "✓ Öğrenildi" : "○ Öğrendim"}</button>
        </div>
      </div>

      <div class="vocab-stage-center">
        <h2 class="vocab-word-main" lang="en">${esc(item.en)}</h2>
        ${item.pron ? `<span class="vocab-word-phon">/${esc(item.pron)}/</span>` : ""}
        ${item.syn ? `<span class="vocab-word-syn">Eş anlam: ${esc(item.syn)}</span>` : ""}
        ${
          hideNow
            ? `<button type="button" class="vocab-word-tr is-masked" data-vocab-peek>•••••• (Görmek için tıkla)</button>`
            : `<p class="vocab-word-tr">${esc(item.tr)}</p>`
        }
        ${vocabDetailsHTML(item, hideNow)}
      </div>

      <div class="vocab-stage-controls">
        <div class="vocab-slider-row">
          <button type="button" class="btn-secondary" data-vocab-prev-word ${vocabWordIdx === 0 ? "disabled" : ""}>← Önceki</button>
          <input type="range" class="vocab-range-input" id="vocabRangeSlider" min="0" max="${words.length - 1}" step="1" value="${vocabWordIdx}" aria-label="Kelime kaydırıcı">
          <button type="button" class="btn-primary" data-vocab-next-word ${vocabWordIdx === words.length - 1 ? "disabled" : ""}>Sonraki →</button>
        </div>
        <div class="vocab-dots" aria-label="Kelime adımları">${dotsHTML}</div>
      </div>
    </article>`;
  }

  /* Kitaptaki zengin alanlar (örnek cümle, zıt anlam, diğer halleri); yoksa hiçbir şey çizilmez. */
  function vocabDetailsHTML(item, hideNow) {
    const rows = [];
    if (item.pos) rows.push(["Tür", item.pos]);
    if (item.ant) rows.push(["Zıt anlam", item.ant]);
    if (item.forms) rows.push(["Diğer halleri", item.forms]);
    let html = rows.map(([k, v]) => `<span class="vocab-detail-row"><b>${esc(k)}:</b> ${esc(v)}</span>`).join("");
    if (item.ex) {
      html += `<p class="vocab-example" lang="en">${esc(item.ex)}</p>`;
      if (item.exTr && !hideNow) html += `<p class="vocab-example-tr">${esc(item.exTr)}</p>`;
    }
    return html ? `<div class="vocab-details">${html}</div>` : "";
  }

  function vocabGridCardHTML(u) {
    const words = u?.words || [];
    const chips = words
      .map((w, i) => {
        const isAct = i === vocabWordIdx;
        const isL = !!state.vocabLearned[w.id];
        return `<button type="button" class="vocab-word-chip ${isAct ? "is-active" : ""} ${isL ? "is-learned" : ""}" data-vocab-jump-word="${i}">
          <div class="vocab-chip-top">
            <span class="vocab-chip-en" lang="en">${esc(w.en)}</span>
            <span class="vocab-chip-idx">${isL ? "✓ " : ""}${String(i + 1).padStart(2, "0")}</span>
          </div>
          <span class="vocab-chip-tr">${esc(vocabHideMeanings ? "••••••" : w.tr)}</span>
        </button>`;
      })
      .join("");
    return `<div class="vocab-unit-grid-card">
      <div class="vocab-unit-grid-head">
        <span class="vocab-unit-grid-title">Bu Ünitedeki ${words.length} Kelime</span>
        <span class="vocab-num-mono">${esc(u.range)}</span>
      </div>
      <div class="vocab-word-grid">${chips}</div>
    </div>
    <div class="vocab-unit-nav">
      <button type="button" class="btn-secondary" data-vocab-prev-unit ${u.id <= 1 ? "disabled" : ""}>← Önceki Ünite</button>
      <span class="vocab-num-mono">Ünite ${String(u.id).padStart(2, "0")} / ${VOCAB_UNITS.length}</span>
      <button type="button" class="btn-primary" data-vocab-next-unit ${u.id >= VOCAB_UNITS.length ? "disabled" : ""}>Sonraki Ünite →</button>
    </div>`;
  }

  function vocabQuizPanelHTML() {
    const data = vocabQuizData;
    if (!data || !data.questions.length) return "";
    const rightCount = Object.values(data.answered).filter((x) => x.ok).length;
    const total = data.questions.length;
    const cardsHTML = data.questions
      .map((qObj, qi) => {
        const ans = data.answered[qi];
        const optsHTML = qObj.opts
          .map((opt) => {
            let cls = "";
            if (ans) {
              if (opt.id === qObj.item.id) cls = "is-correct";
              else if (ans.pickedId === opt.id && !ans.ok) cls = "is-wrong";
            }
            return `<button type="button" class="vocab-quiz-opt ${cls}" data-vocab-quiz-opt="${qi}:${opt.id}">${esc(opt.tr)}</button>`;
          })
          .join("");
        const fbHTML = ans
          ? `<p class="vocab-fb ${ans.ok ? "ok" : "err"}">${
              ans.ok
                ? `Doğru! ${esc(qObj.item.en)} = ${esc(qObj.item.tr)}`
                : `Yanlış. Doğru anlam: ${esc(qObj.item.en)} = ${esc(qObj.item.tr)}`
            }</p>`
          : "";
        return `<article class="vocab-quiz-card">
          <p class="vocab-quiz-stem">${qi + 1}. "${esc(qObj.item.en)}"${qObj.item.pron ? ` <span class="vocab-word-phon">(/${esc(qObj.item.pron)}/)</span>` : ""} kelimesinin Türkçe anlamı hangisidir?</p>
          <div class="vocab-quiz-opts">${optsHTML}</div>
          ${fbHTML}
        </article>`;
      })
      .join("");

    return `<div class="vocab-panel-head">
      <div class="vocab-panel-head-row">
        <div>
          <span class="vocab-panel-title">Karışık Kelime Quizi</span>
          <span class="vocab-panel-desc">Bu ünitenin kelimelerinden rastgele seçilen ${total} çoktan seçmeli soru.</span>
        </div>
        <div class="vocab-panel-actions">
          <span class="vocab-score-pill">${rightCount} / ${total} doğru</span>
          <button type="button" class="btn-primary" data-vocab-reshuffle>Yeniden Karıştır</button>
        </div>
      </div>
    </div>
    <div class="vocab-quiz-list">${cardsHTML}</div>`;
  }

  function vocabFillPanelHTML() {
    const data = vocabFillData;
    if (!data || !data.items.length) return "";
    const rightCount = Object.values(data.status).filter(Boolean).length;
    const total = data.items.length;
    const bankHTML = data.bank
      .map((item) => `<button type="button" class="vocab-bank-chip" data-vocab-bank="${esc(item.en)}">${esc(item.en)}</button>`)
      .join("");
    const cardsHTML = data.items
      .map((item, idx) => {
        const checked = idx in data.status;
        const ok = !!data.status[idx];
        const val = data.values[idx] || "";
        return `<article class="vocab-fill-card">
          <p class="vocab-fill-stem">${idx + 1}. ${esc(item.tr)}</p>
          <p class="vocab-fill-clue">${esc(makeClueMask(item.en))}</p>
          ${item.pron || item.syn ? `<p class="vocab-fill-hint">${item.pron ? `Okunuş: /${esc(item.pron)}/` : ""}${item.pron && item.syn ? " · " : ""}${item.syn ? `Eş anlam: ${esc(item.syn)}` : ""}</p>` : ""}
          <div class="vocab-fill-row">
            <input type="text" class="vocab-fill-input" data-vocab-fill-input="${idx}" value="${esc(val)}" placeholder="İngilizce kelimeyi yaz..." autocomplete="off" spellcheck="false">
            <button type="button" class="btn-primary" data-vocab-fill-check="${idx}">Kontrol Et</button>
          </div>
          ${
            checked
              ? `<p class="vocab-fb ${ok ? "ok" : "err"}">${
                  ok
                    ? `Harika! Doğru kelime: ${esc(item.en)}`
                    : `Tekrar dene. Doğru cevap: ${esc(item.en)}`
                }</p>`
              : ""
          }
        </article>`;
      })
      .join("");

    return `<div class="vocab-panel-head">
      <div class="vocab-panel-head-row">
        <div>
          <span class="vocab-panel-title">Kelime Doldurma Alıştırması</span>
          <span class="vocab-panel-desc">Türkçe anlamı ve harf ipucuna göre İngilizce kelimeyi yaz veya kelime bankasından seç.</span>
        </div>
        <div class="vocab-panel-actions">
          <span class="vocab-score-pill">${rightCount} / ${total} doğru</span>
          <button type="button" class="btn-primary" data-vocab-fill-reshuffle>Yeni Sorular</button>
        </div>
      </div>
      <div class="vocab-bank-row">
        <span class="vocab-bank-label">Kelime Bankası:</span>
        ${bankHTML}
      </div>
    </div>
    <div class="vocab-fill-list">${cardsHTML}</div>`;
  }

  function renderVocabSearchResults() {
    const box = $("#vocabSearchResults");
    if (!box) return;
    const q = vocabSearch.trim().toLowerCase();
    if (q.length < 2) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    const matches = [];
    for (const u of VOCAB_UNITS) {
      for (let wi = 0; wi < u.words.length; wi++) {
        const w = u.words[wi];
        const hay = `${w.en} ${w.tr} ${w.pron || ""} ${w.syn || ""}`.toLowerCase();
        if (hay.includes(q)) {
          matches.push({ unitId: u.id, wordIdx: wi, w });
          if (matches.length >= 12) break;
        }
      }
      if (matches.length >= 12) break;
    }
    box.hidden = false;
    if (!matches.length) {
      box.innerHTML = `<div class="vocab-search-empty">Eşleşen kelime bulunamadı.</div>`;
      return;
    }
    box.innerHTML = matches
      .map(
        (m) => `<button type="button" class="vocab-search-item" data-vocab-search-jump="${m.unitId}:${m.wordIdx}">
          <span class="vocab-search-item-main">
            <span class="vocab-search-item-en" lang="en">${esc(m.w.en)}</span>
            <span class="vocab-search-item-tr">${esc(m.w.tr)}</span>
          </span>
          <span class="vocab-search-item-meta">Ünite ${m.unitId}</span>
        </button>`
      )
      .join("");
  }

  function updateVocabProgressUI(u) {
    if (!u) return;
    const done = unitLearnedCount(u);
    const total = u.words.length || 15;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const pt = $("#vocabProgressText");
    const pf = $("#vocabProgressFill");
    if (pt) pt.textContent = `${done} / ${total} öğrenildi`;
    if (pf) pf.style.width = `${pct}%`;
    const listBox = $("#vocabUnitList");
    if (listBox) listBox.innerHTML = vocabSidebarUnitsHTML();
    const overallBox = $("#vocabOverallBox");
    if (overallBox) overallBox.innerHTML = vocabOverallHTML();
  }

  function renderVocabCardStage() {
    const u = getVocabUnit(state.vocabUnit);
    if (!u) return;
    const cardsBox = $("#vocabCardsPanel");
    if (cardsBox) cardsBox.innerHTML = vocabStageHTML(u) + vocabGridCardHTML(u);
    updateVocabProgressUI(u);
  }

  function renderVocabQuizPanel() {
    const box = $("#vocabQuizPanel");
    if (box) box.innerHTML = vocabQuizPanelHTML();
  }

  function renderVocabFillPanel() {
    const box = $("#vocabFillPanel");
    if (box) box.innerHTML = vocabFillPanelHTML();
  }

  function selectVocabUnit(unitId, wordIdx = 0) {
    const maxU = Math.max(1, VOCAB_UNITS.length);
    const clamped = Math.max(1, Math.min(maxU, Number(unitId) || 1));
    state.vocabUnit = clamped;
    const u = getVocabUnit(clamped);
    vocabWordIdx = Math.max(0, Math.min(Math.max(0, (u?.words.length || 1) - 1), Number(wordIdx) || 0));
    vocabRange = Math.floor((clamped - 1) / 20);
    vocabRevealOnce = false;
    vocabQuizData = buildVocabQuiz(u);
    vocabFillData = buildVocabFill(u);
    vocabLastFillInput = null;
    save();
    renderVocabMode();
    resetScrolls();
  }

  function renderVocabMode() {
    setLayoutClasses({ hub: false, vocab: true, grammarLesson: false, lang: "tr" });
    const u = getVocabUnit(state.vocabUnit);
    if (!u) {
      $("#passageBody").innerHTML = `<p class="muted">data/vocab.js içinde kelime listesi bulunamadı.</p>`;
      return;
    }
    if (!vocabQuizData || vocabQuizData.unitId !== u.id) vocabQuizData = buildVocabQuiz(u);
    if (!vocabFillData || vocabFillData.unitId !== u.id) vocabFillData = buildVocabFill(u);

    $("#folioBadge").textContent = `${VOCAB_UNITS.length} Ünite · ${vocabTotalWords()} Kelime`;
    $("#folioBadge").hidden = false;
    $("#bookmarkBtn").hidden = true;
    $("#jumpQuestions").hidden = true;
    $("#footnotes").hidden = true;
    $("#footnotes").innerHTML = "";

    const done = unitLearnedCount(u);
    const pct = u.words.length > 0 ? Math.round((done / u.words.length) * 100) : 0;
    const rangeButtons = Array.from({ length: Math.ceil(VOCAB_UNITS.length / 20) }, (_, r) => r)
      .map((r) => {
        const s = r * 20 + 1;
        const e = Math.min(VOCAB_UNITS.length, s + 19);
        return `<button type="button" class="vocab-range-btn" data-vocab-range="${r}" aria-pressed="${vocabRange === r}">${s}–${e}</button>`;
      })
      .join("");
    const mobileOptions = VOCAB_UNITS.map(
      (unit) => `<option value="${unit.id}" ${unit.id === u.id ? "selected" : ""}>Ünite ${String(unit.id).padStart(2, "0")} (${esc(unit.range)})</option>`
    ).join("");

    $("#passageBody").innerHTML = `<div class="vocab-wrap">
      <div class="vocab-subbar">
        <div class="vocab-subbar-left">
          <span class="vocab-sub-mono">${VOCAB_UNITS.length} ÜNİTE · ${vocabTotalWords()} KELİME</span>
          <span class="vocab-sub-sep" aria-hidden="true"></span>
          <span class="vocab-sub-label">${esc(VOCAB_BOOKS[vocabBook].group)}</span>
          <div class="vocab-search-wrap">
            <input type="search" class="vocab-search" id="vocabSearch" placeholder="${esc(VOCAB_BOOKS[vocabBook].search)}" value="${esc(vocabSearch)}" aria-label="Kelime ara">
            <div class="vocab-search-results" id="vocabSearchResults" hidden></div>
          </div>
        </div>
        <div class="vocab-tabs" role="tablist" aria-label="Çalışma modu">
          <button type="button" class="vocab-tab" data-vocab-tab="cards" aria-pressed="${state.vocabTab === "cards"}">Kelime Kartları</button>
          <button type="button" class="vocab-tab" data-vocab-tab="quiz" aria-pressed="${state.vocabTab === "quiz"}">Karışık Quiz</button>
          <button type="button" class="vocab-tab" data-vocab-tab="fill" aria-pressed="${state.vocabTab === "fill"}">Kelime Doldurma</button>
        </div>
      </div>

      <div class="vocab-shell">
        <aside class="vocab-sidebar" aria-label="${VOCAB_UNITS.length} ünite listesi">
          <div class="vocab-side-block">
            <span class="vocab-side-label">Ünite Aralığı</span>
            <div class="vocab-range-grid">${rangeButtons}</div>
          </div>
          <div class="vocab-side-block">
            <span class="vocab-side-label">${esc(VOCAB_BOOKS[vocabBook].unitsLabel)}</span>
            <div class="vocab-unit-list" id="vocabUnitList">${vocabSidebarUnitsHTML()}</div>
          </div>
          <div class="vocab-overall-box" id="vocabOverallBox">${vocabOverallHTML()}</div>
        </aside>

        <div class="vocab-workspace">
          <div class="vocab-workspace-inner">
            <div class="vocab-mobile-bar">
              <label for="vocabMobileSelect">Ünite Seç:</label>
              <select id="vocabMobileSelect" class="vocab-mobile-select">${mobileOptions}</select>
            </div>

            <section class="vocab-hero">
              <div class="vocab-hero-top">
                <div class="vocab-hero-headings">
                  <span class="vocab-eyebrow">ÜNİTE ${String(u.id).padStart(2, "0")} / ${VOCAB_UNITS.length} · KELİME ${esc(u.range)}</span>
                  <h1 class="vocab-title">${esc(u.title)}</h1>
                </div>
                <button type="button" class="vocab-toggle-btn" data-vocab-toggle-meanings>${vocabHideMeanings ? "Anlamları Göster" : "Anlamları Gizle"}</button>
              </div>
              <div class="vocab-progress-block">
                <div class="vocab-progress-row">
                  <span>Ünite İlerlemesi (${u.words.length} kelime)</span>
                  <span class="vocab-progress-meta" id="vocabProgressText">${done} / ${u.words.length} öğrenildi</span>
                </div>
                <div class="vocab-track"><div class="vocab-fill" id="vocabProgressFill" style="width:${pct}%"></div></div>
              </div>
            </section>

            <section id="vocabCardsPanel" class="vocab-panel" ${state.vocabTab === "cards" ? "" : "hidden"}>${vocabStageHTML(u) + vocabGridCardHTML(u)}</section>
            <section id="vocabQuizPanel" class="vocab-panel" ${state.vocabTab === "quiz" ? "" : "hidden"}>${vocabQuizPanelHTML()}</section>
            <section id="vocabFillPanel" class="vocab-panel" ${state.vocabTab === "fill" ? "" : "hidden"}>${vocabFillPanelHTML()}</section>
          </div>
        </div>
      </div>
    </div>`;

    if (vocabSearch.trim().length >= 2) renderVocabSearchResults();
  }

  /* ================= YDS Denemeleri (Stitch YdsPracticeExam) ================= */
  const YDS_LETTERS = ["A", "B", "C", "D", "E"];
  const getYdsExam = (id) => YDS_EXAMS.find((e) => e.id === Number(id)) || YDS_EXAMS[0] || null;
  const getYdsExamAnswers = (examId) => {
    const k = String(examId);
    if (!isObj(state.ydsAnswers[k])) state.ydsAnswers[k] = {};
    return state.ydsAnswers[k];
  };

  function selectYdsExam(examId, qIdx = 0) {
    const ex = getYdsExam(examId);
    if (!ex) return;
    state.ydsExamId = ex.id;
    state.ydsQIdx = Math.max(0, Math.min(ex.questions.length - 1, Number(qIdx) || 0));
    save();
    renderYdsMode();
    resetScrolls();
  }

  function renderYdsMode() {
    setLayoutClasses({ hub: false, vocab: false, yds: true, grammarLesson: false, lang: "tr" });
    const exam = getYdsExam(state.ydsExamId);
    if (!exam || !exam.questions.length) {
      $("#passageBody").innerHTML = `<p class="muted">data/yds.js içinde deneme bulunamadı.</p>`;
      return;
    }

    state.ydsExamId = exam.id;
    const total = exam.questions.length;
    const qIdx = Math.max(0, Math.min(total - 1, state.ydsQIdx || 0));
    state.ydsQIdx = qIdx;

    const q = exam.questions[qIdx];
    const ans = getYdsExamAnswers(exam.id);
    const chosen = ans[qIdx];
    const isAnswered = Number.isInteger(chosen);
    const isCorrect = isAnswered && chosen === q.correct;

    let correctCount = 0;
    let answeredTotal = 0;
    exam.questions.forEach((item, idx) => {
      if (Number.isInteger(ans[idx])) {
        answeredTotal++;
        if (ans[idx] === item.correct) correctCount++;
      }
    });

    $("#folioBadge").textContent = `${YDS_EXAMS.length} Deneme · ${exam.code}`;
    $("#folioBadge").hidden = false;
    $("#bookmarkBtn").hidden = true;
    $("#jumpQuestions").hidden = true;
    $("#footnotes").hidden = true;
    $("#footnotes").innerHTML = "";

    const progressPct = Math.round(((qIdx + 1) / total) * 100);
    const struckKey = `${exam.id}:${qIdx}`;
    const struckList = Array.isArray(ydsStruck[struckKey]) ? ydsStruck[struckKey] : [];

    const sections = Array.isArray(exam.sections) ? exam.sections : [];
    const activeSecIdx = sections.reduce((best, s, si) => (qIdx >= s.startIdx ? si : best), 0);
    const secBarHTML = sections.length
      ? `<div class="yds-sec-bar" role="group" aria-label="Sınav bölümleri">${sections
          .map(
            (s, si) => `<button type="button" class="yds-sec-pill" data-yds-jump-q="${s.startIdx}" aria-pressed="${si === activeSecIdx}">
              <span>${esc(s.label)}</span>
              <span class="yds-sec-range">${esc(s.range)}</span>
            </button>`
          )
          .join("")}</div>`
      : "";

    const passageText = q.passageId && exam.passages ? exam.passages[q.passageId] || "" : "";
    let passageHTML = "";
    if (passageText) {
      let bodyHTML = clickWordsHTML(passageText);
      if (q.num >= 17 && q.num <= 26) {
        const blankRe = new RegExp(`\\(${q.num}\\)\\s*-{2,}`);
        bodyHTML = bodyHTML.replace(blankRe, `<mark class="yds-blank-hit">(${q.num})----</mark>`);
      }
      const pLabel = q.num >= 17 && q.num <= 26 ? `CLOZE TEST PARÇASI · ${q.num >= 22 ? "22–26" : "17–21"}` : `OKUMA PARÇASI · ${q.passageId.replace("p", "").replace("_", "–")}`;
      passageHTML = `<div class="yds-passage-box" lang="en">
        <span class="yds-passage-head">${esc(pLabel)}</span>
        <p class="yds-passage-body">${bodyHTML}</p>
      </div>`;
    }

    const isDialogue = q.num >= 63 && q.num <= 67;
    const stemHTML = q.stem
      ? `${q.num}. ${clickWordsHTML(q.stem)}`
      : `Parçadaki (${q.num}) numaralı boşluğa gelecek en uygun seçeneği belirleyin.`;

    const sidebarExamsHTML = YDS_EXAMS.map((ex) => {
      const exAns = getYdsExamAnswers(ex.id);
      const answeredCount = ex.questions.filter((_, i) => Number.isInteger(exAns[i])).length;
      const isCur = ex.id === exam.id;
      return `<button type="button" class="yds-exam-btn" data-yds-exam="${ex.id}" ${isCur ? 'aria-current="true"' : ""}>
        <span>${esc(ex.code)}</span>
        <span class="yds-exam-meta">${answeredCount}/${ex.questions.length}</span>
      </button>`;
    }).join("");

    const paletteHTML = exam.questions
      .map((item, idx) => {
        const c = ans[idx];
        const done = Number.isInteger(c);
        const ok = done && c === item.correct;
        let cls = "";
        if (idx === qIdx) cls = "is-active";
        else if (ok) cls = "is-correct";
        else if (done) cls = "is-wrong";
        return `<button type="button" class="yds-pal-btn ${cls}" data-yds-pal="${idx}" aria-label="${idx + 1}. soruya git">${idx + 1}</button>`;
      })
      .join("");

    const dotsHTML = exam.questions
      .map((item, idx) => {
        const c = ans[idx];
        const done = Number.isInteger(c);
        const ok = done && c === item.correct;
        let cls = "";
        if (idx === qIdx) cls = "is-active";
        else if (ok) cls = "is-correct";
        else if (done) cls = "is-wrong";
        return `<button type="button" class="yds-step-dot ${cls}" data-yds-dot="${idx}" aria-label="${idx + 1}. soru"></button>`;
      })
      .join("");

    const mobileOptions = YDS_EXAMS.map(
      (ex) => `<option value="${ex.id}" ${ex.id === exam.id ? "selected" : ""}>${esc(ex.code)} (${ex.questions.length} soru)</option>`
    ).join("");

    const optionsHTML = q.options
      .map((optText, idx) => {
        const clsList = ["yds-opt-btn"];
        if (!isAnswered) {
          if (struckList.includes(idx)) clsList.push("is-struck");
        } else if (idx === q.correct) {
          clsList.push("is-correct");
        } else if (idx === chosen) {
          clsList.push("is-wrong");
        } else {
          clsList.push("is-muted");
        }
        return `<button type="button" class="${clsList.join(" ")}" data-yds-opt="${idx}" role="radio" aria-checked="${chosen === idx}">
          <span class="yds-opt-letter">${YDS_LETTERS[idx]}</span>
          <span class="yds-opt-text" lang="en">${esc(optText)}</span>
        </button>`;
      })
      .join("");

    let statusLabel = "Yanıt bekleniyor";
    let statusCls = "";
    let feedbackHTML = "";
    if (isAnswered && isCorrect) {
      statusLabel = "Doğru yanıt";
      statusCls = "is-ok";
      feedbackHTML = `<div class="yds-feedback ok"><strong>✓</strong><span>Doğru! (${YDS_LETTERS[q.correct]}) ${esc(q.options[q.correct])}</span></div>`;
    } else if (isAnswered) {
      statusLabel = "Yanlış yanıt";
      statusCls = "is-err";
      feedbackHTML = `<div class="yds-feedback err"><strong>✕</strong><span>Yanlış. Doğru seçenek (${YDS_LETTERS[q.correct]}) ${esc(q.options[q.correct])}</span></div>`;
    }

    $("#passageBody").innerHTML = `<div class="yds-wrap">
      <div class="yds-subbar">
        <div class="yds-subbar-left">
          <span class="yds-sub-mono">YDS DENEME · TEKLİ SORU</span>
          <span class="yds-sub-sep" aria-hidden="true"></span>
          <span class="yds-sub-label">${esc(exam.code)}</span>
        </div>
        <div class="yds-subbar-right">
          <button type="button" class="yds-toggle-btn" id="ydsHintToggleBtn" data-yds-toggle-hint aria-pressed="${state.ydsHint}">
            ${state.ydsHint ? "Çözüm Kartı: Açık" : "Çözüm Kartı: Kapalı"}
          </button>
          <button type="button" class="yds-reset-btn" data-yds-reset>Denemeyi Sıfırla</button>
        </div>
      </div>

      <div class="yds-shell">
        <aside class="yds-sidebar" aria-label="Bağımsız YDS denemeleri ve soru paleti">
          <div class="yds-side-block">
            <span class="yds-side-label">Bağımsız Denemeler</span>
            <div class="yds-exam-list">${sidebarExamsHTML}</div>
          </div>
          <div class="yds-side-block">
            <span class="yds-side-label">Soru Paleti</span>
            <div class="yds-palette-grid">${paletteHTML}</div>
          </div>
        </aside>

        <div class="yds-workspace">
          <div class="yds-workspace-inner">
            <div class="yds-mobile-bar">
              <label for="ydsMobileSelect">Deneme Seç:</label>
              <select id="ydsMobileSelect" class="yds-mobile-select">${mobileOptions}</select>
            </div>

            <section class="yds-hero">
              <div class="yds-hero-top">
                <div class="yds-hero-headings">
                  <span class="yds-eyebrow">${esc(exam.code.toUpperCase())} · BAĞIMSIZ SET</span>
                  <h1 class="yds-title">${esc(exam.title)}</h1>
                </div>
                <span class="yds-score-badge">${correctCount} / ${total} doğru</span>
              </div>
              <div class="yds-progress-block">
                <div class="yds-progress-row">
                  <span>Deneme İlerlemesi</span>
                  <span class="yds-progress-meta">${qIdx + 1} / ${total} soru</span>
                </div>
                <div class="yds-track"><div class="yds-fill" style="width:${progressPct}%"></div></div>
              </div>
              ${secBarHTML}
            </section>

            <article class="yds-stage">
              <div class="yds-stage-top">
                <div class="yds-stage-meta">
                  <span class="yds-q-num">SORU ${String(qIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span>
                  <span class="yds-topic-pill">${esc(q.topic)}</span>
                </div>
                <span class="yds-status-pill ${statusCls}">${statusLabel}</span>
              </div>

              ${passageHTML}

              <p class="yds-stem ${isDialogue ? "is-dialogue" : ""}" lang="${q.stem ? "en" : "tr"}">${stemHTML}</p>

              <div class="yds-options" role="radiogroup" aria-label="Soru seçenekleri">${optionsHTML}</div>
              ${!isAnswered ? `<p class="yds-opt-hint">İpucu: Şıkkı elemek için sağ tıkla; İngilizce kökteki kelimelere tıklayarak çeviri açabilirsin.</p>` : ""}

              ${feedbackHTML}

              <aside class="yds-strategy-card" id="ydsStrategyCard" aria-label="Sorunun çözüm stratejisi" ${state.ydsHint ? "" : "hidden"}>
                <div class="yds-strategy-head">
                  <div class="yds-strategy-title-row">
                    <span>Nasıl Çözülür?</span>
                    ${q.mechanism ? `<span class="yds-mech-pill">${esc(q.mechanism)}</span>` : ""}
                  </div>
                  <button type="button" class="yds-close-hint-btn" data-yds-close-hint aria-label="Çözüm kartını kapat">Kapat ✕</button>
                </div>
                <p class="yds-strategy-text">${esc(q.strategy)}</p>
              </aside>

              <div class="yds-stage-footer">
                <button type="button" class="btn-secondary" data-yds-prev-q ${qIdx === 0 ? "disabled" : ""}>← Önceki Soru</button>
                ${
                  total <= 20
                    ? `<div class="yds-step-dots" aria-label="Soru adımları">${dotsHTML}</div>`
                    : `<span class="yds-footer-pos">Soru ${qIdx + 1} / ${total} · ${answeredTotal} yanıt</span>`
                }
                <button type="button" class="btn-primary" data-yds-next-q ${qIdx === total - 1 ? "disabled" : ""}>Sonraki Soru →</button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>`;
  }

  function render() {
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode));
    });
    if (state.mode === "home") renderHomeMode();
    else if (state.mode === "grammar") renderGrammarMode();
    else if (state.mode === "phrasal") renderPhrasalMode();
    else if (isVocabMode()) renderVocabMode();
    else if (state.mode === "yds") renderYdsMode();
    else renderReadingMode();
    renderPosition();
    updateWordCount();
    closePopover();
  }

  function resetScrolls() {
    scrollTo({ top: 0, behavior: "instant" });
    const rp = $("#readingPane");
    const qp = $("#questionsPane");
    if (rp) rp.scrollTop = 0;
    if (qp) qp.scrollTop = 0;
  }

  function openGrammarHub() {
    state.mode = "grammar";
    state.grammarView = "hub";
    hubPreviewId = GRAMMAR[grammarIndex]?.id ?? 1;
    save();
    render();
    resetScrolls();
  }

  function setMode(mode) {
    if (!["home", "reading", "grammar", "phrasal", "vocab", "yds"].includes(mode)) return;
    closeNavRail();
    if (mode === "grammar") {
      if (state.mode === "grammar" && state.grammarView === "hub") return;
      openGrammarHub();
      return;
    }
    if (state.mode === mode) return;
    state.mode = mode;
    if (isVocabMode(mode)) useVocabBook(mode);
    save();
    render();
    resetScrolls();
  }

  function goToBook(i) {
    if (i < 0 || i >= BOOK.length) return;
    bookIndex = i;
    state.num = passage().num;
    save();
    render();
    resetScrolls();
  }

  function goToGrammar(i) {
    if (i < 0 || i >= GRAMMAR.length) return;
    grammarIndex = i;
    state.mode = "grammar";
    state.grammarView = "lesson";
    state.grammarId = topic().id;
    hubPreviewId = topic().id;
    save();
    render();
    resetScrolls();
  }

  function redrawCard(card) {
    const key = card.dataset.key;
    const q = findQuestion(key);
    if (!q) return;
    card.outerHTML = renderCardHTML(key, q, { sec: +card.dataset.sec, qi: +card.dataset.qi });
    renderPosition();
  }

  /* ================= Çeviri & Kelime Balonu ================= */
  const transCache = new Map();
  let activeTransCtrl = null;
  let popToken = 0;
  let justSelected = false;

  async function translateEnToTr(rawText, signal) {
    const q = String(rawText || "").replace(/\s+/g, " ").trim();
    if (!q) throw new Error("empty");
    const cacheKey = q.toLowerCase();
    if (transCache.has(cacheKey)) return transCache.get(cacheKey);

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=tr&dt=t&dt=bd&q=${encodeURIComponent(q)}`;
      const res = await fetch(url, { signal });
      if (res.ok) {
        const data = await res.json();
        const main = (data?.[0] || []).map((seg) => seg?.[0] || "").join("").trim();
        const altRaw = (data?.[1] || []).flatMap((g) => g?.[1] || []);
        const seen = new Set([main.toLowerCase()]);
        const alts = [];
        for (const item of altRaw) {
          const v = String(item || "").trim();
          if (v && !seen.has(v.toLowerCase())) {
            seen.add(v.toLowerCase());
            alts.push(v);
            if (alts.length >= 5) break;
          }
        }
        if (main) {
          const out = { main, alts };
          transCache.set(cacheKey, out);
          return out;
        }
      }
    } catch (err) {
      if (err?.name === "AbortError") throw err;
    }

    const fbUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=en|tr`;
    const fbRes = await fetch(fbUrl, { signal });
    if (!fbRes.ok) throw new Error("network");
    const fbData = await fbRes.json();
    const fbMain = String(fbData?.responseData?.translatedText || "").trim();
    if (!fbMain || /MYMEMORY WARNING/i.test(fbMain)) throw new Error("empty");
    const out = { main: fbMain, alts: [] };
    transCache.set(cacheKey, out);
    return out;
  }

  const pop = $("#popover");
  function closePopover() {
    if (activeTransCtrl) {
      activeTransCtrl.abort();
      activeTransCtrl = null;
    }
    pop.hidden = true;
  }

  function positionPopover(rect) {
    const left = Math.max(12, Math.min(rect.left, innerWidth - pop.offsetWidth - 12));
    const belowTop = rect.bottom + 8;
    const aboveTop = rect.top - pop.offsetHeight - 8;
    const top =
      belowTop + pop.offsetHeight + 12 <= innerHeight
        ? belowTop
        : Math.max(12, Math.min(aboveTop, innerHeight - pop.offsetHeight - 12));
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  function openTranslatePopover(rawText, rect, { isWord = false } = {}) {
    const displayText = String(rawText || "").replace(/\s+/g, " ").trim();
    if (!displayText || displayText.length > 450) return;
    const key = displayText.toLowerCase();
    const myToken = ++popToken;
    if (activeTransCtrl) {
      activeTransCtrl.abort();
      activeTransCtrl = null;
    }

    const foot =
      isWord && state.mode === "reading"
        ? (passage()?.footnotes || []).find((f) => f.word.toLowerCase() === key)
        : null;
    const mine = state.words[key];

    pop.innerHTML = `<div class="pop-head">
        <div class="pop-source ${isWord ? "is-word" : ""}" lang="en">${esc(displayText)}</div>
        <button type="button" class="pop-close" data-close-pop aria-label="Kapat">✕</button>
      </div>
      ${foot ? `<div class="muted">Kitap notu: ${esc(foot.meaning)}</div>` : ""}
      <div class="pop-trans" id="popTransBox"><span class="pop-loading">Çeviriliyor…</span></div>
      <textarea rows="2" placeholder="Türkçe anlamı / not..." aria-label="Türkçe anlamı">${esc(mine?.meaning || foot?.meaning || "")}</textarea>
      <button type="button" class="${mine ? "btn-secondary" : "btn-primary"}" data-pop-save>${mine ? "Kelimelerimden Çıkar" : "Kelimelerime Ekle"}</button>`;
    pop.hidden = false;
    positionPopover(rect);

    const ta = $("textarea", pop);
    const transBox = $("#popTransBox", pop);
    const closeBtn = $("[data-close-pop]", pop);
    const saveBtn = $("[data-pop-save]", pop);

    closeBtn.onclick = closePopover;
    ta.oninput = () => {
      if (state.words[key]) {
        state.words[key].meaning = ta.value.trim();
        save();
      }
    };
    saveBtn.onclick = () => {
      if (state.words[key]) delete state.words[key];
      else state.words[key] = { meaning: ta.value.trim(), learned: false };
      save();
      if (isWord) {
        document.querySelectorAll(`.w[data-word="${CSS.escape(key)}"]`).forEach((x) => x.classList.toggle("saved", !!state.words[key]));
      }
      closePopover();
    };

    const runTranslate = async () => {
      if (activeTransCtrl) activeTransCtrl.abort();
      const ctrl = new AbortController();
      activeTransCtrl = ctrl;
      if (transBox) transBox.innerHTML = `<span class="pop-loading">Çeviriliyor…</span>`;
      try {
        const res = await translateEnToTr(displayText, ctrl.signal);
        if (myToken !== popToken || pop.hidden) return;
        activeTransCtrl = null;
        transBox.innerHTML =
          `<div class="pop-trans-main">${esc(res.main)}</div>` +
          (res.alts?.length ? `<div class="pop-trans-alts">${res.alts.map(esc).join(" · ")}</div>` : "");
        if (!ta.value.trim()) ta.value = res.main;
        positionPopover(rect);
      } catch (err) {
        if (err?.name === "AbortError" || myToken !== popToken || pop.hidden) return;
        activeTransCtrl = null;
        transBox.innerHTML = `<div class="pop-trans-err">Çeviri alınamadı. İnternet bağlantını kontrol edip tekrar deneyebilir veya anlamı aşağıya yazabilirsin.</div>
          <button type="button" class="btn-secondary pop-retry" data-pop-retry>Tekrar Dene</button>`;
        const retryBtn = $("[data-pop-retry]", transBox);
        if (retryBtn) retryBtn.onclick = runTranslate;
        positionPopover(rect);
      }
    };

    runTranslate();
  }

  function openPopover(el) {
    openTranslatePopover(el.dataset.word, el.getBoundingClientRect(), { isWord: true });
  }

  /* ================= Çekmece (İçindekiler / Kelimeler) ================= */
  let opener = null;
  let tocFilter = "";
  let tocOnlyBookmarks = false;
  let currentUser = null;
  let adminUsers = [];

  function renderTocDrawer() {
    if (state.mode === "home") {
      const items = [
        ["reading", "Okuma", `${BOOK.length} parça`],
        ["grammar", "Konu Anlatımı", `${GRAMMAR.length} konu`],
        ["phrasal", "Phrasal Verbs", `${TOTAL_PV} fiil`],
        ["vocab", "Kelimeler", "100 ünite"],
        ["yds", "YDS Denemeleri", `${YDS_EXAMS.length} sınav`],
      ];
      let html = `<h3>Bölümler</h3>`;
      items.forEach(([m, label, meta]) => {
        html += `<button type="button" class="toc-btn" data-toc-mode="${m}">
          <span>${esc(label)}</span>
          <span class="toc-meta">${esc(meta)}</span>
        </button>`;
      });
      return html + backupSectionHTML();
    }

    if (state.mode === "grammar") {
      const q = tocFilter.trim().toLowerCase();
      let html = `<input type="search" class="search-input" id="tocSearch" placeholder="Konu adı veya numara ara..." value="${esc(tocFilter)}">
        <div class="filter-row">
          <button type="button" class="btn-secondary" id="bmFilterBtn" style="padding:5px 10px;font-size:12.5px">
            ${tocOnlyBookmarks ? "★ Tüm konuları göster" : "☆ Yalnızca yer imleri"}
          </button>
        </div>
        <button type="button" class="toc-btn" data-back-hub style="margin-top:8px">
          <span><strong>⊞ Konu Haritası</strong> (${GRAMMAR_GROUPS.length} Grup · ${GRAMMAR.length} Konu)</span>
          <span class="toc-meta">Hub</span>
        </button>`;
      let count = 0;
      GRAMMAR_GROUPS.forEach((g) => {
        const gItems = GRAMMAR.map((t, i) => ({ t, i })).filter(({ t }) => {
          if (t.id < g.from || t.id > g.to) return false;
          if (tocOnlyBookmarks && !state.grammarBookmarks[t.id]) return false;
          if (q && !`${t.id} ${t.title} ${g.tag}`.toLowerCase().includes(q)) return false;
          return true;
        });
        if (!gItems.length) return;
        html += `<h3>${esc(g.code)} · ${esc(g.tag)}</h3>`;
        gItems.forEach(({ t, i }) => {
          count++;
          const mark = state.grammarBookmarks[t.id] ? "★ " : "";
          const tp = topicProgress(t);
          const isCur = state.grammarView === "lesson" && i === grammarIndex;
          const meta = tp.done === tp.total && tp.total > 0 ? `<span class="ready-badge">✓ ${tp.right}/${tp.total}</span>` : `${tp.done}/${tp.total}`;
          html += `<button type="button" class="toc-btn" data-go-grammar="${i}" ${isCur ? 'aria-current="page"' : ""}>
            <span>${mark}${t.id}. ${esc(t.title)}</span>
            <span class="toc-meta">${meta}</span>
          </button>`;
        });
      });
      if (!count) html += `<p class="muted" style="margin-top:14px">Eşleşen konu bulunamadı.</p>`;
      return html + backupSectionHTML();
    }

    if (state.mode === "yds") {
      let html = `<h3>YDS Denemeleri · ${YDS_EXAMS.length} Set</h3>`;
      YDS_EXAMS.forEach((ex) => {
        const exAns = getYdsExamAnswers(ex.id);
        const done = ex.questions.filter((_, i) => Number.isInteger(exAns[i])).length;
        const right = ex.questions.filter((q, i) => Number.isInteger(exAns[i]) && exAns[i] === q.correct).length;
        const isCur = ex.id === state.ydsExamId;
        html += `<button type="button" class="toc-btn" data-go-yds-exam="${ex.id}" ${isCur ? 'aria-current="page"' : ""}>
          <span>${esc(ex.title)}</span>
          <span class="toc-meta">${done}/${ex.questions.length}${done ? ` · ${right}D` : ""}</span>
        </button>`;
      });
      return html + backupSectionHTML();
    }

    if (isVocabMode()) {
      const q = tocFilter.trim().toLowerCase();
      let html = `<input type="search" class="search-input" id="tocSearch" placeholder="Ünite no veya kelime ara..." value="${esc(tocFilter)}">
        <h3>${VOCAB_BOOKS[vocabBook].drawer} · ${VOCAB_UNITS.length} Ünite</h3>`;
      let count = 0;
      VOCAB_UNITS.forEach((u) => {
        const matchWord = q
          ? u.words.some((w) => `${w.en} ${w.tr}`.toLowerCase().includes(q)) ||
            `${u.id} ${u.title} ${u.range}`.toLowerCase().includes(q)
          : true;
        if (!matchWord) return;
        count++;
        const done = unitLearnedCount(u);
        const isCur = u.id === state.vocabUnit;
        html += `<button type="button" class="toc-btn" data-go-vocab-unit="${u.id}" ${isCur ? 'aria-current="page"' : ""}>
          <span>Ünite ${String(u.id).padStart(2, "0")} <span class="muted">(${esc(u.range)})</span></span>
          <span class="toc-meta">${done === u.words.length ? "✓ " : ""}${done}/${u.words.length}</span>
        </button>`;
      });
      if (!count) html += `<p class="muted" style="margin-top:14px">Eşleşen ünite bulunamadı.</p>`;
      return html + backupSectionHTML();
    }

    if (state.mode === "phrasal") {
      let html = `<h3>Phrasal Verbs</h3>
        <button type="button" class="toc-btn" data-pv-jump="pvParticlesSection"><span>Parçacık Mantığı (10 kural)</span><span class="toc-meta">↑</span></button>
        <button type="button" class="toc-btn" data-pv-jump="pvListSection"><span>Tüm Liste (${TOTAL_PV} fiil)</span><span class="toc-meta">↓</span></button>
        <h3>Video Grupları</h3>`;
      PV_DATA.groups.forEach((g) => {
        html += `<button type="button" class="toc-btn" data-pv-jump-group="${g.groupId}"><span>${esc(g.label)}</span><span class="toc-meta">${g.items.length}</span></button>`;
      });
      return html + backupSectionHTML();
    }

    const q = tocFilter.trim().toLowerCase();
    let html = `<input type="search" class="search-input" id="tocSearch" placeholder="Metin adı veya numara ara..." value="${esc(tocFilter)}">
      <div class="filter-row">
        <button type="button" class="btn-secondary" id="bmFilterBtn" style="padding:5px 10px;font-size:12.5px">
          ${tocOnlyBookmarks ? "★ Tüm metinleri göster" : "☆ Yalnızca yer imleri"}
        </button>
      </div>`;

    let curChap = null;
    let count = 0;
    BOOK.forEach((p, i) => {
      if (tocOnlyBookmarks && !state.bookmarks[p.num]) return;
      if (q && !`${p.num} ${p.title}`.toLowerCase().includes(q)) return;
      count++;
      if (p.chapter !== curChap) {
        curChap = p.chapter;
        html += `<h3>${esc(curChap)}</h3>`;
      }
      const mark = state.bookmarks[p.num] ? "★ " : "";
      html += `<button type="button" class="toc-btn" data-go="${i}" ${i === bookIndex ? 'aria-current="page"' : ""}>
        <span>${mark}${p.num}. ${esc(p.title)}</span>
        <span class="toc-meta">s. ${esc(p.bookPage || "")}</span>
      </button>`;
    });
    if (!count) html += `<p class="muted" style="margin-top:14px">Eşleşen metin bulunamadı.</p>`;
    return html + backupSectionHTML();
  }

  function backupSectionHTML() {
    return `<h3>Yedek & Taşıma</h3>
      <p class="muted">Cevapların, kenar notların, yer imlerin ve kelimelerin bu tarayıcıda saklanır.</p>
      <div class="filter-row"><button type="button" class="btn-secondary" data-export>Yedeği İndir (.json)</button></div>
      <p class="muted" style="margin-top:10px">Yedekten yükle: <input type="file" accept=".json" data-import></p>`;
  }

  function renderWordsDrawer() {
    const list = Object.entries(state.words);
    if (!list.length) return `<p class="muted">Okuma metnindeki veya örneklerdeki herhangi bir kelimeye ya da Phrasal Verbs listesindeki + Kelime düğmesine tıklayıp listene ekleyebilirsin.</p>`;
    return `<div class="filter-row"><button type="button" class="btn-primary" data-study>Kartlarla Çalış (${list.length})</button></div>
      <div id="cardsBox"></div>` +
      list
        .map(
          ([w, v]) => `<div class="list-item">
          <div>
            <strong>${esc(w)}</strong> ${v.learned ? '<span class="good-txt">✓</span>' : ""}
            <div class="muted">${esc(v.meaning || "(anlam eklenmedi)")}</div>
          </div>
          <button type="button" class="btn-secondary" style="padding:4px 8px;font-size:12px" data-remove-word="${esc(w)}">Sil</button>
        </div>`
        )
        .join("");
  }

  function showCard(list, n) {
    const box = $("#cardsBox");
    if (!box) return;
    if (n >= list.length) {
      openDrawer("words");
      return;
    }
    const [w, v] = list[n];
    box.innerHTML = `<div class="flashcard">
      <span class="toc-meta">${n + 1} / ${list.length}</span>
      <strong>${esc(w)}</strong>
      <div class="muted" id="cardMeaning" hidden>${esc(v.meaning || "(anlam eklenmedi)")}</div>
      <div class="filter-row" style="justify-content:center;margin-top:12px">
        <button type="button" class="btn-secondary" id="flipCard">Anlamı Göster</button>
        <button type="button" class="btn-primary" id="knowCard">Biliyorum</button>
        <button type="button" class="btn-secondary" id="againCard">Tekrar Et</button>
      </div>
    </div>`;
    $("#flipCard").onclick = () => {
      $("#cardMeaning").hidden = false;
    };
    $("#knowCard").onclick = () => {
      v.learned = true;
      save();
      showCard(list, n + 1);
    };
    $("#againCard").onclick = () => {
      v.learned = false;
      save();
      showCard(list, n + 1);
    };
  }

  function renderAdminDrawer() {
    const statusLabel = { pending: "Bekliyor", approved: "Onaylı", revoked: "Reddedildi" };
    const rows = adminUsers
      .map((u) => {
        const isAdm = u.role === "admin";
        const badgeCls = u.status === "approved" ? "is-good" : u.status === "pending" ? "is-pending" : "is-error";
        const btnApprove =
          u.status !== "approved"
            ? `<button type="button" class="btn-primary admin-sm-btn" data-admin-action="approve" data-admin-email="${esc(u.email)}">Onayla</button>`
            : "";
        const btnRevoke =
          !isAdm && u.status !== "revoked"
            ? `<button type="button" class="btn-secondary admin-sm-btn" data-admin-action="revoke" data-admin-email="${esc(u.email)}">İptal Et</button>`
            : "";
        return `<article class="admin-user-card">
          <div class="admin-user-top">
            <div class="admin-user-info">
              <span class="admin-user-email">${esc(u.email)}</span>
              ${u.name ? `<span class="admin-user-name">${esc(u.name)}</span>` : ""}
            </div>
            <span class="admin-badge ${badgeCls}">${isAdm ? "Yönetici" : statusLabel[u.status] || esc(u.status)}</span>
          </div>
          ${btnApprove || btnRevoke ? `<div class="admin-user-actions">${btnApprove}${btnRevoke}</div>` : ""}
        </article>`;
      })
      .join("");
    return `<form id="adminAddForm" class="admin-add-form">
        <label class="login-field">
          <span>Doğrudan e-posta ekle ve onayla</span>
          <input type="email" id="adminAddEmail" placeholder="kullanici@mail.com" required>
        </label>
        <input type="text" id="adminAddName" class="search-input" placeholder="Ad (isteğe bağlı)" maxlength="80">
        <button type="submit" class="btn-primary">Ekle ve Onayla</button>
      </form>
      <h3>Kullanıcı Listesi (${adminUsers.length})</h3>
      <div class="admin-list">${rows || `<p class="muted">Henüz kayıt yok.</p>`}</div>`;
  }

  function updatePendingBadge() {
    const cnt = adminUsers.filter((u) => u.status === "pending").length;
    const badge = $("#pendingCount");
    if (!badge) return;
    badge.textContent = String(cnt);
    badge.hidden = cnt === 0;
  }

  async function loadAdminUsers() {
    try {
      const res = await fetch("/api/auth/admin", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      adminUsers = Array.isArray(data.users) ? data.users : [];
      updatePendingBadge();
      if (!$("#drawer").hidden && $("#drawerTitle").textContent === DRAWER_TITLES.admin) {
        $("#drawerBody").innerHTML = renderAdminDrawer();
      }
    } catch {}
  }

  async function initAuthUI() {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.status === 404) return;
      const data = await res.json().catch(() => ({}));
      if (!data.authenticated) {
        location.replace("/login.html");
        return;
      }
      currentUser = data.user;
      const box = $("#railAccount");
      const em = $("#railUserEmail");
      if (box && em) {
        em.textContent = currentUser.email;
        box.hidden = false;
      }
      const admBtn = $("#adminDrawerBtn");
      if (admBtn && currentUser.role === "admin") {
        admBtn.hidden = false;
        loadAdminUsers();
      }
    } catch {}
  }

  const DRAWER_TITLES = { toc: "İçindekiler", words: "Kelimelerim", admin: "Erişim Yönetimi" };

  function openDrawer(view) {
    closePopover();
    opener = document.activeElement;
    $("#drawerTitle").textContent = DRAWER_TITLES[view];
    $("#drawerBody").innerHTML = { toc: renderTocDrawer, words: renderWordsDrawer, admin: renderAdminDrawer }[view]();
    $("#drawer").hidden = $("#shade").hidden = false;
    if (view === "admin") loadAdminUsers();
    if (view === "toc") $("#tocSearch")?.focus();
    else $("#closeDrawerBtn").focus();
  }

  function closeDrawer() {
    if ($("#drawer").hidden) return;
    $("#drawer").hidden = $("#shade").hidden = true;
    opener?.focus();
  }

  /* ================= Olay Bağlama ================= */
  function bindEvents() {
    $("#modeSwitch")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-mode]");
      if (b) setMode(b.dataset.mode);
    });
    $("#railToggleBtn")?.addEventListener("click", () => {
      if ($("#navRail")?.classList.contains("is-open")) closeNavRail();
      else openNavRail();
    });
    $("#closeRailBtn")?.addEventListener("click", closeNavRail);
    $("#railShade")?.addEventListener("click", closeNavRail);
    $("#logoutBtn")?.addEventListener("click", async () => {
      try { await fetch("/api/auth/logout", { method: "POST" }); } catch {}
      location.replace("/login.html");
    });

    $("#prevBtn").onclick = () => {
      if (state.mode === "grammar") goToGrammar(grammarIndex - 1);
      else if (state.mode === "reading") goToBook(bookIndex - 1);
    };
    $("#nextBtn").onclick = () => {
      if (state.mode === "grammar") goToGrammar(grammarIndex + 1);
      else if (state.mode === "reading") goToBook(bookIndex + 1);
    };

    $("#bookmarkBtn").onclick = () => {
      if (state.mode === "grammar") {
        const id = topic().id;
        if (state.grammarBookmarks[id]) delete state.grammarBookmarks[id];
        else state.grammarBookmarks[id] = true;
      } else if (state.mode === "reading") {
        const n = passage().num;
        if (state.bookmarks[n]) delete state.bookmarks[n];
        else state.bookmarks[n] = true;
      } else {
        return;
      }
      save();
      render();
    };

    $("#themeBtn").onclick = () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("raw-theme", next);
      } catch {}
    };

    document.querySelectorAll("[data-drawer]").forEach((b) => {
      b.onclick = () => openDrawer(b.dataset.drawer);
    });
    $("#closeDrawerBtn").onclick = $("#shade").onclick = closeDrawer;

    $("#passageEyebrow").addEventListener("click", (e) => {
      if (e.target.closest("[data-back-hub]")) openGrammarHub();
    });

    $("#passageBody").addEventListener("click", (e) => {
      const hMode = e.target.closest("[data-home-mode]");
      if (hMode) {
        setMode(hMode.dataset.homeMode);
        return;
      }
      const hWord = e.target.closest("[data-home-word]");
      if (hWord) {
        if (hWord.dataset.homeWord === "words") {
          openDrawer("words");
        } else {
          const bk = hWord.dataset.homeBook || "vocab";
          const uid = Number(hWord.dataset.homeUnit) || 1;
          const widx = Number(hWord.dataset.homeWidx) || 0;
          state.mode = bk;
          state.vocabTab = "cards";
          useVocabBook(bk);
          selectVocabUnit(uid, widx);
          save();
          render();
          resetScrolls();
        }
        return;
      }
      const yExam = e.target.closest("[data-yds-exam]");
      if (yExam) {
        selectYdsExam(Number(yExam.dataset.ydsExam), 0);
        return;
      }
      const yPal = e.target.closest("[data-yds-pal], [data-yds-dot], [data-yds-jump-q]");
      if (yPal) {
        const ex = getYdsExam(state.ydsExamId);
        if (ex) {
          const nextIdx = Number(yPal.dataset.ydsPal ?? yPal.dataset.ydsDot ?? yPal.dataset.ydsJumpQ);
          state.ydsQIdx = Math.max(0, Math.min(ex.questions.length - 1, nextIdx));
          save();
          renderYdsMode();
        }
        return;
      }
      const yOpt = e.target.closest("[data-yds-opt]");
      if (yOpt) {
        const ex = getYdsExam(state.ydsExamId);
        if (ex) {
          const ans = getYdsExamAnswers(ex.id);
          ans[state.ydsQIdx] = Number(yOpt.dataset.ydsOpt);
          save();
          renderYdsMode();
        }
        return;
      }
      if (e.target.closest("[data-yds-toggle-hint]")) {
        state.ydsHint = !state.ydsHint;
        save();
        const card = $("#ydsStrategyCard");
        const btn = $("#ydsHintToggleBtn");
        if (card) card.hidden = !state.ydsHint;
        if (btn) {
          btn.setAttribute("aria-pressed", String(state.ydsHint));
          btn.textContent = state.ydsHint ? "Çözüm Kartı: Açık" : "Çözüm Kartı: Kapalı";
        }
        return;
      }
      if (e.target.closest("[data-yds-close-hint]")) {
        state.ydsHint = false;
        save();
        const card = $("#ydsStrategyCard");
        const btn = $("#ydsHintToggleBtn");
        if (card) card.hidden = true;
        if (btn) {
          btn.setAttribute("aria-pressed", "false");
          btn.textContent = "Çözüm Kartı: Kapalı";
        }
        return;
      }
      if (e.target.closest("[data-yds-reset]")) {
        const ex = getYdsExam(state.ydsExamId);
        if (ex) {
          state.ydsAnswers[String(ex.id)] = {};
          Object.keys(ydsStruck).forEach((k) => {
            if (k.startsWith(`${ex.id}:`)) delete ydsStruck[k];
          });
          state.ydsQIdx = 0;
          save();
          renderYdsMode();
        }
        return;
      }
      if (e.target.closest("[data-yds-prev-q]")) {
        if (state.ydsQIdx > 0) {
          state.ydsQIdx--;
          save();
          renderYdsMode();
        }
        return;
      }
      if (e.target.closest("[data-yds-next-q]")) {
        const ex = getYdsExam(state.ydsExamId);
        if (ex && state.ydsQIdx < ex.questions.length - 1) {
          state.ydsQIdx++;
          save();
          renderYdsMode();
        }
        return;
      }
      const vTab = e.target.closest("[data-vocab-tab]");
      if (vTab) {
        const nextTab = vTab.dataset.vocabTab;
        if (["cards", "quiz", "fill"].includes(nextTab)) {
          state.vocabTab = nextTab;
          save();
          document.querySelectorAll("[data-vocab-tab]").forEach((b) => {
            b.setAttribute("aria-pressed", String(b.dataset.vocabTab === nextTab));
          });
          const cp = $("#vocabCardsPanel");
          const qp = $("#vocabQuizPanel");
          const fp = $("#vocabFillPanel");
          if (cp) cp.hidden = nextTab !== "cards";
          if (qp) qp.hidden = nextTab !== "quiz";
          if (fp) fp.hidden = nextTab !== "fill";
        }
        return;
      }
      const vRange = e.target.closest("[data-vocab-range]");
      if (vRange) {
        vocabRange = Number(vRange.dataset.vocabRange);
        document.querySelectorAll("[data-vocab-range]").forEach((b) => {
          b.setAttribute("aria-pressed", String(Number(b.dataset.vocabRange) === vocabRange));
        });
        const listBox = $("#vocabUnitList");
        if (listBox) listBox.innerHTML = vocabSidebarUnitsHTML();
        return;
      }
      const vUnit = e.target.closest("[data-vocab-unit]");
      if (vUnit) {
        selectVocabUnit(Number(vUnit.dataset.vocabUnit), 0);
        return;
      }
      const vJump = e.target.closest("[data-vocab-search-jump]");
      if (vJump) {
        const [uId, wIdx] = vJump.dataset.vocabSearchJump.split(":").map(Number);
        vocabSearch = "";
        state.vocabTab = "cards";
        selectVocabUnit(uId, wIdx);
        return;
      }
      if (e.target.closest("[data-vocab-toggle-meanings]")) {
        vocabHideMeanings = !vocabHideMeanings;
        vocabRevealOnce = false;
        const btn = $("[data-vocab-toggle-meanings]");
        if (btn) btn.textContent = vocabHideMeanings ? "Anlamları Göster" : "Anlamları Gizle";
        renderVocabCardStage();
        return;
      }
      if (e.target.closest("[data-vocab-peek]")) {
        vocabRevealOnce = true;
        renderVocabCardStage();
        return;
      }
      const vLearn = e.target.closest("[data-vocab-learn]");
      if (vLearn) {
        const wId = vLearn.dataset.vocabLearn;
        if (state.vocabLearned[wId]) delete state.vocabLearned[wId];
        else state.vocabLearned[wId] = true;
        save();
        renderVocabCardStage();
        return;
      }
      const vSave = e.target.closest("[data-vocab-save-word]");
      if (vSave) {
        const wKey = vSave.dataset.vocabSaveWord.toLowerCase();
        if (state.words[wKey]) delete state.words[wKey];
        else state.words[wKey] = { meaning: vSave.dataset.vocabMeaning || "", learned: false };
        save();
        renderVocabCardStage();
        return;
      }
      if (e.target.closest("[data-vocab-prev-word]")) {
        if (vocabWordIdx > 0) {
          vocabWordIdx--;
          vocabRevealOnce = false;
          renderVocabCardStage();
        }
        return;
      }
      if (e.target.closest("[data-vocab-next-word]")) {
        const u = getVocabUnit(state.vocabUnit);
        if (u && vocabWordIdx < u.words.length - 1) {
          vocabWordIdx++;
          vocabRevealOnce = false;
          renderVocabCardStage();
        }
        return;
      }
      const vDot = e.target.closest("[data-vocab-dot], [data-vocab-jump-word]");
      if (vDot) {
        vocabWordIdx = Number(vDot.dataset.vocabDot ?? vDot.dataset.vocabJumpWord);
        vocabRevealOnce = false;
        renderVocabCardStage();
        return;
      }
      if (e.target.closest("[data-vocab-prev-unit]")) {
        if (state.vocabUnit > 1) selectVocabUnit(state.vocabUnit - 1, 0);
        return;
      }
      if (e.target.closest("[data-vocab-next-unit]")) {
        if (state.vocabUnit < VOCAB_UNITS.length) selectVocabUnit(state.vocabUnit + 1, 0);
        return;
      }
      const vQuizOpt = e.target.closest("[data-vocab-quiz-opt]");
      if (vQuizOpt && vocabQuizData) {
        const [qiStr, optIdStr] = vQuizOpt.dataset.vocabQuizOpt.split(":");
        const qi = Number(qiStr);
        const optId = Number(optIdStr);
        const qObj = vocabQuizData.questions[qi];
        if (qObj) {
          vocabQuizData.answered[qi] = { pickedId: optId, ok: optId === qObj.item.id };
          renderVocabQuizPanel();
        }
        return;
      }
      if (e.target.closest("[data-vocab-reshuffle]")) {
        vocabQuizData = buildVocabQuiz(getVocabUnit(state.vocabUnit));
        renderVocabQuizPanel();
        return;
      }
      const vBank = e.target.closest("[data-vocab-bank]");
      if (vBank && vocabFillData) {
        const word = vBank.dataset.vocabBank;
        let targetInp = vocabLastFillInput;
        if (!targetInp || !document.body.contains(targetInp)) {
          const unansweredIdx = vocabFillData.items.findIndex((_, i) => !vocabFillData.status[i]);
          const fallbackIdx = unansweredIdx >= 0 ? unansweredIdx : 0;
          targetInp = document.querySelector(`[data-vocab-fill-input="${fallbackIdx}"]`);
        }
        if (targetInp) {
          targetInp.value = word;
          vocabFillData.values[Number(targetInp.dataset.vocabFillInput)] = word;
          targetInp.focus();
        }
        return;
      }
      const vFillCheck = e.target.closest("[data-vocab-fill-check]");
      if (vFillCheck && vocabFillData) {
        const idx = Number(vFillCheck.dataset.vocabFillCheck);
        const inp = document.querySelector(`[data-vocab-fill-input="${idx}"]`);
        const val = (inp ? inp.value : vocabFillData.values[idx] || "").trim();
        vocabFillData.values[idx] = val;
        const target = vocabFillData.items[idx].en.trim().toLowerCase();
        vocabFillData.status[idx] = val.toLowerCase() === target;
        renderVocabFillPanel();
        return;
      }
      if (e.target.closest("[data-vocab-fill-reshuffle]")) {
        vocabFillData = buildVocabFill(getVocabUnit(state.vocabUnit));
        vocabLastFillInput = null;
        renderVocabFillPanel();
        return;
      }
      const hf = e.target.closest("[data-hub-filter]");
      if (hf) {
        hubGroupFilter = hf.dataset.hubFilter;
        document.querySelectorAll("[data-hub-filter]").forEach((b) => {
          b.setAttribute("aria-pressed", String(b.dataset.hubFilter === hubGroupFilter));
        });
        renderHubGridOnly();
        return;
      }
      const tg = e.target.closest("[data-toggle-group]");
      if (tg) {
        const gid = tg.dataset.toggleGroup;
        hubExpandedGroups[gid] = !hubExpandedGroups[gid];
        renderHubGridOnly();
        return;
      }
      const ot = e.target.closest("[data-open-topic]");
      if (ot) {
        const idx = GRAMMAR.findIndex((t) => t.id === Number(ot.dataset.openTopic));
        if (idx >= 0) goToGrammar(idx);
        return;
      }
      const og = e.target.closest("[data-open-group]");
      if (og) {
        const g = GRAMMAR_GROUPS.find((x) => x.id === og.dataset.openGroup);
        if (g) {
          const gp = groupProgress(g);
          const firstUnfinished = gp.topics.find((t) => topicProgress(t).done < topicProgress(t).total) || gp.topics[0];
          const idx = GRAMMAR.findIndex((t) => t.id === firstUnfinished?.id);
          if (idx >= 0) goToGrammar(idx);
        }
        return;
      }
      const fc = e.target.closest("[data-flip-card]");
      if (fc) {
        const front = fc.querySelector(".flip-front");
        const back = fc.querySelector(".flip-back");
        const side = fc.querySelector(".flip-side");
        const showBack = back.hidden;
        front.hidden = showBack;
        back.hidden = !showBack;
        fc.classList.toggle("is-flipped", showBack);
        fc.setAttribute("aria-pressed", String(showBack));
        if (side) side.textContent = showBack ? "ARKA YÜZ" : "ÖN YÜZ";
        return;
      }
      const pvSave = e.target.closest("[data-save-pv]");
      if (pvSave) {
        const w = pvSave.dataset.savePv.toLowerCase();
        if (state.words[w]) {
          delete state.words[w];
          pvSave.classList.remove("saved");
          pvSave.textContent = "+ Kelime";
        } else {
          state.words[w] = { meaning: pvSave.dataset.pvMeaning || "", learned: false };
          pvSave.classList.add("saved");
          pvSave.textContent = "✓ Listede";
        }
        save();
        return;
      }
      const pvChip = e.target.closest("[data-pv-group]");
      if (pvChip) {
        pvGroup = pvChip.dataset.pvGroup;
        document.querySelectorAll("[data-pv-group]").forEach((c) => {
          c.setAttribute("aria-pressed", String(c.dataset.pvGroup === pvGroup));
        });
        renderPVListOnly();
        return;
      }
      const w = e.target.closest(".w");
      if (w && !justSelected && !(window.getSelection()?.toString().trim())) openPopover(w);
    });

    $("#passageBody").addEventListener("mouseover", (e) => {
      const pt = e.target.closest("[data-preview-topic]");
      if (pt && Number(pt.dataset.previewTopic) !== hubPreviewId) updateHubPreview(pt.dataset.previewTopic);
    });

    $("#passageBody").addEventListener("focusin", (e) => {
      if (e.target.matches?.("[data-vocab-fill-input]")) {
        vocabLastFillInput = e.target;
        return;
      }
      const pt = e.target.closest("[data-preview-topic]");
      if (pt && Number(pt.dataset.previewTopic) !== hubPreviewId) updateHubPreview(pt.dataset.previewTopic);
    });

    $("#passageBody").addEventListener("input", (e) => {
      if (e.target.id === "vocabSearch") {
        vocabSearch = e.target.value;
        renderVocabSearchResults();
        return;
      }
      if (e.target.id === "vocabRangeSlider") {
        vocabWordIdx = Number(e.target.value);
        vocabRevealOnce = false;
        renderVocabCardStage();
        return;
      }
      if (e.target.matches?.("[data-vocab-fill-input]") && vocabFillData) {
        vocabFillData.values[Number(e.target.dataset.vocabFillInput)] = e.target.value;
        return;
      }
      if (e.target.id === "hubSearch") {
        hubSearch = e.target.value;
        renderHubGridOnly();
        return;
      }
      if (e.target.id === "pvSearch") {
        pvFilter = e.target.value;
        renderPVListOnly();
      }
    });

    $("#passageBody").addEventListener("change", (e) => {
      if (e.target.id === "vocabMobileSelect") {
        selectVocabUnit(Number(e.target.value), 0);
        return;
      }
      if (e.target.id === "ydsMobileSelect") {
        selectYdsExam(Number(e.target.value), 0);
      }
    });

    $("#passageBody").addEventListener("contextmenu", (e) => {
      const optBtn = e.target.closest(".yds-opt-btn");
      if (!optBtn) return;
      const ex = getYdsExam(state.ydsExamId);
      if (!ex) return;
      const ans = getYdsExamAnswers(ex.id);
      if (Number.isInteger(ans[state.ydsQIdx])) return;
      e.preventDefault();
      const idx = Number(optBtn.dataset.ydsOpt);
      const sk = `${ex.id}:${state.ydsQIdx}`;
      const cur = Array.isArray(ydsStruck[sk]) ? ydsStruck[sk] : [];
      ydsStruck[sk] = cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx];
      renderYdsMode();
    });

    $("#passageBody").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.matches?.("[data-vocab-fill-input]")) {
        e.preventDefault();
        const idx = Number(e.target.dataset.vocabFillInput);
        const btn = document.querySelector(`[data-vocab-fill-check="${idx}"]`);
        if (btn) btn.click();
      }
    });

    function handleTextSelection(e) {
      if (e.target.closest("#popover, #drawer, .vocab-stage-controls, .vocab-fill-card, .yds-options, .yds-stage-footer, .yds-subbar, input, textarea, select, button")) return;
      setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
        const range = sel.getRangeAt(0);
        const main = $("#readerMain");
        if (!main || !main.contains(range.commonAncestorContainer)) return;
        const text = sel.toString().replace(/\s+/g, " ").trim();
        if (text.length < 2 || text.length > 450 || !/[A-Za-z]/.test(text)) return;
        const rect = range.getBoundingClientRect();
        if (!rect || (rect.width === 0 && rect.height === 0)) return;
        justSelected = true;
        setTimeout(() => {
          justSelected = false;
        }, 120);
        const isWord = /^[A-Za-z]+(?:['’-][A-Za-z]+)?$/.test(text);
        openTranslatePopover(text, rect, { isWord });
      }, 0);
    }

    $("#readerMain")?.addEventListener("mouseup", handleTextSelection);
    $("#readerMain")?.addEventListener("touchend", handleTextSelection, { passive: true });
    $("#readingPane")?.addEventListener("scroll", closePopover, { passive: true });
    $("#questionsPane")?.addEventListener("scroll", closePopover, { passive: true });

    const qWrap = $("#questions-section");

    qWrap.addEventListener("click", (e) => {
      const card = e.target.closest(".q-card");
      if (!card) return;
      const key = card.dataset.key;
      const a = (state.answers[key] ||= {});

      const evBtn = e.target.closest("[data-ev]");
      if (evBtn) {
        const evKey = evBtn.dataset.ev;
        const seq = a.seq ? [...a.seq] : [];
        const pos = seq.indexOf(evKey);
        if (pos >= 0) seq.splice(pos, 1);
        else seq.push(evKey);
        a.seq = seq;

        const q = findQuestion(key);
        const joined = seq.join(",");
        if (q && joined) {
          const matchIdx = q.options.findIndex((o) => o.replace(/^[ivx]+\)\s*/i, "").replace(/[\s.]+/g, "") === joined);
          if (matchIdx >= 0) a.choice = matchIdx;
        }
        save();
        redrawCard(card);
        return;
      }

      const strikeBtn = e.target.closest("[data-strike]");
      if (strikeBtn) {
        if (a.checked) return;
        const k = +strikeBtn.closest(".opt-row").dataset.k;
        const out = a.out || [];
        a.out = out.includes(k) ? out.filter((x) => x !== k) : [...out, k];
        save();
        redrawCard(card);
        return;
      }

      const btn = e.target.closest("button");
      if (!btn) return;
      if ("toggleNote" in btn.dataset) {
        const expanded = btn.getAttribute("aria-expanded") !== "true";
        if (!state.notes[key]) {
          a.noteOpen = expanded;
          save();
        }
        btn.setAttribute("aria-expanded", String(expanded));
        const nb = card.querySelector(".note-box");
        if (nb) {
          nb.hidden = !expanded;
          if (expanded) nb.querySelector("textarea")?.focus();
        }
        return;
      } else if ("check" in btn.dataset) {
        if (Number.isInteger(a.choice)) a.checked = true;
      } else if ("toggleAnswer" in btn.dataset) {
        a.shown = !a.shown;
      } else if ("show" in btn.dataset) {
        a.shown = true;
      } else if ("mark" in btn.dataset) {
        const val = btn.dataset.mark === "1";
        a.ok = a.ok === val ? undefined : val;
        if (a.ok === undefined) delete a.ok;
      } else if ("reset" in btn.dataset) {
        delete state.answers[key];
      } else {
        return;
      }
      save();
      redrawCard(card);
    });

    qWrap.addEventListener("change", (e) => {
      if (e.target.type !== "radio") return;
      const card = e.target.closest(".q-card");
      const key = card.dataset.key;
      const k = +e.target.value;
      const a = (state.answers[key] ||= {});
      if (a.checked) return;
      a.choice = k;
      a.out = (a.out || []).filter((x) => x !== k);
      save();
      redrawCard(card);
    });

    qWrap.addEventListener("contextmenu", (e) => {
      const row = e.target.closest(".opt-row");
      if (!row) return;
      e.preventDefault();
      const card = row.closest(".q-card");
      const a = (state.answers[card.dataset.key] ||= {});
      if (a.checked) return;
      const k = +row.dataset.k;
      const out = a.out || [];
      a.out = out.includes(k) ? out.filter((x) => x !== k) : [...out, k];
      save();
      redrawCard(card);
    });

    qWrap.addEventListener("input", (e) => {
      const card = e.target.closest(".q-card");
      if (!card) return;
      const key = card.dataset.key;
      if (e.target.dataset.field === "note") {
        state.notes[key] = e.target.value;
      } else if (e.target.dataset.field === "text") {
        const a = (state.answers[key] ||= {});
        a.text = e.target.value;
        const q = findQuestion(key);
        if (q) {
          const res = evalResult(key, q);
          const st = statusMeta(q, a, res);
          const pill = card.querySelector("[data-status-pill]");
          if (pill) {
            pill.textContent = st.label;
            pill.className = `status-pill ${st.cls}`.trim();
          }
          card.classList.toggle("is-correct", res === true);
          card.classList.toggle("is-wrong", res === false);
          renderPosition();
        }
      }
      save();
    });

    const dBody = $("#drawerBody");
    dBody.addEventListener("input", (e) => {
      if (e.target.id === "tocSearch") {
        tocFilter = e.target.value;
        const pos = e.target.selectionStart;
        dBody.innerHTML = renderTocDrawer();
        const inp = $("#tocSearch");
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    });

    dBody.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.id === "bmFilterBtn") {
        tocOnlyBookmarks = !tocOnlyBookmarks;
        dBody.innerHTML = renderTocDrawer();
      } else if ("tocMode" in b.dataset) {
        closeDrawer();
        setMode(b.dataset.tocMode);
      } else if ("adminAction" in b.dataset) {
        const action = b.dataset.adminAction;
        const email = b.dataset.adminEmail;
        b.disabled = true;
        fetch("/api/auth/admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, email }),
        })
          .then((r) => r.json())
          .then((d) => {
            if (Array.isArray(d.users)) {
              adminUsers = d.users;
              updatePendingBadge();
              $("#drawerBody").innerHTML = renderAdminDrawer();
            } else if (d.error) {
              alert(d.error);
              b.disabled = false;
            }
          })
          .catch(() => { b.disabled = false; });
      } else if ("backHub" in b.dataset) {
        closeDrawer();
        openGrammarHub();
      } else if ("go" in b.dataset) {
        closeDrawer();
        goToBook(+b.dataset.go);
      } else if ("goGrammar" in b.dataset) {
        closeDrawer();
        goToGrammar(+b.dataset.goGrammar);
      } else if ("goVocabUnit" in b.dataset) {
        closeDrawer();
        selectVocabUnit(+b.dataset.goVocabUnit, 0);
      } else if ("goYdsExam" in b.dataset) {
        closeDrawer();
        selectYdsExam(+b.dataset.goYdsExam, 0);
      } else if ("pvJump" in b.dataset) {
        closeDrawer();
        document.getElementById(b.dataset.pvJump)?.scrollIntoView({ behavior: "smooth" });
      } else if ("pvJumpGroup" in b.dataset) {
        pvGroup = String(b.dataset.pvJumpGroup);
        pvFilter = "";
        closeDrawer();
        renderPhrasalMode();
        resetScrolls();
        document.getElementById(`pv-g-${pvGroup}`)?.scrollIntoView({ behavior: "smooth" });
      } else if ("removeWord" in b.dataset) {
        delete state.words[b.dataset.removeWord];
        save();
        render();
        openDrawer("words");
      } else if ("study" in b.dataset) {
        showCard(
          Object.entries(state.words).sort((x, y) => Number(x[1].learned) - Number(y[1].learned)),
          0
        );
      } else if ("export" in b.dataset) {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
        link.download = "ingilizce-calisma-yedek.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      }
    });

    dBody.addEventListener("change", async (e) => {
      if (!e.target.matches("[data-import]")) return;
      try {
        const data = JSON.parse(await e.target.files[0].text());
        if (!isObj(data?.answers) || !isObj(data?.words)) throw new Error("biçim");
        if (!confirm("Mevcut kayıtların üzerine yazılsın mı?")) return;
        state = cleanState(data);
        bookIndex = Math.max(0, BOOK.findIndex((p) => p.num === state.num));
        grammarIndex = Math.max(0, GRAMMAR.findIndex((t) => t.id === state.grammarId));
        save();
        render();
        closeDrawer();
      } catch {
        alert("Geçerli bir yedek dosyası değil.");
      }
    });

    $("#drawerBody").addEventListener("submit", (e) => {
      if (e.target.id !== "adminAddForm") return;
      e.preventDefault();
      const email = ($("#adminAddEmail")?.value || "").trim();
      const name = ($("#adminAddName")?.value || "").trim();
      if (!email) return;
      fetch("/api/auth/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add", email, name }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (Array.isArray(d.users)) {
            adminUsers = d.users;
            updatePendingBadge();
            $("#drawerBody").innerHTML = renderAdminDrawer();
          } else if (d.error) {
            alert(d.error);
          }
        })
        .catch(() => alert("İşlem gerçekleştirilemedi."));
    });

    document.addEventListener("click", (e) => {
      if (!pop.hidden && !justSelected && !pop.contains(e.target) && !e.target.closest(".w")) closePopover();
      const sBox = $("#vocabSearchResults");
      if (sBox && !sBox.hidden && !e.target.closest(".vocab-search-wrap")) sBox.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePopover();
        closeDrawer();
        closeNavRail();
        const sBox = $("#vocabSearchResults");
        if (sBox) sBox.hidden = true;
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches("input, textarea, select") || !$("#drawer").hidden) return;
      if (state.mode === "yds") {
        const ex = getYdsExam(state.ydsExamId);
        if (e.key === "ArrowRight" && ex && state.ydsQIdx < ex.questions.length - 1) {
          state.ydsQIdx++;
          save();
          renderYdsMode();
        } else if (e.key === "ArrowLeft" && state.ydsQIdx > 0) {
          state.ydsQIdx--;
          save();
          renderYdsMode();
        }
      } else if (isVocabMode() && state.vocabTab === "cards") {
        const u = getVocabUnit(state.vocabUnit);
        if (e.key === "ArrowRight" && u && vocabWordIdx < u.words.length - 1) {
          vocabWordIdx++;
          vocabRevealOnce = false;
          renderVocabCardStage();
        } else if (e.key === "ArrowLeft" && vocabWordIdx > 0) {
          vocabWordIdx--;
          vocabRevealOnce = false;
          renderVocabCardStage();
        }
      } else if (state.mode === "grammar" && state.grammarView === "lesson") {
        if (e.key === "ArrowRight") goToGrammar(grammarIndex + 1);
        if (e.key === "ArrowLeft") goToGrammar(grammarIndex - 1);
      } else if (state.mode === "reading") {
        if (e.key === "ArrowRight") goToBook(bookIndex + 1);
        if (e.key === "ArrowLeft") goToBook(bookIndex - 1);
      }
    });
  }

  bindEvents();
  render();
  initAuthUI();
})();

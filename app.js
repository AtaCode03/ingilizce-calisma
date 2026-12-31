/* Reader at Work — Alaska Reader (Google Stitch) tabanlı çalışma uygulaması.
   Veri kaynağı: data/book.js (window.BOOK). Derleme gerektirmez. */
(function () {
  "use strict";

  const BOOK = [...(window.BOOK || [])].sort((a, b) => a.num - b.num);
  const KEY = "raw-book-v2";
  const SKILLS = {
    main: ["Ana fikir", "Paragrafların ilk ve son cümlesini başlıkla karşılaştır."],
    detail: ["Detay bulma", "Sorudaki anahtar kelimeyi metinde tara ve çevresini dikkatle oku."],
    vocab: ["Kelime bilgisi", "Bağlamdan tahmin et ve bilmediğin kelimeleri Kelimelerim modülüne ekle."],
    reference: ["Gönderme (Refers to)", "Zamirden bir önceki cümlede tekil/çoğul uyumlu ismi kontrol et."],
    inference: ["Çıkarım (Inference)", "Metinde doğrudan yazmayanı kanıt cümlesine dayanarak seç."],
    tf: ["True / False", "always, never, only gibi kesinlik bildiren ifadelere dikkat et."],
    order: ["Olay sıralaması", "Metindeki zaman bağlaçlarını ve olay akışını sırayla takip et."],
  };

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

  /* ================= Durum & Kalıcı Kayıt ================= */
  const emptyState = () => ({ num: BOOK[0]?.num ?? 3, answers: {}, notes: {}, words: {}, bookmarks: {} });

  function cleanState(raw) {
    const s = emptyState();
    if (!isObj(raw)) return s;
    if (Number.isFinite(raw.num)) s.num = raw.num;
    for (const k of ["answers", "words"]) {
      if (isObj(raw[k])) {
        for (const [id, v] of Object.entries(raw[k])) if (isObj(v)) s[k][id] = v;
      }
    }
    if (isObj(raw.notes)) for (const [id, v] of Object.entries(raw.notes)) s.notes[id] = String(v);
    if (isObj(raw.bookmarks)) for (const [id, v] of Object.entries(raw.bookmarks)) if (v) s.bookmarks[id] = true;
    return s;
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return cleanState(JSON.parse(saved));
      // Önceki sürümlerde kaydedilen kelimeleri taşı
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

  let index = Math.max(0, BOOK.findIndex((p) => p.num === state.num));
  const passage = () => BOOK[index];
  const qKey = (p, secIdx, q) => `${p.num}/${secIdx}/${q.id}`;

  function updateWordCount() {
    const cnt = Object.keys(state.words).length;
    const badge = $("#wordCount");
    badge.textContent = cnt;
    badge.hidden = cnt === 0;
  }

  /* ================= Metin Paragrafları & Tıklanabilir Kelimeler ================= */
  function renderParagraphHTML(text, fnWords, usedFn) {
    return text
      .split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/)
      .map((part, idx) => {
        if (!(idx % 2)) return esc(part);
        const w = part.toLowerCase();
        const fnIdx = fnWords.indexOf(w);
        const sup = fnIdx >= 0 && !usedFn.has(fnIdx) ? (usedFn.add(fnIdx), `<sup>${fnIdx + 1}</sup>`) : "";
        return `<span class="w ${state.words[w] ? "saved" : ""}" data-word="${esc(w)}">${esc(part)}</span>${sup}`;
      })
      .join("");
  }

  /* ================= Sorular (MCQ / Ordering / T-F / Open) ================= */
  function isAnswered(p, secIdx, q) {
    const a = state.answers[qKey(p, secIdx, q)];
    if (!a) return false;
    if (q.type === "open") return typeof a.ok === "boolean";
    return !!a.checked && Number.isInteger(a.choice);
  }

  function isCorrect(p, secIdx, q) {
    const a = state.answers[qKey(p, secIdx, q)];
    if (!a) return false;
    if (q.type === "open") return a.ok === true;
    return Number.isInteger(q.answer) && a.choice === q.answer;
  }

  function renderQuestionCard(p, secIdx, q) {
    const key = qKey(p, secIdx, q);
    const a = state.answers[key] || {};
    const note = state.notes[key] || "";
    const out = a.out || [];
    let bodyHTML = "";

    // Olay sıralaması (Alaska Section A gibi)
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

    if (q.type === "mcq" || q.type === "tf") {
      const checked = !!a.checked;
      const hasOfficialKey = Number.isInteger(q.answer);
      bodyHTML += `<div class="options-list">${q.options
        .map((opt, k) => {
          const isChosen = a.choice === k;
          const cls = [
            "opt-row",
            out.includes(k) && "out",
            isChosen && "chosen",
            checked && hasOfficialKey && k === q.answer && "correct",
            checked && hasOfficialKey && isChosen && k !== q.answer && "wrong",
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

      if (checked) {
        if (hasOfficialKey) {
          const ok = a.choice === q.answer;
          bodyHTML += `<div class="feedback ${ok ? "ok" : "err"}">${
            ok ? "✓ Doğru!" : `✗ Yanlış. Doğru cevap: <b>${esc(q.options[q.answer])}</b>`
          }</div>`;
        } else {
          bodyHTML += `<div class="feedback info">Bu soru için kitapta otomatik şık anahtarı eşleşmedi; cevabını aşağıdan kendin işaretleyebilirsin.</div>`;
        }
      }

      bodyHTML += `<div class="q-actions">
        ${!checked ? `<button type="button" class="btn-primary" data-check ${Number.isInteger(a.choice) ? "" : "disabled"}>Kontrol Et</button>` : ""}
        <button type="button" class="btn-secondary" data-reset>Sıfırla</button>
      </div>`;
    } else {
      // Açık uçlu / Boşluk doldurma sorusu
      const ansText = q.answer || q.answerText || "";
      bodyHTML += `<textarea class="open-input" rows="2" data-field="text" placeholder="Cevabını buraya yaz...">${esc(a.text)}</textarea>`;
      if (a.shown) {
        bodyHTML += `<div class="feedback info"><b>Cevap Anahtarı:</b> ${esc(ansText || "Bu soru için kitapta cevap anahtarı bulunamadı.")}</div>
          <div class="q-actions">
            <button type="button" class="btn-secondary" data-mark="1" aria-pressed="${a.ok === true}">${a.ok === true ? "✓ " : ""}Doğru bildim</button>
            <button type="button" class="btn-secondary" data-mark="0" aria-pressed="${a.ok === false}">${a.ok === false ? "✗ " : ""}Yanlış</button>
            <button type="button" class="btn-secondary" data-reset>Sıfırla</button>
          </div>`;
      } else {
        bodyHTML += `<div class="q-actions"><button type="button" class="btn-primary" data-show>Cevabı Göster</button></div>`;
      }
    }

    return `<article class="q-card" data-key="${esc(key)}" data-sec="${secIdx}" data-qid="${esc(q.id)}">
      <p class="q-stem"><span class="q-num">${esc(q.id)}.</span>${esc(q.q)}</p>
      ${bodyHTML}
      <details class="note-details" ${note ? "open" : ""}>
        <summary>✎ Kenar notu</summary>
        <textarea class="note-input" rows="2" data-field="note" placeholder="Kişisel notun...">${esc(note)}</textarea>
      </details>
    </article>`;
  }

  /* ================= Ana Sayfa Çizimi ================= */
  function renderPosition() {
    const p = passage();
    let total = 0;
    let done = 0;
    p.sections.forEach((sec, si) => {
      sec.items.forEach((q) => {
        total++;
        if (isAnswered(p, si, q)) done++;
      });
    });
    $("#positionText").textContent = `${index + 1} / ${BOOK.length}${total ? ` · ${done}/${total} soru` : ""}`;
  }

  function render() {
    const p = passage();
    $("#folioBadge").textContent = p.bookPage ? `p. ${p.bookPage}` : `Text ${p.num}`;
    $("#passageEyebrow").textContent = `TEXT ${p.num} · ${p.chapter}`;
    $("#articleTitle").textContent = p.title;

    const isBookmarked = !!state.bookmarks[p.num];
    const bm = $("#bookmarkBtn");
    bm.setAttribute("aria-pressed", String(isBookmarked));
    bm.textContent = isBookmarked ? "★" : "☆";

    const fnWords = (p.footnotes || []).map((f) => f.word.toLowerCase());
    const usedFn = new Set();
    $("#passageBody").innerHTML = p.paragraphs.map((t) => `<p>${renderParagraphHTML(t, fnWords, usedFn)}</p>`).join("");

    const fnEl = $("#footnotes");
    if (p.footnotes && p.footnotes.length) {
      fnEl.hidden = false;
      fnEl.innerHTML = p.footnotes.map((f, i) => `<li><sup>${i + 1}</sup> <b>${esc(f.word)}</b>: ${esc(f.meaning)}</li>`).join("");
    } else {
      fnEl.hidden = true;
      fnEl.innerHTML = "";
    }

    const qWrap = $("#questions-section");
    if (p.sections && p.sections.length) {
      qWrap.hidden = false;
      $("#jumpQuestions").hidden = false;
      qWrap.innerHTML = p.sections
        .map(
          (sec, si) => `<div class="q-section">
          ${sec.label || sec.instruction ? `<p class="q-section-head">${sec.label ? `<span class="sec-lbl">${esc(sec.label)}.</span>` : ""}${esc(sec.instruction)}</p>` : ""}
          ${sec.items.map((q) => renderQuestionCard(p, si, q)).join("")}
        </div>`
        )
        .join("");
    } else {
      qWrap.hidden = true;
      $("#jumpQuestions").hidden = true;
      qWrap.innerHTML = `<p class="muted">Bu metnin soru sayfası taranmış PDF içinde bulunamadı.</p>`;
    }

    $("#prevBtn").disabled = index === 0;
    $("#nextBtn").disabled = index === BOOK.length - 1;
    renderPosition();
    updateWordCount();
    closePopover();
  }

  function goTo(i) {
    if (i < 0 || i >= BOOK.length) return;
    index = i;
    state.num = passage().num;
    save();
    render();
    scrollTo({ top: 0, behavior: "instant" });
  }

  function redrawCard(card) {
    const p = passage();
    const si = +card.dataset.sec;
    const qid = card.dataset.qid;
    const q = p.sections[si].items.find((x) => x.id === qid);
    if (!q) return;
    card.outerHTML = renderQuestionCard(p, si, q);
    renderPosition();
  }

  /* ================= Kelime Balonu ================= */
  const pop = $("#popover");
  function closePopover() {
    pop.hidden = true;
  }

  function openPopover(el) {
    const word = el.dataset.word;
    const foot = (passage().footnotes || []).find((f) => f.word.toLowerCase() === word);
    const mine = state.words[word];
    pop.innerHTML = `<strong>${esc(word)}</strong>
      ${foot ? `<div class="muted">Kitap notu: ${esc(foot.meaning)}</div>` : ""}
      <textarea rows="2" placeholder="Türkçe anlamı / not..." aria-label="Türkçe anlamı">${esc(mine?.meaning || foot?.meaning || "")}</textarea>
      <a href="https://tureng.com/tr/turkce-ingilizce/${encodeURIComponent(word)}" target="_blank" rel="noopener">Tureng’de bak ↗</a>
      <button type="button" class="${mine ? "btn-secondary" : "btn-primary"}">${mine ? "Kelimelerimden Çıkar" : "Kelimelerime Ekle"}</button>`;
    pop.hidden = false;

    const r = el.getBoundingClientRect();
    const left = Math.max(12, Math.min(r.left, innerWidth - pop.offsetWidth - 12));
    const top = r.bottom + pop.offsetHeight + 12 < innerHeight ? r.bottom + 6 : Math.max(12, r.top - pop.offsetHeight - 6);
    pop.style.left = left + "px";
    pop.style.top = top + "px";

    const ta = $("textarea", pop);
    ta.oninput = () => {
      if (state.words[word]) {
        state.words[word].meaning = ta.value.trim();
        save();
      }
    };
    $("button", pop).onclick = () => {
      if (state.words[word]) {
        delete state.words[word];
      } else {
        state.words[word] = { meaning: ta.value.trim(), learned: false };
      }
      save();
      document.querySelectorAll(`.w[data-word="${CSS.escape(word)}"]`).forEach((x) => x.classList.toggle("saved", !!state.words[word]));
      closePopover();
    };
  }

  /* ================= Çekmece (İçindekiler / Kelimeler / Analiz) ================= */
  let opener = null;
  let tocFilter = "";
  let tocOnlyBookmarks = false;

  function renderTocDrawer() {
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
      html += `<button type="button" class="toc-btn" data-go="${i}" ${i === index ? 'aria-current="page"' : ""}>
        <span>${mark}${p.num}. ${esc(p.title)}</span>
        <span class="toc-meta">s. ${esc(p.bookPage || "")}</span>
      </button>`;
    });
    if (!count) html += `<p class="muted" style="margin-top:14px">Eşleşen metin bulunamadı.</p>`;
    return html;
  }

  function renderWordsDrawer() {
    const list = Object.entries(state.words);
    if (!list.length) return `<p class="muted">Okuma metnindeki herhangi bir kelimeye tıklayıp listene ekleyebilirsin.</p>`;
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

  function renderAnalysisDrawer() {
    const stats = {};
    for (const p of BOOK) {
      p.sections.forEach((sec, si) => {
        sec.items.forEach((q) => {
          if (!isAnswered(p, si, q)) return;
          const sk = SKILLS[q.skill] ? q.skill : "detail";
          const st = (stats[sk] ||= { n: 0, ok: 0 });
          st.n++;
          if (isCorrect(p, si, q)) st.ok++;
        });
      });
    }

    const rows = Object.entries(stats).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
    const statsHTML = rows.length
      ? rows
          .map(([k, s]) => {
            const pct = Math.round((s.ok / s.n) * 100);
            const weak = pct < 70;
            return `<div class="list-item">
              <div>
                <strong>${esc(SKILLS[k][0])}</strong> ${weak ? '<span class="bad-txt">· tekrar çalış</span>' : '<span class="good-txt">· iyi</span>'}
                <div class="muted">${esc(SKILLS[k][1])}</div>
              </div>
              <span class="toc-meta">${s.ok}/${s.n} (%${pct})</span>
            </div>`;
          })
          .join("")
      : `<p class="muted">Soruları çözdükçe konu ve soru türü bazlı eksik analizin burada görünecek.</p>`;

    return (
      statsHTML +
      `<h3>Yedek & Taşıma</h3>
      <p class="muted">Cevapların, kenar notların, yer imlerin ve kelimelerin tarayıcıda saklanır.</p>
      <div class="filter-row">
        <button type="button" class="btn-secondary" data-export>Yedeği İndir (.json)</button>
      </div>
      <p class="muted" style="margin-top:10px">Yedekten yükle: <input type="file" accept=".json" data-import></p>`
    );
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

  const DRAWER_TITLES = { toc: "İçindekiler", words: "Kelimelerim", analysis: "Eksik Analizi" };
  let activeDrawer = null;

  function openDrawer(view) {
    closePopover();
    activeDrawer = view;
    opener = document.activeElement;
    $("#drawerTitle").textContent = DRAWER_TITLES[view];
    $("#drawerBody").innerHTML = { toc: renderTocDrawer, words: renderWordsDrawer, analysis: renderAnalysisDrawer }[view]();
    $("#drawer").hidden = $("#shade").hidden = false;
    if (view === "toc") $("#tocSearch")?.focus();
    else $("#closeDrawerBtn").focus();
  }

  function closeDrawer() {
    if ($("#drawer").hidden) return;
    activeDrawer = null;
    $("#drawer").hidden = $("#shade").hidden = true;
    opener?.focus();
  }

  /* ================= Olay Bağlama ================= */
  function bindEvents() {
    $("#prevBtn").onclick = () => goTo(index - 1);
    $("#nextBtn").onclick = () => goTo(index + 1);

    $("#bookmarkBtn").onclick = () => {
      const n = passage().num;
      if (state.bookmarks[n]) delete state.bookmarks[n];
      else state.bookmarks[n] = true;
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

    $("#passageBody").addEventListener("click", (e) => {
      const w = e.target.closest(".w");
      if (w) openPopover(w);
    });

    const qWrap = $("#questions-section");

    qWrap.addEventListener("click", (e) => {
      const card = e.target.closest(".q-card");
      if (!card) return;
      const key = card.dataset.key;
      const a = (state.answers[key] ||= {});

      // Olay sıralaması satırına tıklandıysa
      const evBtn = e.target.closest("[data-ev]");
      if (evBtn) {
        const evKey = evBtn.dataset.ev;
        const seq = a.seq ? [...a.seq] : [];
        const pos = seq.indexOf(evKey);
        if (pos >= 0) seq.splice(pos, 1);
        else seq.push(evKey);
        a.seq = seq;

        // Şıklardaki harf sırasıyla eşleşiyorsa otomatik seç
        const p = passage();
        const q = p.sections[+card.dataset.sec].items.find((x) => x.id === card.dataset.qid);
        const joined = seq.join(",");
        if (q && joined) {
          const matchIdx = q.options.findIndex((o) => o.replace(/^[ivx]+\)\s*/i, "").replace(/[\s.]+/g, "") === joined);
          if (matchIdx >= 0) a.choice = matchIdx;
        }
        save();
        redrawCard(card);
        return;
      }

      // Şık eleme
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
      if ("check" in btn.dataset) {
        if (Number.isInteger(a.choice)) a.checked = true;
      } else if ("show" in btn.dataset) {
        a.shown = true;
      } else if ("mark" in btn.dataset) {
        a.ok = btn.dataset.mark === "1";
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
        (state.answers[key] ||= {}).text = e.target.value;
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
      } else if ("go" in b.dataset) {
        closeDrawer();
        goTo(+b.dataset.go);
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
        link.download = "reader-at-work-yedek.json";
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
        index = Math.max(0, BOOK.findIndex((p) => p.num === state.num));
        save();
        render();
        closeDrawer();
      } catch {
        alert("Geçerli bir yedek dosyası değil.");
      }
    });

    document.addEventListener("click", (e) => {
      if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".w")) closePopover();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePopover();
        closeDrawer();
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches("input, textarea") || !$("#drawer").hidden) return;
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    });
  }

  if (!BOOK.length) {
    $("#articleTitle").textContent = "data/book.js içinde metin bulunamadı.";
    return;
  }
  bindEvents();
  render();
})();

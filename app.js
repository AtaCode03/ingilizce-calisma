/* Reader at Work — veri: data/passages.js (window.PASSAGES). Derleme adımı yoktur. */
(function () {
  "use strict";

  const PASSAGES = window.PASSAGES || [];
  const KEY = "raw-state-v1";
  const SKILLS = { main: "Ana fikir", detail: "Detay bulma", vocab: "Kelime bilgisi", reference: "Gönderme (refers to)", inference: "Çıkarım", tf: "True / False", other: "Diğer" };
  const TIPS = {
    main: "Paragrafların ilk ve son cümlelerini karşılaştır.",
    detail: "Sorudaki anahtar sözcüğü metinde tara.",
    vocab: "Kelime kartlarını çalış, anlamı bağlamdan tahmin et.",
    reference: "Zamirden önceki cümlede uyan ismi ara.",
    inference: "Seçtiğin şıkkı destekleyen cümleyi göster.",
    tf: "always, never, only gibi kesin ifadelere dikkat et.",
    other: "Yanlış soruları tekrar çöz.",
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ================= Kayıt (localStorage) =================
     answers[parça/soru] = { choice, text, shown, ok }
     notes[parça/soru]   = "..."
     words[kelime]       = { meaning, example, saved, learned } */
  const empty = () => ({ current: PASSAGES[0]?.id, tab: "questions", answers: {}, notes: {}, words: {}, scroll: {} });
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

  /* Bozuk ya da yabancı bir kayıt uygulamayı düşürmesin */
  function clean(raw) {
    const s = empty();
    if (!isObj(raw)) return s;
    for (const k of ["answers", "words"]) if (isObj(raw[k])) for (const [id, v] of Object.entries(raw[k])) if (isObj(v)) s[k][id] = v;
    if (isObj(raw.notes)) for (const [id, v] of Object.entries(raw.notes)) s.notes[id] = String(v);
    if (isObj(raw.scroll)) s.scroll = raw.scroll;
    if (typeof raw.current === "string") s.current = raw.current;
    if (["text", "questions", "words", "analysis"].includes(raw.tab)) s.tab = raw.tab;
    return s;
  }

  function load() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return clean(JSON.parse(saved));
      // Eski sürümde toplanan kelimeleri taşı
      const old = JSON.parse(localStorage.getItem("ing-durum") || "null");
      const s = empty();
      for (const [w, v] of Object.entries(old?.kelimeler || {}))
        s.words[w] = { meaning: v.anlam || "", example: v.cumle || "", saved: true, learned: v.kutu > 1 };
      return s;
    } catch {
      return empty();
    }
  }

  let state = load();
  let warned = false;
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      if (!warned) alert("Tarayıcı kayıt yapamıyor; bu oturumdaki değişiklikler kaybolabilir.");
      warned = true;
    }
  }

  const passage = () => PASSAGES.find((p) => p.id === state.current) || PASSAGES[0];
  const qKey = (p, q, i) => `${p.id}/${q.id || i}`;

  /* ================= Sol panel: okuma metni ================= */
  /* Kelime → sözlük kaydı (çekimli hâller dahil) */
  function glossary(p) {
    const map = new Map();
    for (const v of p.vocabulary || []) for (const f of [v.word, ...(v.forms || [])]) map.set(f.toLowerCase(), v);
    return map;
  }

  /* Metni tıklanabilir parçalara böler; hedef kelime/ifadeler önceliklidir */
  function markUp(text, map) {
    const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const targets = [...map.keys()].sort((a, b) => b.length - a.length).map((t) => `(?<![A-Za-z])${reEsc(t)}(?![A-Za-z])`);
    const re = new RegExp([...targets, "[A-Za-z]+(?:['’-][A-Za-z]+)*"].join("|"), "gi");
    let html = "", last = 0;
    for (const m of text.matchAll(re)) {
      const key = m[0].toLowerCase();
      const entry = map.get(key);
      const word = (entry?.word || key).toLowerCase();
      const cls = ["w", entry && "target", state.words[word]?.saved && "saved"].filter(Boolean).join(" ");
      // Yalnızca hedef kelimeler klavye sırasına girer
      html += esc(text.slice(last, m.index)) + `<span class="${cls}" data-word="${esc(word)}"${entry ? ' tabindex="0" role="button"' : ""}>${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    return html + esc(text.slice(last));
  }

  function renderReading() {
    const p = passage(), i = PASSAGES.indexOf(p), map = glossary(p);
    $("#reading").innerHTML = `
      <div class="level">${esc(p.level)}</div>
      <h1>${esc(p.title)}</h1>
      ${p.text.trim().split(/\n\s*\n/).map((par) => `<p>${markUp(par, map)}</p>`).join("")}
      <div class="pager">
        <button type="button" class="link" data-go="${i - 1}" ${i > 0 ? "" : "hidden"}>← Önceki parça</button>
        <span></span>
        <button type="button" class="link" data-go="${i + 1}" ${i < PASSAGES.length - 1 ? "" : "hidden"}>Sonraki parça →</button>
      </div>`;
  }

  /* ================= Sorular ================= */
  function questionHTML(p, q, i) {
    const key = qKey(p, q, i), a = state.answers[key] || {}, note = state.notes[key] || "";
    let body;
    if (q.options) {
      const done = Number.isInteger(a.choice);
      body = q.options.map((o, k) => {
        const cls = !done ? "" : [k === q.answer && "correct", k === a.choice && "chosen", k === a.choice && k !== q.answer && "wrong"].filter(Boolean).join(" ");
        return `<button type="button" class="option ${cls}" data-choice="${k}" ${done ? "disabled" : ""}><b>${String.fromCharCode(65 + k)}</b><span>${esc(o)}</span></button>`;
      }).join("");
      if (done) {
        const ok = a.choice === q.answer;
        body += `<div class="feedback"><span class="${ok ? "good" : "bad"}">${ok ? "Doğru." : `Yanlış. Doğrusu ${String.fromCharCode(65 + q.answer)}.`}</span> ${esc(q.explanation)}
          <button type="button" class="link" data-reset>Tekrar çöz</button></div>`;
      }
    } else {
      // Açık uçlu soru: cevabı yaz, örnek cevabı gör, kendini işaretle
      body = `<textarea data-field="answer" rows="2" placeholder="Cevabını yaz..." aria-label="Cevabın">${esc(a.text)}</textarea>`;
      body += a.shown
        ? `<div class="feedback"><div><b>Örnek cevap:</b> ${esc(q.answer)}</div><div class="muted">${esc(q.explanation)}</div>
            <div class="row">
              <button type="button" data-mark="1" aria-pressed="${a.ok === true}">${a.ok === true ? "✓ " : ""}Doğru bildim</button>
              <button type="button" data-mark="0" aria-pressed="${a.ok === false}">${a.ok === false ? "✗ " : ""}Yanlış</button>
              <button type="button" class="link" data-reset>Tekrar çöz</button>
            </div></div>`
        : `<div class="row"><button type="button" data-show>Cevabı göster</button></div>`;
    }
    return `<div class="question" data-key="${esc(key)}" data-index="${i}">
      <p>${i + 1}. ${esc(q.q)}</p>${body}
      <details ${note ? "open" : ""}><summary>Not al...</summary>
        <textarea data-field="note" rows="2" placeholder="Bu soruyla ilgili notun" aria-label="Not">${esc(note)}</textarea>
      </details></div>`;
  }

  function renderQuestions() {
    const p = passage();
    $("#questions").innerHTML = `<h2>Sorular</h2>` + p.questions.map((q, i) => questionHTML(p, q, i)).join("");
  }

  /* Tek soruyu yeniden çizer: kaydırma konumu bozulmaz */
  function redraw(el) {
    const p = passage(), i = +el.dataset.index;
    el.outerHTML = questionHTML(p, p.questions[i], i);
    renderProgress();
  }

  const isAnswered = (p, q, i) => {
    const a = state.answers[qKey(p, q, i)];
    return !!a && (q.options ? Number.isInteger(a.choice) : typeof a.ok === "boolean");
  };

  function renderProgress() {
    const p = passage();
    const done = p.questions.filter((q, i) => isAnswered(p, q, i)).length;
    const pct = p.questions.length ? Math.round((100 * done) / p.questions.length) : 0;
    $("#progress i").style.width = pct + "%";
    $("#progress").setAttribute("aria-valuenow", pct);
    $("#progressLabel").textContent = `${done}/${p.questions.length} soru`;
  }

  /* ================= Kelimeler ================= */
  function wordRow(word, meaning, example) {
    const w = state.words[word] || {};
    return `<div class="word ${w.learned ? "learned" : ""}" data-word="${esc(word)}">
      <strong lang="en">${esc(word)}</strong>
      <div>${esc(meaning || "(anlam eklenmedi)")}</div>
      <div class="muted" lang="en">${esc(example)}</div>
      <button type="button" data-learn>${w.learned ? "✓ Öğrendim" : "Öğrendim"}</button>
    </div>`;
  }

  /* Öğrenilmemiş kayıtlı ve parça kelimeleri (kartlar için) */
  function studyList() {
    const all = new Map();
    for (const v of passage().vocabulary || []) all.set(v.word.toLowerCase(), v);
    for (const [word, v] of Object.entries(state.words)) if (v.saved && !all.has(word)) all.set(word, v);
    return [...all].filter(([word]) => !state.words[word]?.learned);
  }

  function renderWords() {
    const p = passage();
    const own = new Set((p.vocabulary || []).map((v) => v.word.toLowerCase()));
    const saved = Object.entries(state.words).filter(([w, v]) => v.saved && !own.has(w));
    const learned = Object.values(state.words).filter((v) => v.learned).length;
    $("#words").innerHTML = `
      <h2>Kartlar</h2><div id="cards"><button type="button" data-study>Kartlarla çalış</button> <span class="muted">${learned} kelime öğrenildi</span></div>
      <h2>Bu parçanın kelimeleri</h2>${(p.vocabulary || []).map((v) => wordRow(v.word.toLowerCase(), v.meaning, v.example)).join("")}
      <h2>Kaydettiklerim</h2>${saved.map(([w, v]) => wordRow(w, v.meaning, v.example)).join("") || '<p class="muted">Metinde herhangi bir kelimeye tıklayıp ekleyebilirsin.</p>'}`;
  }

  function showCard(list, n) {
    const box = $("#cards");
    if (n >= list.length) {
      renderWords();
      $("#cards").insertAdjacentHTML("beforeend", ` <span class="muted">${list.length ? "Tur bitti." : "Çalışılacak kelime kalmadı."}</span>`);
      return;
    }
    const [word, v] = list[n];
    box.innerHTML = `<div class="card"><div class="muted">${n + 1} / ${list.length}</div><strong lang="en">${esc(word)}</strong>
      <div class="back" hidden><div>${esc(v.meaning || "(anlam eklenmedi)")}</div><div class="muted" lang="en">${esc(v.example)}</div></div>
      <div class="row"><button type="button" data-flip>Çevir</button><button type="button" data-know>Biliyorum</button><button type="button" data-next>Tekrar et</button></div></div>`;
    box.onclick = (e) => {
      if (e.target.closest("[data-flip]")) return void ($(".back", box).hidden = false);
      const know = e.target.closest("[data-know]");
      if (!know && !e.target.closest("[data-next]")) return;
      e.stopPropagation();
      if (know) { state.words[word] = { ...state.words[word], meaning: v.meaning, example: v.example, learned: true }; save(); }
      showCard(list, n + 1);
    };
  }

  /* ================= Eksik analizi ================= */
  function renderAnalysis() {
    const stats = {};
    for (const p of PASSAGES) p.questions.forEach((q, i) => {
      if (!isAnswered(p, q, i)) return;
      const a = state.answers[qKey(p, q, i)];
      const skill = SKILLS[q.skill] ? q.skill : "other";
      const s = (stats[skill] ||= { n: 0, ok: 0 });
      s.n++;
      if (q.options ? a.choice === q.answer : a.ok) s.ok++;
    });
    const rows = Object.entries(stats).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
    const weak = rows.filter(([, s]) => s.ok / s.n < 0.7);
    $("#analysis").innerHTML = `<h2>Becerilere göre başarı</h2>
      ${rows.map(([k, s]) => `<div class="stat"><span>${SKILLS[k]}</span><span class="bar"><i style="width:${(100 * s.ok) / s.n}%"></i></span><span class="muted">${s.ok}/${s.n}</span></div>`).join("") || '<p class="muted">Soru çözdükçe burada eksiklerin görünür.</p>'}
      ${weak.length ? `<h2>Çalışman gerekenler</h2>${weak.map(([k]) => `<p><b>${SKILLS[k]}:</b> ${TIPS[k]}</p>`).join("")}` : ""}
      <h2>Yedek</h2><p class="muted">Kayıtların yalnızca bu tarayıcıda durur.</p>
      <div class="row"><button type="button" data-export>Yedeği indir</button><label class="muted">Yedekten yükle: <input type="file" accept=".json" data-import></label></div>`;
  }

  /* ================= Kelime popover'ı ================= */
  const pop = $("#popover");
  let anchor = null;

  function closePopover() { pop.hidden = true; anchor = null; }

  function openPopover(el) {
    const word = el.dataset.word;
    const entry = glossary(passage()).get(word);
    const mine = state.words[word] || {};
    // Kayıtlı değilse örnek olarak kelimenin geçtiği cümleyi al
    const sentence = el.closest("p").textContent.match(/[^.!?]+[.!?]+["”]?/g)?.find((s) => new RegExp(`\\b${el.textContent}\\b`).test(s)) || "";
    const example = entry?.example || mine.example || sentence.trim();
    anchor = el;
    pop.innerHTML = `<strong lang="en">${esc(word)}</strong>
      ${entry ? `<p>${esc(entry.meaning)}</p>` : `<input type="text" data-meaning placeholder="Türkçe anlamını yaz" value="${esc(mine.meaning)}" aria-label="Türkçe anlam">
        <p><a href="https://tureng.com/tr/turkce-ingilizce/${encodeURIComponent(word)}" target="_blank" rel="noopener">Tureng’de bak</a></p>`}
      <p class="muted" lang="en">${esc(example)}</p>
      <div class="row"><button type="button" data-save>${mine.saved ? "Listemden çıkar" : "Listeme ekle"}</button></div>`;
    pop.hidden = false;
    // Kelimenin altına, sığmıyorsa üstüne yerleştir
    const r = el.getBoundingClientRect();
    pop.style.left = Math.max(12, Math.min(r.left, innerWidth - pop.offsetWidth - 12)) + "px";
    pop.style.top = (r.bottom + pop.offsetHeight + 12 < innerHeight ? r.bottom + 8 : Math.max(12, r.top - pop.offsetHeight - 8)) + "px";

    const meaning = () => entry?.meaning ?? $("[data-meaning]", pop).value.trim();
    pop.oninput = () => { state.words[word] = { ...state.words[word], meaning: meaning(), example }; save(); };
    $("[data-save]", pop).onclick = () => {
      const saved = !state.words[word]?.saved;
      state.words[word] = { ...state.words[word], meaning: meaning(), example, saved };
      save();
      document.querySelectorAll(`.reading .w[data-word="${CSS.escape(word)}"]`).forEach((x) => x.classList.toggle("saved", saved));
      renderWords();
      closePopover();
    };
  }

  /* ================= Gezinme ================= */
  function setTab(tab) {
    state.tab = tab;
    save();
    const mobile = matchMedia("(max-width: 860px)").matches;
    // Masaüstünde metin hep açık; "text" sekmesi yerine sorular gösterilir
    const shown = tab === "text" && !mobile ? "questions" : tab;
    $("#split").dataset.tab = shown;
    for (const b of $("#tabs").children) b.setAttribute("aria-current", b.dataset.tab === shown ? "page" : "false");
    for (const id of ["questions", "words", "analysis"]) $("#" + id).hidden = id !== shown;
    if (shown === "analysis") renderAnalysis();
    if (shown === "words") renderWords();
    if (shown === "text") $("#reading").scrollTop = state.scroll[state.current] || 0;
    closePopover();
  }

  function openPassage(id) {
    state.current = passage() && PASSAGES.some((p) => p.id === id) ? id : PASSAGES[0].id;
    $("#picker").value = state.current;
    renderReading();
    renderQuestions();
    renderWords();
    renderProgress();
    $("#side").scrollTop = 0;
    $("#reading").scrollTop = state.scroll[state.current] || 0;
    setTab(state.tab);
  }

  /* ================= Olaylar ================= */
  function bind() {
    $("#picker").innerHTML = PASSAGES.map((p) => `<option value="${esc(p.id)}">${esc(p.level)} · ${esc(p.title)}</option>`).join("");
    $("#picker").onchange = (e) => openPassage(e.target.value);
    $("#tabs").onclick = (e) => { const b = e.target.closest("[data-tab]"); if (b) setTab(b.dataset.tab); };

    $("#theme").onclick = () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("raw-theme", next); } catch {}
    };

    $("#reading").addEventListener("click", (e) => {
      const go = e.target.closest("[data-go]");
      if (go) return openPassage(PASSAGES[+go.dataset.go].id);
      const w = e.target.closest(".w");
      if (w) openPopover(w);
    });
    $("#reading").addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches(".w")) { e.preventDefault(); openPopover(e.target); }
    });
    $("#reading").addEventListener("scroll", () => {
      closePopover();
      if ($("#reading").offsetParent) { state.scroll[state.current] = $("#reading").scrollTop; save(); }
    }, { passive: true });

    /* Sorular: şık, cevap gösterme, işaretleme, sıfırlama */
    $("#questions").onclick = (e) => {
      const btn = e.target.closest("button"), box = e.target.closest(".question");
      if (!btn || !box) return;
      const key = box.dataset.key, a = state.answers[key] || {};
      if ("choice" in btn.dataset) state.answers[key] = { choice: +btn.dataset.choice };
      else if ("show" in btn.dataset) state.answers[key] = { ...a, shown: true };
      else if ("mark" in btn.dataset) state.answers[key] = { ...a, ok: btn.dataset.mark === "1" };
      else if ("reset" in btn.dataset) delete state.answers[key];
      else return;
      save();
      redraw(box);
    };
    /* Notlar ve açık uçlu cevaplar yazarken kaydedilir */
    $("#questions").oninput = (e) => {
      const box = e.target.closest(".question"), key = box.dataset.key;
      if (e.target.dataset.field === "note") state.notes[key] = e.target.value;
      else state.answers[key] = { ...state.answers[key], text: e.target.value };
      save();
    };

    $("#words").addEventListener("click", (e) => {
      if (e.target.closest("[data-study]")) return showCard(studyList(), 0);
      if (!e.target.closest("[data-learn]")) return;
      const row = e.target.closest(".word"), word = row.dataset.word;
      const v = glossary(passage()).get(word) || state.words[word] || {};
      state.words[word] = { ...state.words[word], meaning: v.meaning, example: v.example, learned: !state.words[word]?.learned };
      save();
      renderWords();
    });

    $("#analysis").addEventListener("click", (e) => {
      if (!e.target.closest("[data-export]")) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" }));
      link.download = "reader-at-work-yedek.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    });
    $("#analysis").addEventListener("change", async (e) => {
      if (!e.target.matches("[data-import]")) return;
      try {
        const data = JSON.parse(await e.target.files[0].text());
        if (!isObj(data?.answers) || !isObj(data?.words)) throw new Error("biçim");
        if (!confirm("Mevcut kayıtların üzerine yazılsın mı?")) return;
        state = clean(data);
        save();
        openPassage(state.current);
      } catch {
        alert("Geçerli bir yedek dosyası değil.");
      }
    });

    document.addEventListener("click", (e) => { if (anchor && !pop.contains(e.target) && !e.target.closest(".w")) closePopover(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopover(); });
    matchMedia("(max-width: 860px)").addEventListener("change", () => setTab(state.tab));
  }

  if (!PASSAGES.length) {
    $("#reading").textContent = "data/passages.js içinde parça bulunamadı.";
    return;
  }
  bind();
  openPassage(state.current);
})();

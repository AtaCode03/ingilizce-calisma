/* Reader at Work — dijital kitap. İçerik: data/book.js (window.BOOK). Derleme yoktur.
   Yeni sayfa eklemek için bu dosyayı DEĞİŞTİRMEN GEREKMEZ. */
(function () {
  "use strict";

  const BOOK = [...(window.BOOK || [])].sort((a, b) => a.pageNumber - b.pageNumber);
  const KEY = "raw-book-v1";
  const SKILLS = { main: "Ana fikir", detail: "Detay bulma", vocab: "Kelime bilgisi", reference: "Gönderme", inference: "Çıkarım", tf: "True / False", other: "Diğer" };

  const $ = (s, root = document) => root.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

  /* ================= Kayıt =================
     page: sayfa numarası · answers/notes: "sayfa/soruId" · words: kelime */
  const empty = () => ({ page: BOOK[0]?.pageNumber, answers: {}, notes: {}, words: {} });

  function clean(raw) {
    const s = empty();
    if (!isObj(raw)) return s;
    if (Number.isFinite(raw.page)) s.page = raw.page;
    for (const k of ["answers", "words"]) if (isObj(raw[k])) for (const [id, v] of Object.entries(raw[k])) if (isObj(v)) s[k][id] = v;
    if (isObj(raw.notes)) for (const [id, v] of Object.entries(raw.notes)) s.notes[id] = String(v);
    return s;
  }

  function load() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return clean(JSON.parse(saved));
      // Önceki sürümlerde kaydedilen kelimeleri taşı
      const s = empty();
      const v1 = JSON.parse(localStorage.getItem("raw-state-v1") || "null");
      for (const [w, v] of Object.entries(v1?.words || {})) if (v.saved) s.words[w] = { meaning: v.meaning || "", learned: !!v.learned };
      const v0 = JSON.parse(localStorage.getItem("ing-durum") || "null");
      for (const [w, v] of Object.entries(v0?.kelimeler || {})) s.words[w] ||= { meaning: v.anlam || "", learned: v.kutu > 1 };
      return s;
    } catch {
      return empty();
    }
  }

  let state = load();
  let warned = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch {
      if (!warned) alert("Tarayıcı kayıt yapamıyor; değişiklikler kaybolabilir.");
      warned = true;
    }
  }

  let index = Math.max(0, BOOK.findIndex((p) => p.pageNumber === state.page));
  const page = () => BOOK[index];
  const keyOf = (p, q) => `${p.pageNumber}/${q.id}`;

  /* ================= Sol sayfa ================= */
  function paragraphHTML(text, notes, used) {
    return text.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/).map((part, i) => {
      if (!(i % 2)) return esc(part);
      const word = part.toLowerCase(), n = notes.indexOf(word);
      // Dipnot numarası kelimenin ilk geçtiği yere konur
      const mark = n >= 0 && !used.has(n) ? (used.add(n), `<sup>${n + 1}</sup>`) : "";
      return `<span class="w ${state.words[word] ? "saved" : ""}" data-word="${esc(word)}">${esc(part)}</span>${mark}`;
    }).join("");
  }

  /* ================= Sağ sayfa ================= */
  function questionHTML(p, q, i) {
    const key = keyOf(p, q), a = state.answers[key] || {}, note = state.notes[key] || "";
    let body = "";
    if (q.type === "open") {
      body = `<textarea data-field="text" rows="2" placeholder="Cevabın..." aria-label="Cevabın">${esc(a.text)}</textarea>`;
      body += a.shown
        ? `<div class="feedback"><b>Örnek cevap:</b> ${esc(q.answer)} <span class="muted">${esc(q.note)}</span>
             <div class="row"><button type="button" data-mark="1" aria-pressed="${a.ok === true}">${a.ok === true ? "✓ " : ""}Doğru bildim</button>
             <button type="button" data-mark="0" aria-pressed="${a.ok === false}">${a.ok === false ? "✗ " : ""}Yanlış</button>
             <button type="button" class="plain" data-reset>Sıfırla</button></div></div>`
        : `<div class="row"><button type="button" data-show>Cevabı göster</button></div>`;
    } else {
      const done = Number.isInteger(a.choice), out = a.out || [];
      body = q.options.map((o, k) => {
        const cls = ["opt", out.includes(k) && "out", done && k === q.answer && "correct", done && k === a.choice && "chosen", done && k === a.choice && k !== q.answer && "wrong"].filter(Boolean).join(" ");
        return `<div class="${cls}" data-k="${k}"><button type="button" class="choice" data-choice ${done ? "disabled" : ""}>${esc(o)}</button>
          <button type="button" class="strike" data-strike ${done ? "disabled" : ""} aria-pressed="${out.includes(k)}" aria-label="Şıkkı ele" title="Şıkkı ele (sağ tık)">✕</button></div>`;
      }).join("");
      if (done) body += `<div class="feedback"><span class="${a.choice === q.answer ? "good" : "bad"}">${a.choice === q.answer ? "Doğru." : "Yanlış."}</span> ${esc(q.note)} <button type="button" class="plain" data-reset>Tekrar çöz</button></div>`;
    }
    return `<div class="question" data-i="${i}" data-key="${esc(key)}"><p>${esc(q.id)}. ${esc(q.q)}</p>${body}
      <details ${note ? "open" : ""}><summary>✎ kenar notu</summary><textarea data-field="note" rows="2" aria-label="Kenar notu">${esc(note)}</textarea></details></div>`;
  }

  const answered = (p, q) => {
    const a = state.answers[keyOf(p, q)];
    return !!a && (q.type === "open" ? typeof a.ok === "boolean" : Number.isInteger(a.choice));
  };
  const correct = (p, q) => (q.type === "open" ? state.answers[keyOf(p, q)].ok : state.answers[keyOf(p, q)].choice === q.answer);

  function renderPosition() {
    const p = page(), done = p.questions.filter((q) => answered(p, q)).length;
    $("#position").textContent = `${index + 1} / ${BOOK.length} · ${done}/${p.questions.length} soru`;
  }

  /* ================= Sayfayı çiz ================= */
  function render() {
    const p = page(), notes = (p.footnotes || []).map((f) => f.word.toLowerCase()), used = new Set();
    $("#leftHead").innerHTML = `<div class="chapter" lang="en">${esc(p.chapter)}</div><h1>${esc(p.title)}</h1>`;
    $("#text").innerHTML = p.paragraphs.map((t) => `<p>${paragraphHTML(t, notes, used)}</p>`).join("");
    $("#footnotes").innerHTML = (p.footnotes || []).map((f, i) => `<li><sup>${i + 1}</sup> <b lang="en">${esc(f.word)}</b>: <span lang="tr">${esc(f.meaning)}</span></li>`).join("");
    $("#rightHead").innerHTML = `<div class="chapter" lang="en">${esc(p.chapter)}</div><h1>Questions</h1>`;
    $("#quiz").innerHTML = p.questions.map((q, i) => questionHTML(p, q, i)).join("");
    $("#leftFolio").textContent = p.pageNumber;
    $("#rightFolio").textContent = p.pageNumber + 1;
    $("#prev").disabled = index === 0;
    $("#next").disabled = index === BOOK.length - 1;
    $("#text").scrollTop = $("#quiz").scrollTop = 0;
    renderPosition();
    closePopover();
  }

  function goTo(i) {
    if (i < 0 || i >= BOOK.length || i === index) return;
    index = i;
    state.page = page().pageNumber;
    save();
    setTab("text");
    render();
  }

  function setTab(tab) {
    $("#book").dataset.tab = tab;
    for (const b of $("#tabs").children) b.setAttribute("aria-current", b.dataset.tab === tab ? "page" : "false");
    closePopover();
  }

  /* Tek soruyu yeniler; sayfanın kaydırma yeri değişmez */
  function redraw(box) {
    const p = page(), i = +box.dataset.i;
    box.outerHTML = questionHTML(p, p.questions[i], i);
    renderPosition();
  }

  function strike(box, k) {
    const a = state.answers[box.dataset.key] || {};
    if (Number.isInteger(a.choice)) return;
    const out = a.out || [];
    state.answers[box.dataset.key] = { ...a, out: out.includes(k) ? out.filter((x) => x !== k) : [...out, k] };
    save();
    redraw(box);
  }

  /* ================= Kelime balonu ================= */
  const pop = $("#popover");
  function closePopover() { pop.hidden = true; }

  function openPopover(el) {
    const word = el.dataset.word;
    const foot = (page().footnotes || []).find((f) => f.word.toLowerCase() === word);
    const mine = state.words[word];
    pop.innerHTML = `<strong>${esc(word)}</strong>
      ${foot ? `<div>${esc(foot.meaning)}</div>` : `<textarea rows="1" placeholder="Türkçe anlamı" aria-label="Türkçe anlamı">${esc(mine?.meaning)}</textarea>
      <div><a href="https://tureng.com/tr/turkce-ingilizce/${encodeURIComponent(word)}" target="_blank" rel="noopener">Tureng’de bak</a></div>`}
      <div class="row"><button type="button">${mine ? "Listeden çıkar" : "Kelimelerime ekle"}</button></div>`;
    pop.hidden = false;
    const r = el.getBoundingClientRect();
    pop.style.left = Math.max(12, Math.min(r.left, innerWidth - pop.offsetWidth - 12)) + "px";
    pop.style.top = (r.bottom + pop.offsetHeight + 12 < innerHeight ? r.bottom + 6 : r.top - pop.offsetHeight - 6) + "px";
    const meaning = () => foot?.meaning ?? $("textarea", pop).value.trim();
    pop.oninput = () => { if (state.words[word]) { state.words[word].meaning = meaning(); save(); } };
    $("button", pop).onclick = () => {
      if (state.words[word]) delete state.words[word];
      else state.words[word] = { meaning: meaning(), learned: false };
      save();
      document.querySelectorAll(`.w[data-word="${CSS.escape(word)}"]`).forEach((x) => x.classList.toggle("saved", !!state.words[word]));
      closePopover();
    };
  }

  /* ================= Çekmece ================= */
  const TITLES = { toc: "İçindekiler", words: "Kelimelerim", analysis: "Eksik Analizi" };
  let opener = null;

  function tocHTML() {
    let html = "", chapter = null;
    BOOK.forEach((p, i) => {
      if (p.chapter !== chapter) html += `<h3>${esc((chapter = p.chapter))}</h3>`;
      html += `<button type="button" class="toc" data-go="${i}" ${i === index ? 'aria-current="page"' : ""}><span>${esc(p.title)}</span><span>${p.pageNumber}</span></button>`;
    });
    return html;
  }

  function wordsHTML() {
    const list = Object.entries(state.words);
    if (!list.length) return `<p class="muted">Metinde bir kelimeye tıklayıp ekle.</p>`;
    return `<button type="button" data-study>Kartlarla çalış</button><div id="cards"></div>` + list.map(([w, v]) =>
      `<div class="item"><div><strong>${esc(w)}</strong> ${v.learned ? '<span class="good">✓</span>' : ""}<div class="muted">${esc(v.meaning || "(anlam eklenmedi)")}</div></div>
       <button type="button" class="plain" data-remove="${esc(w)}" aria-label="Sil">✕</button></div>`).join("");
  }

  function analysisHTML() {
    const stats = {};
    for (const p of BOOK) for (const q of p.questions) {
      if (!answered(p, q)) continue;
      const s = (stats[SKILLS[q.skill] ? q.skill : "other"] ||= { n: 0, ok: 0 });
      s.n++;
      if (correct(p, q)) s.ok++;
    }
    const rows = Object.entries(stats).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
    return (rows.map(([k, s]) => `<div class="item"><span>${SKILLS[k]}${s.ok / s.n < 0.7 ? ' <span class="bad">· tekrar çalış</span>' : ""}</span><span>${s.ok}/${s.n}</span></div>`).join("") || '<p class="muted">Soru çözdükçe burada eksiklerin görünür.</p>')
      + `<h3>Yedek</h3><div class="row"><button type="button" data-export>Yedeği indir</button></div><p class="muted">Yedekten yükle: <input type="file" accept=".json" data-import></p>`;
  }

  function openDrawer(view) {
    closePopover();
    opener = document.activeElement;
    $("#drawerTitle").textContent = TITLES[view];
    $("#drawerBody").innerHTML = { toc: tocHTML, words: wordsHTML, analysis: analysisHTML }[view]();
    $("#drawer").hidden = $("#shade").hidden = false;
    $("#close").focus();
  }
  function closeDrawer() {
    if ($("#drawer").hidden) return;
    $("#drawer").hidden = $("#shade").hidden = true;
    opener?.focus();
  }

  function showCard(list, n) {
    const box = $("#cards");
    if (n >= list.length) { openDrawer("words"); return; }
    const [w, v] = list[n];
    box.innerHTML = `<div class="card"><span class="muted">${n + 1} / ${list.length}</span><strong>${esc(w)}</strong><div hidden>${esc(v.meaning || "(anlam eklenmedi)")}</div>
      <div class="row"><button type="button">Çevir</button><button type="button">Biliyorum</button><button type="button">Tekrar et</button></div></div>`;
    const [flip, know, again] = box.querySelectorAll("button");
    const next = (learned) => (e) => { e.stopPropagation(); v.learned = learned; save(); showCard(list, n + 1); };
    flip.onclick = () => ($(".card > div[hidden]", box)?.removeAttribute("hidden"));
    know.onclick = next(true);
    again.onclick = next(false);
  }

  /* ================= Olaylar ================= */
  function bind() {
    $("#prev").onclick = () => goTo(index - 1);
    $("#next").onclick = () => goTo(index + 1);
    $("#tabs").onclick = (e) => { const b = e.target.closest("[data-tab]"); if (b) setTab(b.dataset.tab); };
    document.querySelectorAll("[data-drawer]").forEach((b) => (b.onclick = () => openDrawer(b.dataset.drawer)));
    $("#close").onclick = $("#shade").onclick = closeDrawer;
    $("#theme").onclick = () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("raw-theme", next); } catch {}
    };

    $("#text").addEventListener("click", (e) => { const w = e.target.closest(".w"); if (w) openPopover(w); });

    $("#quiz").addEventListener("click", (e) => {
      const btn = e.target.closest("button"), box = e.target.closest(".question");
      if (!btn || !box) return;
      const key = box.dataset.key, a = state.answers[key] || {};
      const k = +btn.closest(".opt")?.dataset.k;
      if ("strike" in btn.dataset) return strike(box, k);
      if ("choice" in btn.dataset) state.answers[key] = { ...a, choice: k, out: (a.out || []).filter((x) => x !== k) };
      else if ("show" in btn.dataset) state.answers[key] = { ...a, shown: true };
      else if ("mark" in btn.dataset) state.answers[key] = { ...a, ok: btn.dataset.mark === "1" };
      else if ("reset" in btn.dataset) delete state.answers[key];
      else return;
      save();
      redraw(box);
    });
    // Sağ tık (dokunmatikte uzun basma) şıkkı eler
    $("#quiz").addEventListener("contextmenu", (e) => {
      const opt = e.target.closest(".opt");
      if (!opt) return;
      e.preventDefault();
      strike(opt.closest(".question"), +opt.dataset.k);
    });
    $("#quiz").addEventListener("input", (e) => {
      const key = e.target.closest(".question").dataset.key;
      if (e.target.dataset.field === "note") state.notes[key] = e.target.value;
      else state.answers[key] = { ...state.answers[key], text: e.target.value };
      save();
    });

    $("#drawerBody").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if ("go" in b.dataset) { closeDrawer(); goTo(+b.dataset.go); }
      else if ("remove" in b.dataset) { delete state.words[b.dataset.remove]; save(); render(); openDrawer("words"); }
      else if ("study" in b.dataset) showCard(Object.entries(state.words).sort((x, y) => x[1].learned - y[1].learned), 0);
      else if ("export" in b.dataset) {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" }));
        link.download = "reader-at-work-yedek.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      }
    });
    $("#drawerBody").addEventListener("change", async (e) => {
      if (!e.target.matches("[data-import]")) return;
      try {
        const data = JSON.parse(await e.target.files[0].text());
        if (!isObj(data?.answers) || !isObj(data?.words)) throw new Error("biçim");
        if (!confirm("Mevcut kayıtların üzerine yazılsın mı?")) return;
        state = clean(data);
        index = Math.max(0, BOOK.findIndex((p) => p.pageNumber === state.page));
        save();
        render();
        closeDrawer();
      } catch {
        alert("Geçerli bir yedek dosyası değil.");
      }
    });

    document.addEventListener("click", (e) => { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".w")) closePopover(); });
    $("#text").addEventListener("scroll", closePopover, { passive: true });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closePopover(); closeDrawer(); return; }
      // Yazı yazarken ya da menü açıkken ok tuşları sayfa çevirmez
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches("input, textarea") || !$("#drawer").hidden) return;
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    });
  }

  if (!BOOK.length) {
    $("#text").textContent = "data/book.js içinde sayfa bulunamadı.";
    return;
  }
  bind();
  setTab("text");
  render();
})();

/* The screens: today, word books, phrasal verbs, grammar, reading, exams, own list, settings. */
(function () {
  "use strict";
  const App = window.App;
  const { $, $$, esc, clamp, trLower, shuffle, icon, save, today, main, screen, dock, button, vt, listen, topBar, words, go, refresh, swap, dialog, pages } = App;
  const S = () => App.state;

  /* ---------- Navigation ---------- */
  const NAV = [
    ["bugun", "Bugün", icon.home, "bugun", 1],
    ["yds", "YDS Kelimeleri", icon.net, "yds", 1, "Kelimeler"],
    ["temel", "1.500 Kelime", icon.cards, "temel"],
    ["phrasal", "Phrasal Verbs", icon.branch, "phrasal"],
    ["konular", "Konu Anlatımı", icon.bulb, "konular", 1, "Konular"],
    ["okuma", "Okuma", icon.book, "okuma"],
    ["denemeler", "Denemeler", icon.exam, "denemeler", 1],
    ["liste", "Kelimelerim", icon.star, "liste"],
    ["tumu", "Ayarlar", icon.all, "tumu", 1, "Tümü"],
  ];
  $(".nav").innerHTML =
    `<b class="brand">İngilizce Çalışma</b>` +
    NAV.map(([hash, text, ic, nav, onPhone, shortText]) => `<a href="#${hash}" data-nav="${nav}" class="${onPhone ? "" : "not-phone"}">${ic}<span class="${shortText ? "long" : ""}">${text}</span>${shortText ? `<span class="short">${shortText}</span>` : ""}</a>`).join("");

  const page = (html) => (main.innerHTML = `<div class="page">${html}</div>`);
  const bar = (f, label) => `<div class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(f * 100)}"><i style="transform:scaleX(${f})"></i></div>`;
  const row = (href, title, sub, ic = "", mark = icon.right) => `<a class="row" href="#${href}">${ic}<b>${title}</b><span>${sub}</span>${mark}</a>`;
  const tabs = (list, now) => `<nav class="tabs" aria-label="Görünüm">${list.map(([href, text]) => `<a href="#${href}" ${href === now ? 'aria-current="page"' : ""}>${text}</a>`).join("")}</nav>`;
  const norm = (s) => trLower(s).replace(/ı/g, "i");

  /* ---------- Answer checking (same keys and fields as before, so old answers still count) ---------- */
  const qKey = (p, si, qi, q) => {
    const dup = p.sections[si].items.filter((x) => x.id === q.id).length > 1;
    return dup ? `${p.num}/${si}/${q.id}#${qi}` : `${p.num}/${si}/${q.id}`;
  };
  const gKey = (t, qi) => `g/${t.id}/${qi}`;
  const pvKey = (qi) => `pv/${qi}`;
  const openKey = (q) => String(q.answer ?? q.answerText ?? "").trim();
  const hasKey = (q) => (q.type === "open" ? openKey(q) !== "" : Number.isInteger(q.answer));
  const normalize = (s) =>
    String(s ?? "").toLowerCase().replace(/[’‘']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/^(a|an|the) /, "");
  function openMatches(text, key) {
    const mine = normalize(text);
    if (!mine) return false;
    const un = key.replace(/[()]/g, " ");
    const cand = [key, un, ...un.split(/\s+\/\s+/), ...key.split(/\s+\/\s+/)];
    return [...cand, ...cand.map((v) => v.replace(/\([^)]*\)/g, " "))].map(normalize).filter(Boolean).includes(mine);
  }
  function evalResult(key, q) {
    const a = S().answers[key];
    if (!a) return null;
    if (typeof a.ok === "boolean") return a.ok;
    if (!hasKey(q)) return null;
    if (q.type !== "open") return a.checked && Number.isInteger(a.choice) ? a.choice === q.answer : null;
    return a.shown && String(a.text || "").trim() ? openMatches(a.text, openKey(q)) : null;
  }
  /* Shown or checked on screen. Counting progress needs a verdict, so lists use evalResult instead. */
  const isAnswered = (key) => {
    const a = S().answers[key];
    return !!a && (!!a.checked || !!a.shown || typeof a.ok === "boolean");
  };
  const optionText = (q, o) => {
    if (q.type === "tf") return /^T\b/.test(o) ? "True: cümle doğru" : /^F\b/.test(o) ? "False: cümle yanlış" : o;
    return q.events?.length ? o : o.replace(/^[a-eA-E][).]\s*/, "");
  };

  /* One question at a time. next: { text, go }. redraw repaints the same screen. */
  let striking = false;
  function question(host, key, q, next, redraw) {
    const a = S().answers[key] || {};
    const set = (patch) => {
      S().answers[key] = { ...a, ...patch };
      save();
      redraw();
    };
    const again = () => {
      delete S().answers[key];
      save();
      redraw();
    };
    const res = evalResult(key, q);
    const answered = isAnswered(key);
    const out = a.out || [];
    const note = S().notes[key] || "";
    const isEn = !/[çğışöüİ]/i.test(q.q);
    let html = `<div class="q-text" ${isEn ? 'lang="en"' : ""}>${isEn ? words(q.q) : esc(q.q)}</div>`;
    if (q.events?.length) {
      const seq = a.seq || [];
      html += `<p class="gloss">Olaylara oluş sırasıyla dokun.</p><div class="events">${q.events.map((ev) => `<button type="button" data-ev="${esc(ev.key)}" ${answered ? "disabled" : ""}><i>${seq.includes(ev.key) ? seq.indexOf(ev.key) + 1 : esc(ev.key)}</i><span lang="en">${esc(ev.text)}</span></button>`).join("")}</div>`;
    }
    if (q.type === "open")
      html += `<label class="field"><span>Cevabını yaz</span><textarea rows="2" data-text ${a.shown ? "readonly" : ""}>${esc(a.text || "")}</textarea></label>${a.shown && hasKey(q) ? `<p class="model"><b>Örnek cevap:</b> <span lang="en">${esc(openKey(q))}</span></p>` : ""}`;
    else
      html += `<div class="opts is-list">${q.options
        .map((o, i) => `<button type="button" data-v="${i}" ${answered ? "disabled" : ""} class="${out.includes(i) ? "is-out" : !answered && a.choice === i ? "is-draft" : ""}" data-is="${!answered ? "" : hasKey(q) ? (i === q.answer ? "ok" : i === a.choice ? "no" : "") : i === a.choice ? "mine" : ""}">${esc(optionText(q, o))}</button>`)
        .join("")}</div>${!answered && q.options[a.choice] && !q.events?.length ? `<p class="gloss">Çerçeveli seçeneği daha önce seçmiştin. Cevaplamak için birine dokun.</p>` : ""}`;
    html += `<div class="q-tools">${q.type !== "open" && !answered ? `<button type="button" class="quiet" data-strike aria-pressed="${striking}">${icon.x}${striking ? "Elemeyi bitir" : "Şık ele"}</button>` : ""}<details class="note" ${note ? "open" : ""}><summary>Not ekle</summary><textarea rows="2" data-note aria-label="Bu soru için notun">${esc(note)}</textarea></details></div>`;
    host.innerHTML = html;

    $("[data-note]", host).oninput = (e) => {
      if (e.target.value) S().notes[key] = e.target.value;
      else delete S().notes[key];
      save();
    };
    const typed = $("[data-text]", host);
    if (typed)
      typed.oninput = () => {
        S().answers[key] = { ...S().answers[key], text: typed.value };
        save();
      };
    $("[data-strike]", host) &&
      ($("[data-strike]", host).onclick = () => {
        striking = !striking;
        redraw();
      });
    const strike = (i) => set({ out: out.includes(i) ? out.filter((x) => x !== i) : [...out, i] });
    $$(".events button", host).forEach((b) => (b.onclick = () => {
      const seq = (a.seq || []).includes(b.dataset.ev) ? a.seq.filter((x) => x !== b.dataset.ev) : [...(a.seq || []), b.dataset.ev];
      const hit = q.options.findIndex((o) => o.replace(/^[ivx]+\)\s*/i, "").replace(/[\s.,]+/g, "") === seq.join(""));
      set(seq.length === q.events.length && hit >= 0 ? { seq, choice: hit, checked: true } : { seq });
    }));
    const opts = $(".opts", host);
    if (opts) {
      opts.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (striking) return strike(+b.dataset.v);
        set({ choice: +b.dataset.v, checked: true, out: out.filter((x) => x !== +b.dataset.v) });
      };
      opts.oncontextmenu = (e) => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        e.preventDefault();
        strike(+b.dataset.v);
      };
    }

    const nextBtn = button("next", next.text);
    const againBtn = button("again", "Tekrar dene", icon.back, "");
    const why = q.explanation ? esc(q.explanation) : "";
    if (!answered) {
      dock("", q.type === "open" ? button("skip", "Geç", "", "") + button("show", "Cevabı göster", "") : button("skip", "Bu soruyu geç", "", ""));
      if ($("#show")) $("#show").onclick = () => {
        const cur = S().answers[key] || {};
        S().answers[key] = { ...cur, shown: true };
        save();
        redraw();
      };
      $("#skip").onclick = next.go;
      return;
    }
    if (res === null || (q.type === "open" && res === false && typeof a.ok !== "boolean")) {
      dock(`<strong>${hasKey(q) ? "Cevabınla karşılaştır." : "Bu sorunun cevabı kitapta yok."}</strong>${why || "Sence doğru bildin mi?"}`, button("bad", "Bilemedim", icon.x, "") + button("good", "Bildim", icon.check));
      $("#good").onclick = () => set({ ok: true });
      $("#bad").onclick = () => set({ ok: false });
      return;
    }
    const right = q.type !== "open" && hasKey(q) ? `Doğrusu: ${esc(optionText(q, q.options[q.answer]))}` : "Bunu bir daha çalış.";
    dock(`<strong>${res ? "Doğru." : right}</strong>${why}`, againBtn + nextBtn, res ? "ok" : "no");
    $("#again").onclick = again;
    $("#next").onclick = next.go;
  }

  /* ---------- Bugün ---------- */
  pages.bugun = {
    nav: "bugun",
    needs: ["ydsvocab", "vocab"],
    render() {
      const s = S();
      const L = s.lesson;
      const half = App.isOpenLesson(L);
      const due = App.dueIds().length;
      const next = App.nextLesson(s.vocabBook);
      const count = next ? App.parts(next.unit)[next.part].filter((w) => !App.isLearned(w.id)).length : 0;
      const fresh = () => App.startLesson(s.vocabBook, next.unit, next.part);
      let t;
      if (half) t = ["Kaldığın yerden devam et.", `Yarım kalan ${L.kind === "new" ? "dersinde" : "hatırlama turunda"} ${L.ids.length} kelime var.`, "Devam et", () => go("ders")];
      else if (due) t = [`Önce ${Math.min(10, due)} kelimeyi hatırlayalım.`, "Bunları daha önce öğrendin. Kısa bir soru, unutmanı önler.", "Hatırlamaya başla", App.startReview];
      else if (!next) t = ["Bu kitaptaki bütün kelimeleri öğrendin.", "Zamanı gelen kelimeleri burada yeniden soracağım.", "Başka bir bölüm seç", () => go("tumu")];
      else if (s.doneDay === today()) t = ["Bugünkü dersini bitirdin.", "İstersen bir ders daha yap. Yarın öğrendiklerini yeniden soracağım.", "Bir ders daha yap", fresh];
      else t = [`Bugün ${count} kelime öğreneceksin.`, "Sarı düğmeye dokun. Gerisini adım adım göstereceğim.", "Derse başla", fresh];

      const stops = [];
      if (next) {
        const list = App.unitsOf(s.vocabBook);
        App.parts(next.unit).forEach((ws, i) => stops.push({ title: `Ders ${i + 1}`, sub: App.partDone(ws) ? "Bitti" : `${ws.filter((w) => !App.isLearned(w.id)).length} yeni kelime`, done: App.partDone(ws), now: i === next.part }));
        for (let i = list.indexOf(next.unit) + 1; stops.length < 5 && i < list.length; i++) stops.push({ title: `Ünite ${list[i].id}`, sub: `${list[i].words.length} kelime`, done: false });
      }
      const solved = Object.keys(s.answers).filter((k) => typeof s.answers[k].ok === "boolean" || s.answers[k].checked || (s.answers[k].shown && s.answers[k].text?.trim()));
      const exams = Object.values(s.ydsAnswers).reduce((n, m) => n + Object.keys(m).length, 0);
      const learned = new Set([...Object.keys(s.vocabSrs), ...Object.keys(s.vocabLearned)]).size;
      const told = (n, text, zero) => (n ? `${n} ${text}` : zero);
      const inBook = next ? `<p class="unit-line">${App.BOOKS[s.vocabBook].label}, Ünite ${next.unit.id}. ${learned ? `Şimdiye kadar ${learned} kelime öğrendin.` : ""}</p>` : "";
      page(`<h1 class="hero">${t[0]}</h1><p class="lead">${t[1]}</p>${button("go", t[2], icon.right, "primary big")}
        ${stops.length ? `<div class="path"></div>${inBook}` : ""}
        <section class="rows"><h2>Başka bir şey çalış</h2>
        ${row("yds", "YDS Kelimeleri", "Ünite seç, haritada gez, kelime ara.", icon.net)}
        ${row("temel", "1.500 Kelime", "Her sınavda işine yarayan temel kelimeler.", icon.cards)}
        ${row("phrasal", "Phrasal Verbs", "Küçük bir kelime, fiilin anlamını nasıl değiştirir?", icon.branch)}
        ${row("konular", "Konu Anlatımı", told(solved.filter((k) => k.startsWith("g/")).length, "konu sorusu çözdün.", "Bir kuralı adım adım öğren."), icon.bulb)}
        ${row("okuma", "Okuma", told(solved.filter((k) => /^\d/.test(k)).length, "okuma sorusu çözdün.", "Kısa bir metin oku, sorularını cevapla."), icon.book)}
        ${row("denemeler", "Denemeler", told(exams, "sınav sorusu çözdün.", "Gerçek YDS soruları çöz."), icon.exam)}
        ${row("liste", "Kelimelerim", told(Object.keys(s.words).length, "kelime kaydettin.", "Metinlerden kaydettiğin kelimeler."), icon.star)}</section>`);
      $("#go").onclick = t[3];
      if (stops.length) App.HomePath($(".path"), stops, s.justDone, t[3]);
      delete s.justDone;
    },
  };

  /* ---------- Word books ---------- */
  const bookTabs = (book, now) => tabs(book === "vocab" ? [["temel", "Üniteler"], ["temel/ara", "Ara"]] : [["yds", "Üniteler"], ["yds/harita", "Harita"], ["yds/ara", "Ara"]], now);
  const unitFill = (u) => u.words.filter((w) => App.isLearned(w.id)).length / (u.words.length || 1);

  function bookPage(book, view) {
    const home = App.BOOKS[book].page;
    if (view === "ara") return searchPage(book);
    if (view === "harita" && book === "ydsvocab") return netPage();
    document.body.classList.remove("is-fixed");
    const units = App.unitsOf(book);
    const now = App.nextLesson(book)?.unit;
    const groups = [...new Set(units.map((u) => u.section))].map((name) => ({ name, units: units.filter((u) => u.section === name) }));
    const total = units.reduce((n, u) => n + u.words.length, 0);
    const learned = units.reduce((n, u) => n + u.words.filter((w) => App.isLearned(w.id)).length, 0);
    page(`${bookTabs(book, home)}<h1 class="title">${App.BOOKS[book].label}</h1><p class="lead">${total.toLocaleString("tr")} kelimeden ${learned.toLocaleString("tr")} tanesini öğrendin. Bir durağa dokun ya da kaldığın yerden sürdür.</p>
      ${now ? button("go", `Ünite ${now.id} ile devam et`) : ""}
      ${groups.map((g, i) => `<section class="line-group"><h2>${esc(g.name)}</h2><p>${g.units.length} ünite</p><div class="line" data-g="${i}"></div></section>`).join("")}`);
    if (now) $("#go").onclick = () => go(`unite/${book}/${now.id}`);
    groups.forEach((g, i) => App.Line($(`[data-g="${i}"]`), g.units.map((u) => ({ id: u.id, label: u.id, title: `Ünite ${u.id}, ${Math.round(unitFill(u) * u.words.length)} / ${u.words.length} kelime öğrenildi`, fill: unitFill(u), now: u === now })), (id) => go(`unite/${book}/${id}`)));
  }
  pages.yds = { nav: "yds", needs: ["ydsvocab", "vocab"], render: (view) => bookPage("ydsvocab", view) };
  pages.temel = { nav: "temel", needs: ["vocab", "ydsvocab"], render: (view) => bookPage("vocab", view) };

  const keyOf = (w) => App.enOf(w).toLowerCase();
  function toggleSaved(key, meaning) {
    if (S().words[key]) delete S().words[key];
    else S().words[key] = { meaning, learned: false };
    save();
  }
  function toggleLearned(w) {
    if (App.isLearned(w.id)) {
      delete S().vocabSrs[w.id];
      delete S().vocabLearned[w.id];
    } else S().vocabLearned[w.id] = true;
    save();
  }
  const learnBtn = (w) => `<button type="button" class="toggle" data-learn="${w.id}" aria-pressed="${App.isLearned(w.id)}">${App.isLearned(w.id) ? `${icon.check}Öğrendim` : "Öğrendim"}</button>`;
  const saveBtn = (key, meaning) => `<button type="button" class="toggle" data-keep="${esc(key)}" data-meaning="${esc(meaning)}" aria-pressed="${!!S().words[key]}">${S().words[key] ? `${icon.check}Listemde` : "Listeme ekle"}</button>`;
  /* These two toggles appear on many screens, so one listener serves them all. */
  document.addEventListener("click", (e) => {
    const l = e.target.closest("[data-learn]");
    const k = e.target.closest("[data-keep][data-meaning]");
    if (l) {
      const w = App.wordById(l.dataset.learn);
      toggleLearned(w);
      l.outerHTML = learnBtn(w);
      $(`[data-learn="${w.id}"]`)?.focus();
    }
    if (k) {
      toggleSaved(k.dataset.keep, k.dataset.meaning);
      const key = k.dataset.keep;
      k.outerHTML = saveBtn(key, k.dataset.meaning);
      $(`[data-keep="${CSS.escape(key)}"]`)?.focus();
    }
  });

  pages.unite = {
    nav: "yds",
    needs: ["ydsvocab", "vocab"],
    render(book, id) {
      const units = App.unitsOf(book);
      const u = units.find((x) => x.id === +id);
      if (!u) return go("bugun");
      pages.unite.nav = App.BOOKS[book].page;
      const list = App.parts(u);
      const now = list.findIndex((ws) => !App.partDone(ws));
      page(`<a class="back" href="#${App.BOOKS[book].page}">${icon.left}Bütün üniteler</a><h1 class="title">Ünite ${u.id}</h1><p class="lead">${u.words.length} kelime, ${list.length} kısa ders. Sırayla ilerle.</p>
        <div class="lesson-list">${list.map((ws, i) => `<button type="button" class="lesson ${i === now ? "is-now" : ""}" data-part="${i}"><i>${App.partDone(ws) ? icon.check : i + 1}</i><span><b>Ders ${i + 1}</b><br><span lang="en">${ws.map((w) => esc(App.enOf(w))).join(", ")}</span></span><em>${App.partDone(ws) ? "Yeniden yap" : i === now ? "Başla" : "Sırada"}</em></button>`).join("")}</div>
        <section class="rows"><h2>Kelimeler</h2><ul class="word-list">${u.words.map((w) => `<li><button type="button" class="word-open" data-open="${w.id}"><b lang="en">${esc(App.enOf(w))}</b><span>${esc(App.shortTr(w))}</span></button><div>${learnBtn(w)}</div></li>`).join("")}</ul>
        <div class="acts is-left">${button("practice", "Bu üniteden soru sor", icon.right, "")}${u.id > 1 ? button("prev", "Önceki ünite", icon.left, "") : ""}${u.id < units.length ? button("nextU", "Sonraki ünite", icon.right, "") : ""}</div></section>`);
      $$("[data-part]").forEach((b) => (b.onclick = () => App.startLesson(book, u, +b.dataset.part)));
      $("#practice").onclick = () => App.startPractice(u.words);
      if ($("#prev")) $("#prev").onclick = () => go(`unite/${book}/${u.id - 1}`);
      if ($("#nextU")) $("#nextU").onclick = () => go(`unite/${book}/${u.id + 1}`);
      $$("[data-open]").forEach((b) => (b.onclick = () => wordSheet(App.wordById(b.dataset.open))));
    },
  };

  function wordSheet(w) {
    const near = App.neighbours(w).length;
    const d = dialog(`<span lang="en">${esc(App.enOf(w))}</span>`, `<div class="word-sheet">${App.cardBack(w).replace(/^<p class="en".*?<\/p>/, "").replace("<details>", "<details open>")}</div><div class="acts">${listen(App.enOf(w))}${learnBtn(w)}${saveBtn(keyOf(w), App.shortTr(w))}${near ? `<button type="button" class="toggle" data-net>Haritada gör</button>` : ""}</div>`);
    if (near)
      $("[data-net]", d).onclick = () => {
        d.close();
        S().mapWord = String(w.id);
        save();
        go("yds/harita");
      };
  }

  function searchPage(book) {
    document.body.classList.remove("is-fixed");
    page(`${bookTabs(book, `${App.BOOKS[book].page}/ara`)}<h1 class="title">Hangi kelimeyi arıyorsun?</h1><label class="field"><span>İngilizce ya da Türkçe yaz</span><input type="search" id="find" autocomplete="off" spellcheck="false"></label><ul class="word-list" id="hits" aria-live="polite"></ul>`);
    const all = App.unitsOf(book).flatMap((u) => u.words.map((w) => ({ w, u: u.id, en: App.enOf(w).toLowerCase(), tr: norm(App.trOf(w)) })));
    $("#find").oninput = (e) => {
      const q = e.target.value.trim();
      const en = q.toLowerCase();
      const tr = norm(q);
      const score = (x) => (x.en === en ? 0 : x.en.startsWith(en) ? 1 : x.tr.startsWith(tr) ? 2 : x.en.includes(en) ? 3 : x.tr.includes(tr) ? 4 : 9);
      const hits = q.length < 2 ? [] : all.map((x) => [score(x), x]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 25);
      $("#hits").innerHTML = hits.map(([, { w, u }]) => `<li><button type="button" class="word-open" data-open="${w.id}"><b lang="en">${esc(App.enOf(w))}</b><span>${esc(App.shortTr(w))}</span></button><div>Ünite ${u}</div></li>`).join("") || (q.length < 2 ? "" : `<li>“${esc(q)}” bu kitapta yok. Yazımını kontrol et ya da başka bir kelime dene.</li>`);
    };
    $("#hits").onclick = (e) => {
      const b = e.target.closest("[data-open]");
      if (b) wordSheet(App.wordById(b.dataset.open));
    };
    $("#find").focus({ preventScroll: true });
  }

  let trail = [];
  function netPage() {
    document.body.classList.add("is-fixed");
    const w = App.wordById(S().mapWord) || App.findWord(S().mapWord) || App.findWord("avoid");
    const from = trail[trail.length - 1];
    const near = [...App.neighbours(w)].sort((a, b) => (String(b.w.id) === from) - (String(a.w.id) === from));
    main.innerHTML = `<div class="tools">${bookTabs("ydsvocab", "yds/harita")}<div class="tools-end">${listen(App.enOf(w))}<button type="button" class="quiet" id="netBack" ${from ? "" : "disabled"}>${icon.back}Geri</button></div></div><h1 class="task">Bir kelimeye dokun, ortaya gelsin.</h1><div class="stage"><div class="net"></div></div><div class="dock"></div>`;
    const jump = (id, back) => {
      if (!back) trail.push(String(w.id));
      S().mapWord = String(id);
      save();
      refresh();
    };
    App.Net($(".net"), { en: App.enOf(w), tr: App.shortTr(w), name: `w${w.id}` }, near.map((n) => ({ id: n.w.id, en: App.enOf(n.w), tr: App.shortTr(n.w), opposite: n.opposite, name: `w${n.w.id}` })), (n) => jump(n.id));
    $("#netBack").onclick = () => jump(trail.pop(), true);
    dock("", button("about", "Bu kelimeyi aç", icon.cards, "") + button("lucky", "Başka kelime getir"));
    $("#about").onclick = () => wordSheet(w);
    $("#lucky").onclick = () => {
      const pool = App.unitsOf("ydsvocab").slice(0, 79).flatMap((u) => u.words);
      let m = w;
      for (let i = 0; i < 200 && (m === w || App.neighbours(m).length < 3); i++) m = pool[Math.floor(Math.random() * pool.length)];
      trail = [];
      jump(m.id, true);
    };
  }

  /* ---------- Phrasal verbs ---------- */
  const PV = () => window.PHRASAL_VERBS;
  const pvItems = () => PV().groups.flatMap((g) => g.items.map((it) => ({ ...it, video: g.videoId })));
  const pvVerbs = () => {
    const m = new Map();
    pvItems().forEach((it) => {
      const v = it.pv.split(" ")[0].toLowerCase();
      if (!m.has(v)) m.set(v, []);
      m.get(v).push(it);
    });
    return [...m].sort((a, b) => b[1].length - a[1].length);
  };
  const PV_TABS = [["phrasal", "Ağ"], ["phrasal/liste", "Liste"], ["phrasal/edatlar", "Edatlar"], ["phrasal/sorular", "Sorular"]];
  const firstMeaning = (tr) => tr.split(/[,;/]/)[0].replace(/\([^)]*\)/g, "").trim() || tr;
  function pvSheet(it) {
    dialog(`<span lang="en">${esc(it.pv)}</span>`, `<p class="meaning">${esc(it.tr)}</p><p>${esc(it.logic)}</p><p class="example"><span lang="en">${esc(it.ex)}</span><small>${esc(it.exTr)}</small></p><div class="acts">${listen(it.pv)}${saveBtn(it.pv.toLowerCase(), it.tr)}<a class="toggle" href="https://www.youtube.com/watch?v=${encodeURIComponent(it.video)}" target="_blank" rel="noopener">${icon.play}Videosu</a></div>`);
  }
  pages.phrasal = {
    nav: "phrasal",
    needs: ["phrasal"],
    render(view = "ag", arg) {
      document.body.classList.toggle("is-fixed", view === "ag" || view === "sorular");
      if (view === "liste") return pvList();
      if (view === "edatlar") {
        page(`${tabs(PV_TABS, "phrasal/edatlar")}<h1 class="title">Sondaki küçük kelime ipucudur.</h1><p class="lead">Aynı edat farklı fiillere benzer bir anlam katar. Önce bunları tanı, çoğu anlamı kendin çıkarırsın.</p><div class="hints">${PV().particles.map((p) => `<article><h2 lang="en">${esc(p.particle)}</h2><p><b>${esc(p.coreIdea)}</b></p><p>${esc(p.metaphor)}</p><p lang="en">${esc(p.examples.join(", "))}</p></article>`).join("")}</div>`);
        return;
      }
      if (view === "sorular") return pvQuiz();
      const verbs = pvVerbs();
      const at = Math.max(0, verbs.findIndex(([v]) => v === arg));
      const [verb, all] = verbs[at];
      const size = App.narrow() ? 4 : 6;
      const pagesN = Math.ceil(all.length / size);
      const pageNo = (S().steps[`pv-${verb}`] || 0) % pagesN;
      const shown = all.slice(pageNo * size, (pageNo + 1) * size);
      main.innerHTML = `<div class="tools">${tabs(PV_TABS, "phrasal")}<label class="picker"><span>Fiil</span><select id="verb">${verbs.map(([v, l]) => `<option value="${v}" ${v === verb ? "selected" : ""}>${v} (${l.length})</option>`).join("")}</select></label></div><h1 class="task">Yanına gelen kelime anlamı değiştirir. Birine dokun.</h1><div class="stage"><div class="net"></div></div><div class="dock"></div>`;
      App.Net($(".net"), { en: verb, tr: `${all.length} kullanım`, name: "verb" }, shown.map((it) => ({ it, en: it.pv, tr: firstMeaning(it.tr), label: "" })), (n) => pvSheet(n.it));
      dock(pagesN > 1 ? `${all.length} kullanımdan ${pageNo * size + 1}–${pageNo * size + shown.length} arası` : "", (pagesN > 1 ? button("rest", "Diğerlerini göster", "", "") : "") + button("nextVerb", "Sıradaki fiil"));
      $("#verb").onchange = (e) => go(`phrasal/ag/${e.target.value}`);
      if ($("#rest"))
        $("#rest").onclick = () => {
          S().steps[`pv-${verb}`] = pageNo + 1;
          save();
          refresh();
        };
      $("#nextVerb").onclick = () => go(`phrasal/ag/${verbs[(at + 1) % verbs.length][0]}`);
    },
  };
  function pvList() {
    page(`${tabs(PV_TABS, "phrasal/liste")}<h1 class="title">Bütün phrasal verb listesi</h1><label class="field"><span>İngilizce ya da Türkçe ara</span><input type="search" id="find" autocomplete="off" spellcheck="false"></label><ul class="word-list" id="hits"></ul>`);
    const all = pvItems();
    const show = (q = "") => {
      const k = norm(q.trim());
      const hits = all.filter((it) => !k || norm(`${it.pv} ${it.tr} ${it.logic} ${it.ex}`).includes(k));
      $("#hits").innerHTML = hits.map((it) => `<li><button type="button" class="word-open" data-i="${all.indexOf(it)}"><b lang="en">${esc(it.pv)}</b><span>${esc(it.tr)}</span></button><div>${saveBtn(it.pv.toLowerCase(), it.tr)}</div></li>`).join("") || `<li>“${esc(q)}” listede yok. Başka bir kelime dene.</li>`;
    };
    $("#find").oninput = (e) => show(e.target.value);
    $("#hits").onclick = (e) => {
      const b = e.target.closest("[data-i]");
      if (b) pvSheet(all[+b.dataset.i]);
    };
    show();
  }
  function pvQuiz() {
    const qs = PV().questions;
    const at = clamp(S().steps.pvq || 0, 0, qs.length - 1);
    const move = (i) => {
      S().steps.pvq = i >= qs.length ? 0 : Math.max(0, i);
      striking = false;
      save();
      if (i >= qs.length) go("phrasal");
      else refresh();
    };
    screen({ top: `<div class="tools">${tabs(PV_TABS, "phrasal/sorular")}</div>${bar(at / qs.length, "Sorulardaki ilerlemen")}`, task: "Boşluğa uyan seçeneğe dokun.", stage: `<div class="q"></div>` });
    question($(".q"), pvKey(at), qs[at], { text: at < qs.length - 1 ? "Sonraki soru" : "Soruları bitir", go: () => move(at + 1) }, refresh);
  }

  /* ---------- Grammar ---------- */
  const GROUPS = [
    ["Temel yapılar", "Kişiler, 'to be', sayılar, saatler, sahiplik.", 1, 18],
    ["Temel zamanlar", "Şimdiki, geniş, geçmiş ve gelecek zaman.", 19, 33],
    ["Kipler ve karşılaştırma", "Can, must, should. Much, many. Daha iyi, en iyi.", 34, 50],
    ["Perfect zamanlar ve zarflar", "Have done, had done. Zarflar ve zamirler.", 51, 65],
    ["Koşul ve edilgen", "'If' cümleleri, 'wish', was done. Who, which, that.", 66, 85],
    ["Dolaylı anlatım ve bağlaçlar", "Söylenen sözü aktarmak, cümleleri bağlamak.", 86, 102],
  ];
  const topicState = (t) => {
    const done = t.questions.filter((q, i) => evalResult(gKey(t, i), q) !== null).length;
    return { done, total: t.questions.length, full: done === t.questions.length };
  };
  pages.konular = {
    nav: "konular",
    needs: ["grammar"],
    render() {
      const all = window.GRAMMAR;
      const next = all.find((t) => !topicState(t).full && t.id >= S().grammarId) || all.find((t) => !topicState(t).full) || all[0];
      page(`<h1 class="title">Konu Anlatımı</h1><p class="lead">${all.length} konu, kolaydan zora sıralı. Nereden başlayacağını bilmiyorsan sarı düğmeye dokun.</p>${button("go", `${next.id}. konuyu aç`)}<p class="unit-line">${esc(next.title)}</p>
        <label class="field"><span>Konu ara</span><input type="search" id="find" autocomplete="off"></label><div id="groups"></div>`);
      $("#go").onclick = () => go(`konu/${next.id}`);
      const show = (q = "") => {
        const k = norm(q.trim());
        $("#groups").innerHTML =
          GROUPS.map(([name, desc, from, to], gi) => {
            const list = all.filter((t) => t.id >= from && t.id <= to);
            const hits = k ? list.filter((t) => norm(`${t.id} ${t.title}`).includes(k)) : list;
            if (!hits.length) return "";
            const full = list.filter((t) => topicState(t).full).length;
            const open = k || (next.id >= from && next.id <= to);
            return `<details class="group" ${open ? "open" : ""}><summary><i>${full === list.length ? icon.check : gi + 1}</i><span><b>${name}</b><br>${desc}</span><em>${full} / ${list.length} bitti</em></summary><ul>${hits
              .map((t) => {
                const s = topicState(t);
                return `<li><a class="row is-slim" href="#konu/${t.id}"><b>${t.id}. ${esc(t.title)}</b><span>${S().grammarBookmarks[t.id] ? "Yer imli. " : ""}${s.full ? "Bitti" : s.done ? `${s.done} / ${s.total} soru` : ""}</span>${s.full ? icon.check : icon.right}</a></li>`;
              })
              .join("")}</ul></details>`;
          }).join("") || `<p class="lead">“${esc(q)}” adında bir konu yok. Başka bir kelime dene.</p>`;
      };
      $("#find").oninput = (e) => show(e.target.value);
      show();
    },
  };

  /* Long paragraphs are shown one sentence per line, which is far easier to follow. */
  const sentences = (text) => text.split(/(?<=[.!?]['")]?)\s+(?=['"(]?[A-ZÇĞİÖŞÜ0-9(])/).map((s) => `<p>${esc(s)}</p>`).join("");
  function flipCards(t) {
    const h = t.table?.headers || [];
    return (t.table?.rows || []).slice(0, 4).map((r) => ({ front: r[0], back: r.slice(1).map((c, i) => (c ? `<span><b>${esc(h[i + 1] || "")}:</b> ${esc(c)}</span>` : "")).join("") }));
  }
  function topicSteps(t) {
    const steps = t.logic.map((p, i) => ({ task: i ? "Püf noktası" : t.title, html: `<div class="prose">${sentences(p)}</div>${i ? "" : `<a class="toggle" href="https://www.youtube.com/watch?v=${encodeURIComponent(t.videoId)}" target="_blank" rel="noopener">${icon.play}Kaynak videoyu izle</a>${t.mergedTips?.length ? `<p class="gloss">Bu konuya eklenen ipuçları: ${esc(t.mergedTips.join(", "))}</p>` : ""}`}`, next: "Anladım, devam et" }));
    if (t.table) {
      steps.push({ task: "Karta dokun, arkasını gör.", cards: true, html: `<div class="flips">${flipCards(t).map((c) => `<button type="button" class="flip" aria-pressed="false"><span class="flip-front">${esc(c.front)}</span><span class="flip-back" hidden>${c.back}</span></button>`).join("")}</div>`, next: "Hepsini bir arada gör" });
      steps.push({ task: "Hepsi bir arada", html: `<div class="table-box"><table><thead><tr>${t.table.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.table.rows.map((r) => `<tr>${r.map((c, i) => `<td data-h="${esc(t.table.headers[i] || "")}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`, next: "Örneklere geç" });
    }
    if (t.examples?.length) steps.push({ task: "Örnekleri oku. Bilmediğin kelimeye dokun.", html: `<ul class="examples">${t.examples.map((x) => `<li><p class="ex-en" lang="en">${words(x.en)}</p><p>${esc(x.tr)}</p><small>${esc(x.why)}</small></li>`).join("")}</ul>`, next: "Sık yapılan yanlışlara geç" });
    if (t.mistakes?.length) steps.push({ task: "Bu yanlışları yapma.", html: `<ul class="mistakes">${t.mistakes.map((m) => `<li><p class="is-no">${icon.x}<span><span class="tag">Yanlış:</span> ${esc(m.wrong)}</span></p><p class="is-ok">${icon.check}<span><span class="tag">Doğru:</span> ${esc(m.right)}</span></p><small>${esc(m.why)}</small></li>`).join("")}</ul>`, next: "Sorulara geç" });
    t.questions.forEach((q, i) => steps.push({ task: `Soru ${i + 1} / ${t.questions.length}`, q, i }));
    return steps;
  }
  pages.konu = {
    nav: "konular",
    focus: true,
    fixed: true,
    needs: ["grammar"],
    render(id) {
      const all = window.GRAMMAR;
      const t = all.find((x) => x.id === +id) || all[0];
      const steps = topicSteps(t);
      const key = `g${t.id}`;
      const n = clamp(S().steps[key] || 0, 0, steps.length);
      S().grammarId = t.id;
      const move = (to) => {
        S().steps[key] = to;
        striking = false;
        save();
        refresh();
      };
      const marked = !!S().grammarBookmarks[t.id];
      const top = topBar(bar(n / steps.length, "Konudaki ilerlemen"), n > 0).replace(`${icon.back}Geri al`, `${icon.left}Geri`);
      const s = steps[n];
      if (!s) {
        const next = all[all.indexOf(t) + 1];
        const right = t.questions.filter((q, i) => evalResult(gKey(t, i), q) === true).length;
        screen({ top, task: "Bu konuyu bitirdin.", stage: `<p class="meaning">${esc(t.title)}</p><p class="gloss">${t.questions.length} sorudan ${right} tanesini bildin.</p>` });
        dock("", button("redo", "Baştan oku", icon.back, "") + (next ? button("next", "Sonraki konuya geç") : button("next", "Konulara dön")));
        $("#redo").onclick = () => move(0);
        $("#next").onclick = () => {
          S().steps[key] = 0;
          save();
          go(next ? `konu/${next.id}` : "konular");
        };
      } else if (s.q) {
        screen({ top, task: s.task, stage: `<div class="q"></div>`, cls: "is-top" });
        question($(".q"), gKey(t, s.i), s.q, { text: s.i < t.questions.length - 1 ? "Sonraki soru" : "Konuyu bitir", go: () => move(n + 1) }, refresh);
      } else {
        screen({ top, task: esc(s.task), stage: s.html });
        dock("", (n ? "" : button("mark", marked ? "Yer imini kaldır" : "Yer imi koy", icon.star, "")) + button("next", s.next));
        $("#next").onclick = () => move(n + 1);
        if ($("#mark"))
          $("#mark").onclick = () => {
            if (marked) delete S().grammarBookmarks[t.id];
            else S().grammarBookmarks[t.id] = true;
            save();
            refresh();
          };
        $$(".flip").forEach((b) => (b.onclick = () => {
          const on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", on);
          $(".flip-front", b).hidden = on;
          $(".flip-back", b).hidden = !on;
        }));
      }
      $("#quit").onclick = () => go("konular");
      $("#undo").onclick = () => n && move(n - 1);
    },
  };

  /* ---------- Reading ---------- */
  const BOOK = () => (window.BOOK_READY ||= window.BOOK.filter((p) => p.sections?.some((s) => s.items?.length)).sort((a, b) => a.num - b.num));
  const itemsOf = (p) => p.sections.flatMap((s, si) => s.items.map((q, qi) => ({ key: qKey(p, si, qi, q), q, head: s.instruction || "" })));
  const readState = (p) => {
    const list = itemsOf(p);
    return { done: list.filter((i) => evalResult(i.key, i.q) !== null).length, total: list.length };
  };
  pages.okuma = {
    nav: "okuma",
    needs: ["book"],
    render() {
      const all = BOOK();
      const now = all.find((p) => p.num === S().num) || all[0];
      let marksOnly = false;
      page(`<h1 class="title">Okuma</h1><p class="lead">${all.length} kısa metin, kolaydan zora sıralı. Oku, bilmediğin kelimeye dokun, sonra sorularını çöz.</p>${button("go", `${now.num}. metni aç`)}<p class="unit-line" lang="en">${esc(now.title)}</p>
        <label class="field"><span>Metin ara</span><input type="search" id="find" autocomplete="off"></label><button type="button" class="toggle" id="marks" aria-pressed="false">Yalnız yer imlerim</button><div id="groups"></div>`);
      $("#go").onclick = () => go(`metin/${now.num}`);
      const show = () => {
        const q = $("#find").value.trim();
        const k = norm(q);
        $("#groups").innerHTML =
          [...new Set(all.map((p) => p.chapter))]
            .map((ch) => {
              const list = all.filter((p) => p.chapter === ch);
              const hits = list.filter((p) => (!k || norm(`${p.num} ${p.title}`).includes(k)) && (!marksOnly || S().bookmarks[p.num]));
              if (!hits.length) return "";
              const full = list.filter((p) => readState(p).done === readState(p).total).length;
              return `<details class="group" ${k || marksOnly || list.includes(now) ? "open" : ""}><summary><i>${full === list.length ? icon.check : icon.book}</i><span><b>${esc(ch.replace("Texts", "Metin"))}</b></span><em>${full} / ${list.length} bitti</em></summary><ul>${hits
                .map((p) => {
                  const s = readState(p);
                  return `<li><a class="row is-slim" href="#metin/${p.num}"><b lang="en">${p.num}. ${esc(p.title)}</b><span>${S().bookmarks[p.num] ? "Yer imli. " : ""}${s.done === s.total ? "Bitti" : s.done ? `${s.done} / ${s.total} soru` : ""}</span>${s.done === s.total ? icon.check : icon.right}</a></li>`;
                })
                .join("")}</ul></details>`;
            })
            .join("") || `<p class="lead">${marksOnly ? "Henüz yer imi koymadın. Bir metni açıp “Yer imi koy”a dokun." : `“${esc(q)}” adında bir metin yok. Başka bir kelime dene.`}</p>`;
      };
      $("#find").oninput = show;
      $("#marks").onclick = (e) => {
        marksOnly = !marksOnly;
        e.currentTarget.setAttribute("aria-pressed", marksOnly);
        show();
      };
      show();
    },
  };
  let readingQuestions = false;
  let lastText = null;
  pages.metin = {
    nav: "okuma",
    focus: true,
    fixed: true,
    needs: ["book"],
    render(num) {
      const all = BOOK();
      const p = all.find((x) => x.num === +num) || all[0];
      if (lastText !== p.num) readingQuestions = false;
      lastText = p.num;
      S().num = p.num;
      const list = itemsOf(p);
      const key = `r${p.num}`;
      const firstOpen = list.findIndex((i) => evalResult(i.key, i.q) === null);
      const at = clamp(S().steps[key] ?? Math.max(0, firstOpen), 0, list.length - 1);
      /* Pin the question, or answering it would jump straight to the next open one. */
      S().steps[key] = at;
      const next = all[all.indexOf(p) + 1];
      const marked = !!S().bookmarks[p.num];
      const notes = p.footnotes || [];
      App.noteFor = (w) => notes.find((f) => f.word.toLowerCase() === w)?.meaning || "";
      const scroll = $(".read-text")?.dataset.num === String(p.num) ? $(".read-text").scrollTop : 0;
      main.innerHTML = `<div class="top"><button type="button" class="quiet" id="quit">${icon.x}Çık</button>${bar(readState(p).done / list.length, "Bu metindeki ilerlemen")}<button type="button" class="quiet" id="mark" aria-pressed="${marked}">${icon.star}${marked ? "Yer imli" : "Yer imi koy"}</button></div>
        <div class="read ${readingQuestions ? "shows-q" : ""}"><article class="read-text" data-num="${p.num}" data-notes lang="en" tabindex="0" aria-label="Metin"><h1>${esc(p.title)}</h1>${p.paragraphs.map((x) => `<p>${words(x)}</p>`).join("")}${notes.length ? `<ol class="foot">${notes.map((f) => `<li><b>${esc(f.word)}</b>: ${esc(f.meaning)}</li>`).join("")}</ol>` : ""}</article>
        <section class="read-q" aria-label="Sorular"><p class="q-head"><b>Soru ${at + 1} / ${list.length}</b>${list[at].head ? `<br><span lang="en">${esc(list[at].head)}</span>` : ""}</p><div class="q"></div></section></div><div class="dock"></div>`;
      $(".read-text").scrollTop = scroll;
      const move = (i) => {
        striking = false;
        S().steps[key] = i;
        save();
        refresh();
      };
      const finish = () => {
        delete S().steps[key];
        save();
        go(next ? `metin/${next.num}` : "okuma");
      };
      question($(".q"), list[at].key, list[at].q, at < list.length - 1 ? { text: "Sonraki soru", go: () => move(at + 1) } : { text: next ? "Sonraki metne geç" : "Metinlere dön", go: finish }, refresh);
      const extra = document.createElement("div");
      extra.className = "read-acts";
      extra.innerHTML = `${at ? `<button type="button" class="quiet" id="prevQ">${icon.left}Önceki soru</button>` : ""}<button type="button" class="quiet only-narrow" id="toText">${icon.book}Metne dön</button>`;
      $(".read-q").append(extra);
      if ($("#prevQ")) $("#prevQ").onclick = () => move(at - 1);
      $("#toText").onclick = () => {
        readingQuestions = false;
        refresh();
      };
      if (!readingQuestions && innerWidth <= 960) {
        dock("Bilmediğin kelimeye dokun.", button("toQ", "Soruları çöz"));
        $("#toQ").onclick = () => {
          readingQuestions = true;
          refresh();
        };
      }
      $("#mark").onclick = () => {
        if (marked) delete S().bookmarks[p.num];
        else S().bookmarks[p.num] = true;
        save();
        refresh();
      };
      $("#quit").onclick = () => go("okuma");
      save();
    },
  };

  /* ---------- Exams ---------- */
  const answersOf = (ex) => (S().ydsAnswers[ex.id] ||= {});
  const examState = (ex) => {
    const a = answersOf(ex);
    const keys = Object.keys(a).filter((i) => ex.questions[i]);
    return { done: keys.length, right: keys.filter((i) => a[i] === ex.questions[i].correct).length, total: ex.questions.length };
  };
  const firstBlank = (ex) => Math.max(0, ex.questions.findIndex((_, i) => !Number.isInteger(answersOf(ex)[i])));
  pages.denemeler = {
    nav: "denemeler",
    needs: ["yds"],
    render() {
      const all = window.YDS.exams;
      const now = all.find((e) => e.id === S().ydsExamId) || all[0];
      const s = examState(now);
      page(`<h1 class="title">Denemeler</h1><p class="lead">${all.length} gerçek YDS sınavı. Sorular tek tek gelir; cevabı hemen görürsün.</p>${button("go", s.done ? `${now.code} sınavına devam et` : `${now.code} sınavına başla`)}
        <section class="rows"><h2>Bütün sınavlar</h2>${all.map((e) => {
          const x = examState(e);
          return row(`deneme/${e.id}`, esc(e.code), x.done ? `${x.done} / ${x.total} soru, ${x.right} doğru` : `${esc(e.date)}, ${x.total} soru`, icon.exam, x.done === x.total ? icon.check : icon.right);
        }).join("")}</section>`);
      $("#go").onclick = () => go(`deneme/${now.id}`);
    },
  };
  const EXAM_TASK = {
    "Kelime Bilgisi": "Boşluğa uyan kelimeye dokun.",
    "Dilbilgisi & Bağlaç": "Boşluğa uyan seçeneğe dokun.",
    "Cümle Tamamlama": "Cümleyi doğru tamamlayan seçeneği bul.",
    Çeviri: "Doğru çeviriyi bul.",
    "Okuma Parçası": "Parçayı oku, soruyu cevapla.",
    "Diyalog Tamamlama": "Konuşmadaki boşluğu doldur.",
    "Yakın Anlam": "Aynı anlama gelen cümleyi bul.",
    "Paragraf Tamamlama": "Paragraftaki boşluğu doldur.",
    "Anlam Bütünlüğü": "Anlamı bozan cümleyi bul.",
  };
  const struck = {};
  pages.deneme = {
    nav: "denemeler",
    focus: true,
    fixed: true,
    needs: ["yds"],
    render(id) {
      const all = window.YDS.exams;
      const ex = all.find((e) => e.id === +id) || all[0];
      if (S().ydsExamId !== ex.id) {
        S().ydsExamId = ex.id;
        S().ydsQIdx = firstBlank(ex);
      }
      const total = ex.questions.length;
      const n = (S().ydsQIdx = clamp(S().ydsQIdx, 0, total - 1));
      const q = ex.questions[n];
      const a = answersOf(ex);
      const mine = a[n];
      const answered = Number.isInteger(mine);
      const out = (struck[`${ex.id}:${n}`] ||= []);
      const move = (i) => {
        striking = false;
        S().ydsQIdx = clamp(i, 0, total - 1);
        save();
        refresh();
      };
      const fill = answered && q.options[q.correct].length < 40 ? esc(q.options[q.correct]) : "&nbsp;";
      const slot = `<span class="slot ${answered ? "ok" : ""}">${fill}</span>`;
      let passage = (q.passageId && ex.passages?.[q.passageId]) || "";
      if (passage) {
        passage = words(passage);
        if (q.topic === "Cloze Test") passage = passage.replace(new RegExp(`\\(${q.num}\\)\\s*-{2,}`), slot);
      }
      const stem = q.stem ? words(q.stem).replace(/-{3,}/, slot) : "";
      const task = q.topic === "Cloze Test" ? "Parçadaki boşluğa uyan seçeneğe dokun." : EXAM_TASK[q.topic] || "Doğru seçeneğe dokun.";
      screen({
        top: `<div class="top"><button type="button" class="quiet" id="quit">${icon.x}Çık</button>${bar(examState(ex).done / total, "Sınavdaki ilerlemen")}<button type="button" class="quiet" id="list">${icon.all}Soru ${n + 1} / ${total}</button></div>`,
        task,
        cls: "is-top is-exam",
        stage: `${passage ? `<div class="passage" lang="en">${passage}</div>` : ""}<div class="exam-q">${stem ? `<div class="sentence is-left ${q.stem.length > 260 ? "is-dense" : ""}" lang="${/[ğışİ]/.test(q.stem) ? "tr" : "en"}">${stem}</div>` : ""}<div class="opts is-list">${q.options.map((o, i) => `<button type="button" data-v="${i}" ${answered ? "disabled" : ""} class="${out.includes(i) ? "is-out" : ""}" data-is="${answered ? (i === q.correct ? "ok" : i === mine ? "no" : "") : ""}"><i>${"ABCDE"[i]}</i><span>${esc(o)}</span></button>`).join("")}</div>
          <div class="q-tools">${n ? `<button type="button" class="quiet" id="prevQ">${icon.left}Önceki soru</button>` : ""}${answered ? "" : `<button type="button" class="quiet" id="strike" aria-pressed="${striking}">${icon.x}${striking ? "Elemeyi bitir" : "Şık ele"}</button>`}</div>
          <details class="how" ${S().ydsHint && answered ? "open" : ""}><summary>Nasıl çözülür?</summary>${q.strategy.split(/\s*(?=\d\.\s)/).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join("")}</details></div>`,
      });
      const strike = (i) => {
        struck[`${ex.id}:${n}`] = out.includes(i) ? out.filter((x) => x !== i) : [...out, i];
        refresh();
      };
      const opts = $(".opts");
      opts.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (striking) return strike(+b.dataset.v);
        a[n] = +b.dataset.v;
        save();
        refresh();
      };
      opts.oncontextmenu = (e) => {
        const b = e.target.closest("button");
        if (!b || b.disabled) return;
        e.preventDefault();
        strike(+b.dataset.v);
      };
      if ($("#strike"))
        $("#strike").onclick = () => {
          striking = !striking;
          refresh();
        };
      if ($("#prevQ")) $("#prevQ").onclick = () => move(n - 1);
      $(".how").ontoggle = (e) => {
        S().ydsHint = e.target.open;
        save();
      };
      const last = n === total - 1;
      if (answered) {
        const ok = mine === q.correct;
        dock(`<strong>${ok ? "Doğru." : `Doğrusu ${"ABCDE"[q.correct]} şıkkı.`}</strong>${ok ? "" : "Yeşil seçenekle kendi seçtiğini karşılaştır."}`, button("again", "Tekrar dene", icon.back, "") + button("next", last ? "Sonucu gör" : "Sonraki soru"), ok ? "ok" : "no");
        $("#again").onclick = () => {
          delete a[n];
          save();
          refresh();
        };
      } else dock("", button("next", last ? "Sonucu gör" : "Bu soruyu geç", "", ""));
      const result = () => {
        const x = examState(ex);
        const d = dialog("Sınav sonucu", `<p class="meaning">${x.right} doğru</p><p>${x.total} sorudan ${x.done} tanesini cevapladın.</p><div class="acts">${x.done < x.total ? `<button type="button" class="btn" data-blank>Boş soruya git</button>` : ""}<button type="button" class="btn primary" data-home>Sınavlara dön</button></div>`);
        $("[data-home]", d).onclick = () => (d.close(), go("denemeler"));
        if ($("[data-blank]", d)) $("[data-blank]", d).onclick = () => (d.close(), move(firstBlank(ex)));
      };
      $("#next").onclick = () => (last ? result() : move(n + 1));
      $("#quit").onclick = () => go("denemeler");
      $("#list").onclick = () => {
        const x = examState(ex);
        const d = dialog(esc(ex.code), `<p>${x.done} soru cevapladın, ${x.right} tanesi doğru. Gitmek istediğin soruya dokun.</p>${ex.sections.map((s, si) => `<h3>${esc(s.label)}</h3><div class="palette">${ex.questions.slice(s.startIdx, ex.sections[si + 1]?.startIdx ?? total).map((y, k) => {
          const i = s.startIdx + k;
          const st = Number.isInteger(a[i]) ? (a[i] === y.correct ? "ok" : "no") : "";
          return `<button type="button" data-i="${i}" data-is="${st}" ${i === n ? 'aria-current="true"' : ""} aria-label="Soru ${i + 1}${st ? (st === "ok" ? ", doğru" : ", yanlış") : ""}">${i + 1}</button>`;
        }).join("")}</div>`).join("")}<div class="acts">${x.done ? `<button type="button" class="btn danger" data-reset>Cevapları sil, baştan başla</button>` : ""}</div>`);
        d.addEventListener("click", async (e) => {
          const b = e.target.closest("[data-i]");
          if (b) {
            d.close();
            move(+b.dataset.i);
          }
          if (e.target.closest("[data-reset]")) {
            d.close();
            if (!(await App.ask("Bu sınavdaki cevapların silinsin mi?", `${x.done} cevabın silinir ve geri getirilemez. Öteki sınavlar etkilenmez.`, "Cevapları sil"))) return;
            S().ydsAnswers[ex.id] = {};
            Object.keys(struck).forEach((k) => k.startsWith(`${ex.id}:`) && delete struck[k]);
            move(0);
          }
        });
      };
      App.onKey((e) => {
        if (e.key === "ArrowRight") last || move(n + 1);
        else if (e.key === "ArrowLeft") n && move(n - 1);
        else if (!answered && /^[a-e]$/i.test(e.key)) $$(".opts button")["abcde".indexOf(e.key.toLowerCase())]?.click();
      });
      save();
    },
  };

  /* ---------- Own word list ---------- */
  pages.liste = {
    nav: "liste",
    render() {
      const list = Object.entries(S().words);
      if (!list.length) {
        page(`<h1 class="title">Kelime listen boş.</h1><p class="lead">Okuma metninde bilmediğin bir kelimeye dokun, sonra “Listeme ekle”yi seç. Kelime burada görünür.</p>${button("go", "Bir metin aç")}`);
        $("#go").onclick = () => go("okuma");
        return;
      }
      page(`<h1 class="title">Kelimelerim</h1><p class="lead">${list.length} kelime kaydettin. Anlamını değiştirmek için üstüne yaz.</p>${button("go", "Kartlarla çalış")}
        <ul class="word-list is-own">${list.map(([w, v]) => `<li data-w="${esc(w)}"><b lang="en">${esc(w)}</b><input value="${esc(v.meaning || "")}" placeholder="Anlamını yaz" aria-label="${esc(w)} kelimesinin anlamı"><div>${v.learned ? `<span class="ok-text">${icon.check}Biliyorum</span>` : ""}<button type="button" class="toggle" data-del>Sil</button></div></li>`).join("")}</ul>`);
      $("#go").onclick = () => go("kart");
      $(".word-list").oninput = (e) => {
        S().words[e.target.closest("li").dataset.w].meaning = e.target.value;
        save();
      };
      $(".word-list").onclick = async (e) => {
        if (!e.target.closest("[data-del]")) return;
        const w = e.target.closest("li").dataset.w;
        if (!(await App.ask("Kelime silinsin mi?", `“${esc(w)}” listenden çıkar.`, "Sil"))) return;
        delete S().words[w];
        save();
        refresh();
      };
    },
  };
  let round = null;
  pages.kart = {
    nav: "liste",
    focus: true,
    fixed: true,
    render() {
      const all = S().words;
      if (!round) {
        const entries = Object.keys(all);
        round = { q: [...shuffle(entries.filter((w) => !all[w].learned)), ...shuffle(entries.filter((w) => all[w].learned))], p: 0, known: 0, was: [] };
      }
      const end = () => {
        round = null;
        go("liste");
      };
      const w = round.q[round.p];
      const top = topBar(bar(round.p / (round.q.length || 1), "Kartlardaki ilerlemen"), round.p > 0);
      if (!all[w]) {
        screen({ top, task: "Kartlar bitti.", stage: `<p class="meaning">${round.known} / ${round.q.length} kelimeyi bildin.</p>` });
        dock("", button("end", "Listeme dön"));
        $("#end").onclick = end;
      } else {
        screen({ top, task: "Anlamını söyle, sonra kartı çevir.", stage: `<div class="deck"></div>` });
        const choose = (yes) => {
          if (App.isBusy()) return;
          round.was[round.p] = { before: all[w].learned, yes };
          all[w].learned = yes;
          round.known += yes ? 1 : 0;
          round.p++;
          save();
          refresh();
        };
        const deck = App.Deck($(".deck"), { under: Math.min(2, round.q.length - round.p - 1), front: `<p class="${App.wordClass ? App.wordClass(w) : "word"}" lang="en">${esc(w)}</p>${listen(w)}`, back: `<p class="en" lang="en">${esc(w)}</p><p class="meaning">${esc(all[w].meaning || "Anlam yazılmamış")}</p>`, yes: "Biliyorum", no: "Tekrar", onThrow: choose, onFlip() {
          dock("", button("no", "Bilmiyorum", icon.left, "") + button("yes", "Biliyorum"));
          $("#no").onclick = () => choose(false);
          $("#yes").onclick = () => choose(true);
          $("#yes").focus({ preventScroll: true });
        } });
        dock("", button("flip", "Kartı çevir", icon.flip));
        $("#flip").onclick = () => deck.flip(true);
      }
      $("#quit").onclick = end;
      $("#undo").onclick = () => {
        if (App.isBusy() || !round.p) return;
        const was = round.was[--round.p];
        if (was.yes) round.known--;
        if (all[round.q[round.p]]) all[round.q[round.p]].learned = was.before;
        save();
        refresh();
      };
    },
  };

  /* ---------- Everything else: all sections, theme, backup ---------- */
  pages.tumu = {
    nav: "tumu",
    render() {
      const dark = document.documentElement.dataset.theme === "dark";
      const all = innerWidth <= 1060;
      page(`<h1 class="title">${all ? "Tümü" : "Ayarlar"}</h1>${all ? `<section class="rows">${NAV.slice(1, 8).map(([h, t, ic]) => row(h, t, "", ic)).join("")}</section>` : ""}
        <section class="rows"><h2>Görünüm</h2><p>Şu an ${dark ? "koyu" : "açık"} görünüm seçili.</p>${button("theme", dark ? "Açık görünüme geç" : "Koyu görünüme geç", icon.theme, "")}</section>
        <section class="rows"><h2>İlerlemeni yedekle</h2><p>İlerlemen yalnız bu tarayıcıda durur. Başka bir cihaza taşımak için önce yedeği indir, sonra o cihazda yükle.</p><div class="acts is-left">${button("export", "Yedeği indir", "", "")}<label class="btn">Yedeği yükle<input type="file" accept=".json,application/json" id="import"></label></div></section>`);
      $("#theme").onclick = () => {
        const next = dark ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("raw-theme", next);
        } catch {}
        refresh();
      };
      $("#export").onclick = () => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([JSON.stringify(S(), null, 2)], { type: "application/json" }));
        link.download = "ingilizce-calisma-yedek.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      };
      $("#import").onchange = async (e) => {
        const file = e.target.files[0];
        e.target.value = "";
        try {
          const data = JSON.parse(await file.text());
          if (!App.isObj(data?.answers) || !App.isObj(data?.words)) throw new Error("format");
          if (!(await App.ask("Yedek yüklensin mi?", "Bu cihazdaki ilerlemenin yerine yedekteki geçer.", "Yedeği yükle"))) return;
          const before = App.state;
          App.state = App.cleanState(data);
          if (!save(true)) {
            App.state = before;
            App.notice("Yedek yüklenemedi, çünkü tarayıcı kayıt yapamıyor. İlerlemen olduğu gibi duruyor. Tarayıcıda yer açıp yeniden dene.");
            return;
          }
          App.notice("Yedek yüklendi. Kaldığın yerden devam edebilirsin.");
        } catch {
          App.notice("Bu dosya okunamadı. “Yedeği indir” ile aldığın .json dosyasını seç.");
        }
      };
    },
  };

  App.open();
})();

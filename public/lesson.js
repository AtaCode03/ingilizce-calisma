/* Word books, spaced review and the lesson itself. */
(function () {
  "use strict";
  const App = window.App;
  const { $, $$, esc, icon, save, today, main, screen, dock, button, vt, listen, track, topBar, shuffle, trLower, reduced, go, swap } = App;
  const S = () => App.state;

  /* ---------- Word books ---------- */
  const PART = 5;
  const FIRST_YDS_ID = 20001;
  const BOOKS = {
    ydsvocab: { label: "YDS Kelimeleri", page: "yds" },
    vocab: { label: "1.500 Kelime", page: "temel" },
  };
  const unitsOf = (book) => (book === "vocab" ? window.VOCAB : window.YDS_VOCAB)?.units || [];
  const bookOf = (id) => (+id >= FIRST_YDS_ID ? "ydsvocab" : "vocab");

  const plain = (en) => String(en).replace(/\([^)]*\)/g, " ").split("/")[0].replace(/\s+/g, " ").trim().toLowerCase();
  let byId = new Map();
  let byWord = new Map();
  let indexed = 0;
  function index() {
    const all = [...unitsOf("ydsvocab"), ...unitsOf("vocab")];
    if (all.length === indexed) return;
    indexed = all.length;
    byId = new Map();
    byWord = new Map();
    for (const u of all)
      for (const w of u.words) {
        byId.set(String(w.id), w);
        const k = plain(w.en);
        if (!byWord.has(k)) byWord.set(k, []);
        byWord.get(k).push(w);
      }
  }
  const wordById = (id) => (index(), byId.get(String(id)));
  function find(en, like) {
    index();
    const list = byWord.get(plain(en)) || [];
    return list.find((w) => like?.pos && w.pos === like.pos) || list[0] || null;
  }

  /* The 1,500-word book is printed in title case; the dictionary marks objects as (smo) and (smt). */
  const enOf = (w) => (bookOf(w.id) === "vocab" && !/\./.test(w.en) ? w.en.replace(/\b[A-Z](?=[a-z'])/g, (c) => c.toLowerCase()).replace(/\bi\b/g, "I") : w.en.replace(/\s*\(sm[ot]\)/g, ""));
  const trOf = (w) => (bookOf(w.id) === "vocab" ? trLower(w.tr) : w.tr);
  /* One short meaning that fits on a card; authored when available, otherwise cut from the dictionary line. */
  const shortCache = new Map();
  function shortTr(w) {
    if (w.kisa) return w.kisa;
    if (!shortCache.has(w.id)) shortCache.set(w.id, cutMeaning(trOf(w)));
    return shortCache.get(w.id);
  }
  function cutMeaning(tr) {
    const tidy = (s) => s.replace(/-([a-zışöüç]{1,3})-/g, "$1").replace(/^(?:.*\/ )?(?=\S+ \S)/, "").replace(/\s*\/.*$/, "").replace(/\s+/g, " ").trim().replace(/^(ile|için|göre) /, "");
    const parts = tr
      .replace(/\(([^)]*)\)([’']\S+)?/g, (_, t) => (t.length > 14 || /bir şey|birisi|kişi|matematik|vs\.|örn/.test(t) ? "" : t))
      .split(/\s*\d\)\s*|[,;]/)
      .map(tidy)
      .filter((p) => p.length > 1 && !/[=:()…]/.test(p));
    return parts.find((p) => p.length <= 30) || parts.sort((a, b) => a.length - b.length)[0] || tr.replace(/[()]/g, "").replace(/\s*\/.*$/, "").trim();
  }
  const POS = { fiil: "Fiil: yapılan iş", isim: "İsim: bir şeyin adı", sıfat: "Sıfat: bir şeyin nasıl olduğu", zarf: "Zarf: bir işin nasıl yapıldığı", edat: "Edat: kelimeleri bağlayan küçük söz", bağlaç: "Bağlaç: iki cümleyi bağlayan söz", zamir: "Zamir: bir adın yerine geçen söz" };

  /* "form" the verb and "form" the noun look the same, so the card says which one is meant. */
  const kind = (w) => (w.pos && (index(), byWord.get(plain(w.en)) || []).some((m) => m.pos && m.pos !== w.pos) ? `<p class="kind">${POS[w.pos] || ""}</p>` : "");

  const names = (list) => String(list || "").split(/[,;]\s*/).filter(Boolean);
  const neighbourCache = new Map();
  /* Synonyms and opposites we can also explain in Turkish, in both directions. */
  function neighbours(w) {
    if (neighbourCache.has(w.id)) return neighbourCache.get(w.id);
    const out = [];
    const add = (m, opposite) => {
      if (m && plain(m.en) !== plain(w.en) && !out.some((n) => plain(n.w.en) === plain(m.en))) out.push({ w: m, opposite });
    };
    names(w.syn).forEach((en) => add(find(en, w), false));
    names(w.ant).forEach((en) => add(find(en, w), true));
    if (!out.length || out.length < 6) {
      const me = plain(w.en);
      for (const m of reverse().get(me) || []) add(m.w, m.opposite);
    }
    neighbourCache.set(w.id, out);
    return out;
  }
  let reverseMap = null;
  function reverse() {
    if (reverseMap) return reverseMap;
    reverseMap = new Map();
    for (const u of unitsOf("ydsvocab"))
      for (const w of u.words)
        for (const [list, opposite] of [[w.syn, false], [w.ant, true]])
          for (const en of names(list)) {
            const k = plain(en);
            if (!reverseMap.has(k)) reverseMap.set(k, []);
            reverseMap.get(k).push({ w, opposite });
          }
    return reverseMap;
  }

  /* ---------- Wrong options ---------- */
  const isVerb = (w) => /m[ae]k$/.test(shortTr(w));
  const meanings = (w) => trOf(w).replace(/\d\)/g, ",").split(/[,;/]/).map((t) => trLower(t).trim()).filter(Boolean);
  function clash(a, b) {
    if (a === b || plain(a.en) === plain(b.en) || trLower(shortTr(a)) === trLower(shortTr(b))) return true;
    const syn = (x, y) => names(x.syn).some((en) => plain(en) === plain(y.en));
    if (syn(a, b) || syn(b, a)) return true;
    const mine = new Set([...meanings(a), trLower(shortTr(a))]);
    return [...meanings(b), trLower(shortTr(b))].some((t) => mine.has(t));
  }
  function distractors(w, n = 3) {
    const out = [];
    const add = (m) => {
      if (m && out.length < n && !clash(w, m) && !out.some((o) => clash(o, m))) out.push(m);
    };
    (w.distractors || []).map((en) => find(en, w)).filter((m) => m && isVerb(m) === isVerb(w)).forEach(add);
    const all = unitsOf(bookOf(w.id)).flatMap((u) => u.words);
    const start = plain(w.en).slice(0, 2);
    const sameKind = all.filter((m) => isVerb(m) === isVerb(w) && shortTr(m).length < 34);
    shuffle(sameKind.filter((m) => plain(m.en).startsWith(start))).forEach(add);
    for (const m of shuffle(sameKind)) {
      if (out.length >= n) break;
      add(m);
    }
    return out;
  }

  /* ---------- Example sentence and spelling ---------- */
  function splitExample(w) {
    if (!w.ex || !w.exTr) return null;
    /* "focus on / upon" and "respond (to)" appear in sentences in their plain form. */
    const forms = [w.en.toLowerCase(), plain(w.en)].map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const m = new RegExp(`(^|[^A-Za-z])(${forms.join("|")})(?![A-Za-z])`, "i").exec(w.ex);
    if (!m) return null;
    const at = m.index + m[1].length;
    return [w.ex.slice(0, at), w.ex.slice(at, at + m[2].length), w.ex.slice(at + m[2].length)];
  }
  let twins = null;
  const shapeOf = (w) => `${trLower(shortTr(w))}|${plain(enOf(w)).replace(/[a-z]/g, "x")}`;
  /* "trace" and "trail" both mean "iz" and have five letters; spelling one from its meaning would be a guess. */
  function hasTwin(w) {
    index();
    if (!twins || twins.size !== indexed) {
      const m = new Map();
      for (const x of byId.values()) m.set(shapeOf(x), (m.get(shapeOf(x)) || new Set()).add(plain(x.en)));
      twins = { size: indexed, m };
    }
    return twins.m.get(shapeOf(w))?.size > 1;
  }
  const spelling = (w) => {
    const t = plain(enOf(w));
    return /^[a-z][a-z -]*$/.test(t) && t.replace(/[^a-z]/g, "").length <= 12 && t.length <= 14 && !hasTwin(w) ? t : "";
  };

  /* ---------- Spaced review ---------- */
  const DAYS = [0, 1, 3, 7, 16, 35];
  const isLearned = (id) => !!(S().vocabSrs[id] || S().vocabLearned[id]);
  const dueIds = () => Object.keys(S().vocabSrs).filter((id) => S().vocabSrs[id][1] <= today() && wordById(id)).sort((a, b) => S().vocabSrs[a][1] - S().vocabSrs[b][1]);
  const when = (d) => (d <= 0 ? "bugün" : d === 1 ? "yarın" : `${d} gün sonra`);

  const parts = (u) => Array.from({ length: Math.ceil(u.words.length / PART) }, (_, i) => u.words.slice(i * PART, (i + 1) * PART));
  const partDone = (words) => words.every((w) => isLearned(w.id));
  const unitNow = (book) => {
    const list = unitsOf(book);
    return list[Math.min(list.length, S().vocabUnitBooks[book] || 1) - 1];
  };
  /* The next unfinished lesson from the learner's unit onwards, then from the beginning. */
  function nextLesson(book) {
    const list = unitsOf(book);
    const from = Math.max(0, list.indexOf(unitNow(book)));
    for (let i = 0; i < list.length; i++) {
      const u = list[(from + i) % list.length];
      const p = parts(u).findIndex((ws) => !partDone(ws));
      if (p >= 0) return { unit: u, part: p };
    }
    return null;
  }

  /* ---------- Building a session ---------- */
  const hasLink = (w) => neighbours(w).length > 0;
  function stepsFor(w) {
    const gap = splitExample(w) ? "gap" : "find";
    return ["intro", hasLink(w) && "link", "pick", gap, spelling(w) ? "write" : gap === "find" ? null : "find"].filter(Boolean);
  }
  /* New words enter one by one while earlier ones come back in harder steps, so an answer is never on the previous screen. */
  function weave(ids) {
    const left = ids.map((id) => stepsFor(wordById(id)).map((s) => [s, id]));
    const out = [];
    let started = 0;
    let turn = 0;
    while (left.some((l) => l.length)) {
      const last = out[out.length - 1]?.[1];
      const other = left.slice(0, started).some((l) => l.length && l[0][1] !== last);
      if (started < ids.length && (turn % 2 === 0 || !other)) {
        const l = left[started++];
        out.push(l.shift());
        if (l[0]?.[0] === "link") out.push(l.shift());
      } else {
        const open = left.slice(0, started).filter((l) => l.length);
        const pool = open.filter((l) => l[0][1] !== last);
        const pickFrom = pool.length ? pool : open;
        if (pickFrom.length) out.push(pickFrom.reduce((a, b) => (b.length > a.length ? b : a)).shift());
      }
      turn++;
    }
    return out;
  }
  const isOpen = (d) => !!d && d.p < d.q.length && (d.p > 0 || Object.keys(d.bad).length > 0);
  /* Leaving a session for another one keeps the mistakes that were already made. */
  function settle(d) {
    if (!isOpen(d)) return;
    for (const id of d.ids) if (d.bad[id] && S().vocabSrs[id]) S().vocabSrs[id] = [1, today() + DAYS[1]];
  }
  function start(kind, ids, extra = {}) {
    settle(S().lesson);
    const box = {};
    const from = {};
    ids.forEach((id) => {
      from[id] = S().vocabSrs[id] || null;
      box[id] = from[id]?.[0] || 0;
    });
    const recall = (id) => {
      const w = wordById(id);
      const hard = box[id] >= 3 && spelling(w) ? "write" : box[id] >= 2 ? (splitExample(w) ? "gap" : "find") : "pick";
      return [hard, id];
    };
    S().lesson = { kind, ids: ids.map(String), q: kind === "new" ? weave(ids.map(String)) : shuffle(ids.map(String)).map(recall), p: 0, bad: {}, known: {}, box, from, max: 0, hist: [], ...extra };
    save();
    go("ders");
  }
  function startLesson(book, unit, part) {
    S().vocabBook = book;
    S().vocabUnitBooks[book] = unit.id;
    const now = S().lesson;
    if (isOpen(now) && now.book === book && now.unit === unit.id && now.part === part) return go("ders");
    const words = parts(unit)[part];
    const fresh = words.filter((w) => !isLearned(w.id));
    start("new", (fresh.length ? fresh : words).map((w) => w.id), { book, unit: unit.id, part });
  }
  const startReview = () => start("review", dueIds().slice(0, 10));
  const startPractice = (words) => start("practice", shuffle(words).slice(0, 10).map((w) => w.id));

  /* A word is scheduled once its last step in the session is behind us. Uses the box from the session start, so undo cannot inflate it. */
  function schedule(L, id) {
    const old = L.box[id] || 0;
    let box;
    if (L.bad[id]) box = 1;
    else if (L.kind === "new") box = Math.max(old, L.known[id] ? 3 : 1);
    else if (L.kind === "practice" && old) return;
    else box = Math.min(5, old + 1);
    S().vocabSrs[id] = [box, today() + DAYS[box]];
  }

  /* ---------- Running a session ---------- */
  const NEXT = { intro: "Yeni kelimeye geç", link: "Yakın kelimeleri gör", pick: "Soruya geç", gap: "Cümleye geç", find: "Soruya geç", write: "Yazmaya geç" };
  const L = () => S().lesson;
  const nextText = () => {
    const n = L().q[L().p + 1];
    return n ? NEXT[n[0]] : "Dersi bitir";
  };
  /* One screen accepts one decision, however fast the taps come. */
  let live = false;
  const take = () => live && !App.isBusy() && !(live = false);
  function advance(change) {
    if (!take()) return;
    const d = L();
    const { hist, ...rest } = d;
    hist.push(JSON.stringify(rest));
    if (hist.length > 30) hist.shift();
    if (change) change();
    const id = d.q[d.p][1];
    d.p++;
    if (!d.q.slice(d.p).some((s) => s[1] === id)) schedule(d, id);
    if (d.p >= d.q.length && d.kind === "new") {
      S().doneDay = today();
      S().justDone = true;
    }
    save();
    swap(draw);
  }
  function undo() {
    const { hist } = L();
    if (!hist.length || !take()) return;
    const d = (S().lesson = { ...JSON.parse(hist.pop()), hist });
    /* Stepping back into a word also takes back the schedule its last step had set. */
    const id = d.q[d.p][1];
    if (d.from?.[id]) S().vocabSrs[id] = d.from[id];
    else delete S().vocabSrs[id];
    save();
    swap(draw);
  }
  function top() {
    const d = L();
    /* Mistakes make the session longer, but the bar never moves backwards. */
    d.max = Math.max(d.max, d.p / d.q.length);
    const n = Math.min(5, d.ids.length);
    const t = d.max * n;
    return topBar(track(Array.from({ length: n }, (_, i) => App.clamp(t - i, 0, 1)), Math.min(n - 1, Math.floor(t)), "Dersteki ilerlemen"), d.hist.length);
  }
  function draw() {
    const d = L();
    if (!d) return go("bugun");
    /* Words that no longer exist in the books are dropped in one pass. */
    if (!d.ids.every(wordById)) {
      d.p = d.q.slice(0, d.p).filter((s) => wordById(s[1])).length;
      d.q = d.q.filter((s) => wordById(s[1]));
      d.ids = d.ids.filter(wordById);
      d.hist = [];
      if (!d.ids.length) {
        S().lesson = null;
        save();
        return go("bugun");
      }
    }
    live = true;
    const s = d.q[d.p];
    if (!s) finish();
    else STEP[s[0]](wordById(s[1]));
    const quit = $("#quit");
    if (quit) quit.onclick = () => go("bugun");
    const u = $("#undo");
    if (u) u.onclick = undo;
  }
  /* On a mistake the right answer and its reason appear; the same question returns now and once more later. */
  function result(ok, title, why) {
    const d = L();
    const [step, id] = d.q[d.p];
    if (ok) {
      dock(`<strong>${title}</strong>${why}`, button("next", nextText()), "ok");
      $("#next").onclick = () => advance();
      return;
    }
    const key = `${step}${id}`;
    if (!d.bad[key]) {
      d.bad[key] = d.bad[id] = 1;
      const add = [[step, id]];
      if (d.known[id]) add.unshift(...(hasLink(wordById(id)) ? [["link", id]] : [])), add.push(...stepsFor(wordById(id)).filter((x) => !["intro", "link", step].includes(x)).map((x) => [x, id]));
      d.q.splice(Math.min(d.q.length, d.p + 3), 0, ...add);
      save();
    }
    dock(`<strong>${title}</strong>${why}`, button("again", "Tekrar dene", icon.back), "no");
    $("#again").onclick = () => swap(draw);
  }

  const more = (w) => {
    const rest = trOf(w) !== shortTr(w) ? `<p>Bütün anlamları: ${esc(trOf(w))}</p>` : "";
    const rows = [rest, ...(w.col || []).map((c) => `<p>${esc(c)}</p>`), w.tip ? `<p>${esc(w.tip)}</p>` : "", w.forms ? `<p>Öteki hâlleri: ${esc(w.forms)}</p>` : "", POS[w.pos] ? `<p>${POS[w.pos]}</p>` : "", w.pron ? `<p>Okunuşu: ${esc(trLower(w.pron))}</p>` : ""].join("");
    return rows ? `<details><summary>Daha fazla bilgi</summary>${rows}</details>` : "";
  };
  const example = (w) => {
    const ex = splitExample(w);
    if (!ex) return w.ex ? `<p class="example"><span lang="en">${esc(w.ex)}</span>${w.exTr ? `<small>${esc(w.exTr)}</small>` : ""}</p>` : "";
    return `<p class="example"><span lang="en">${esc(ex[0])}<mark>${esc(ex[1])}</mark>${esc(ex[2])}</span><small>${esc(w.exTr)}</small></p>`;
  };
  const cardBack = (w) => `<p class="en" lang="en">${esc(enOf(w))}</p><p class="meaning">${esc(shortTr(w))}</p>${example(w)}${more(w)}`;
  const wordClass = (t) => (t.length > 16 ? "word is-xlong" : t.length > 9 ? "word is-long" : "word");

  const STEP = {
    intro(w) {
      const d = L();
      const id = String(w.id);
      const left = d.q.slice(d.p).filter((s) => s[0] === "intro").length - 1;
      screen({ top: top(), task: "Bu kelimeyi tanıyor musun?", stage: `<div class="deck"></div>` });
      const choose = (known) => {
        handDone();
        advance(
          known &&
            (() => {
              d.known[id] = 1;
              d.q = d.q.filter((s, i) => i <= d.p || s[1] !== id || s[0] === "pick");
            })
        );
      };
      let handDone = () => {};
      const deck = App.Deck($(".deck"), {
        name: `w${id}`,
        under: Math.min(2, left),
        front: `<p class="${wordClass(enOf(w))}" lang="en">${esc(enOf(w))}</p>${kind(w)}${listen(enOf(w))}`,
        back: cardBack(w),
        yes: "Biliyordum",
        no: "Öğret",
        onThrow: choose,
        onFlip() {
          App.say(`${enOf(w)}: ${shortTr(w)}`);
          dock("", button("known", "Zaten biliyordum", icon.check, "") + button("teach", "Bilmiyordum, öğret"));
          $("#teach").onclick = () => choose(false);
          $("#known").onclick = () => choose(true);
          $("#teach").focus({ preventScroll: true });
          const at = (left, top, opacity, offset) => ({ left, top, opacity, ...(offset && { offset }) });
          handDone = App.showHand("card", $(".deck"), [at("44%", "84%", 0), at("44%", "84%", 1, 0.15), at("82%", "82%", 1, 0.45), at("4%", "82%", 1, 0.8), at("44%", "84%", 0)]);
        },
      });
      dock("", button("flip", "Kartı çevir", icon.flip));
      $("#flip").onclick = () => deck.flip(true);
      App.onKey((e) => {
        if (deck.isSeen() && e.key === "ArrowRight") choose(true);
        if (deck.isSeen() && e.key === "ArrowLeft") choose(false);
      });
    },

    link(w) {
      const all = neighbours(w);
      const list = [...all.filter((n) => !n.opposite).slice(0, 2), ...all.filter((n) => n.opposite).slice(0, 2)];
      const kinds = new Set(list.map((n) => n.opposite));
      const task = kinds.size === 2 ? "Yakın anlamlısını da, tersini de gör." : kinds.has(true) ? "Bu kelimenin tersini de gör." : "Yakın anlamlı kelimeyi de gör.";
      screen({ top: top(), task, stage: `<div class="net"></div>` });
      App.Net($(".net"), { en: enOf(w), tr: shortTr(w), name: `w${w.id}` }, list.map((n) => ({ en: enOf(n.w), tr: shortTr(n.w), opposite: n.opposite })));
      dock("", button("next", nextText()));
      $("#next").onclick = () => advance();
      $("#next").focus({ preventScroll: true });
    },

    pick(w) {
      const opts = shuffle([w, ...distractors(w)]);
      screen({ top: top(), task: "Bu kelime ne demek?", stage: `<p class="${wordClass(enOf(w))}" lang="en" style="${vt(`w${w.id}`)}">${esc(enOf(w))}</p>${kind(w)}${listen(enOf(w))}<div class="opts">${opts.map((o) => `<button type="button" data-v="${o.id}">${esc(shortTr(o))}</button>`).join("")}</div>` });
      dock("", "");
      App.bindOptions((b) => {
        const mine = opts.find((o) => String(o.id) === b.dataset.v);
        $$(".opts button").forEach((x) => (x.dataset.is = x.dataset.v === String(w.id) ? "ok" : x === b ? "no" : ""));
        if (mine === w) result(true, "Doğru.", `<span lang="en">${esc(enOf(w))}</span>: ${esc(shortTr(w))}`);
        else result(false, `Doğrusu: ${esc(shortTr(w))}`, `“${esc(shortTr(mine))}” başka bir kelimedir: <span lang="en">${esc(enOf(mine))}</span>`);
      });
    },

    gap(w) {
      const ex = splitExample(w);
      if (!ex) return STEP.find(w);
      const fits = (d) => {
        const m = find(d, w);
        return plain(d) !== plain(w.en) && !(m && clash(w, m));
      };
      const wrong = [...new Set((w.distractors || []).filter(fits))].slice(0, 3);
      if (wrong.length < 3) distractors(w, 6).map(enOf).filter((en) => !wrong.includes(en)).slice(0, 3 - wrong.length).forEach((en) => wrong.push(en));
      screen({ top: top(), task: "Cümleye hangi kelime uyar?", stage: `<p class="sentence" lang="en">${esc(ex[0])}<span class="slot" style="${vt(`w${w.id}`)}">&nbsp;</span>${esc(ex[2])}</p><p class="gloss">${esc(w.exTr)}</p><div class="chips" lang="en">${shuffle([ex[1], ...wrong]).map((o) => `<button type="button" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>` });
      dock("", "");
      App.bindGap(ex[1], (ok, picked) => {
        if (ok) return result(true, "Doğru.", esc(w.col?.[0] || `${enOf(w)}: ${shortTr(w)}`));
        const m = find(picked, w);
        result(false, `Doğrusu: ${esc(ex[1])} (${esc(shortTr(w))})`, m ? `<span lang="en">${esc(picked)}</span> “${esc(shortTr(m))}” demek, buraya uymuyor.` : `<span lang="en">${esc(picked)}</span> bu cümleye uymuyor.`);
      });
    },

    find(w) {
      const opts = shuffle([w, ...distractors(w)]);
      screen({ top: top(), task: "Bunun İngilizcesi hangisi?", stage: `<p class="meaning is-big" style="${vt(`w${w.id}`)}">${esc(shortTr(w))}</p><div class="opts" lang="en">${opts.map((o) => `<button type="button" data-v="${o.id}">${esc(enOf(o))}</button>`).join("")}</div>` });
      dock("", "");
      App.bindOptions((b) => {
        const mine = opts.find((o) => String(o.id) === b.dataset.v);
        $$(".opts button").forEach((x) => (x.dataset.is = x.dataset.v === String(w.id) ? "ok" : x === b ? "no" : ""));
        if (mine === w) result(true, "Doğru.", `<span lang="en">${esc(enOf(w))}</span>: ${esc(shortTr(w))}`);
        else result(false, `Doğrusu: ${esc(enOf(w))}`, `<span lang="en">${esc(enOf(mine))}</span> “${esc(shortTr(mine))}” demek.`);
      });
    },

    write(w) {
      const target = spelling(w);
      if (!target) return STEP.find(w);
      const chars = [...target];
      const letters = chars.filter((c) => /[a-z]/.test(c));
      const extra = shuffle([..."aeiortnslc"].filter((c) => !letters.includes(c))).slice(0, Math.max(2, 9 - letters.length));
      let n = 0;
      let wrong = 0;
      let helped = 0;
      screen({
        top: top(),
        task: "Harflere dokunarak kelimeyi yaz.",
        stage: `<p class="meaning">${esc(shortTr(w))}</p><div class="letters" lang="en" role="img" aria-label="${letters.length} harfli kelime" style="--u:${Math.max(4, chars.length)};${vt(`w${w.id}`)}">${chars.map((c, i) => `<span class="${/[a-z]/.test(c) ? "is-empty" : "is-gap"}" style="--n:${i}">${c === "-" ? "-" : ""}</span>`).join("")}</div><div class="keys" lang="en">${shuffle([...letters, ...extra]).map((c) => `<button type="button" data-c="${c}">${c}</button>`).join("")}</div>`,
      });
      const boxes = $$(".letters span");
      const row = $(".letters");
      const skip = () => {
        while (n < chars.length && !/[a-z]/.test(chars[n])) n++;
        boxes.forEach((b, i) => b.classList.toggle("is-now", i === n));
        row.style.setProperty("--o", n / chars.length);
      };
      const help = (msg = "") => {
        dock(msg, button("hint", "Harf ver", "", ""));
        $("#hint").onclick = () => {
          helped++;
          press($$(".keys button").find((b) => !b.disabled && b.dataset.c === chars[n]));
        };
      };
      const press = (b) => {
        if (!b || b.disabled || n >= chars.length) return;
        if (b.dataset.c !== chars[n]) {
          wrong++;
          b.classList.remove("is-shaking");
          void b.offsetWidth;
          b.classList.add("is-shaking");
          help(`<strong>“${b.dataset.c}” değil.</strong>Başka bir harf dene ya da “Harf ver”e dokun.`);
          return;
        }
        const box = boxes[n];
        const from = b.getBoundingClientRect();
        const to = box.getBoundingClientRect();
        b.disabled = true;
        box.textContent = chars[n];
        box.classList.remove("is-empty");
        n++;
        skip();
        if (wrong && n < chars.length) help();
        if (!reduced.matches) {
          const fly = document.createElement("span");
          fly.className = "fly";
          fly.textContent = b.dataset.c;
          fly.style.cssText = `left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px;font-size:${getComputedStyle(box).fontSize}`;
          document.body.append(fly);
          box.style.color = "transparent";
          fly.animate([{ transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px,${from.top + from.height / 2 - to.top - to.height / 2}px) scale(.4)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.16,1,.3,1)" }).onfinish = () => {
            fly.remove();
            box.style.color = "";
          };
        }
        if (n < chars.length) return;
        row.setAttribute("aria-label", target);
        setTimeout(() => row.classList.add("is-done"), reduced.matches ? 0 : 260);
        $(".keys").inert = true;
        const alone = wrong < 3 && helped <= Math.min(2, Math.floor(letters.length / 4));
        const d = L();
        const key = `write${w.id}`;
        const again = !alone && !d.bad[key];
        if (again) {
          d.bad[key] = d.bad[w.id] = 1;
          d.q.splice(Math.min(d.q.length, d.p + 3), 0, ["write", String(w.id)]);
          save();
        }
        result(true, alone ? "Kendin yazdın." : "Kelimeyi tamamladın.", alone ? `<span lang="en">${esc(enOf(w))}</span>: ${esc(shortTr(w))}` : again ? "Birazdan bir kez daha yazacaksın." : "Bu kelimeyi yarın yine soracağım.");
      };
      $$(".keys button").forEach((b) => (b.onclick = () => press(b)));
      help();
      skip();
      App.onKey((e) => {
        if (/^[a-z]$/i.test(e.key)) press($$(".keys button").find((b) => !b.disabled && b.dataset.c === e.key.toLowerCase()) || $$(".keys button").find((b) => b.dataset.c === e.key.toLowerCase() && !b.disabled));
      });
    },
  };

  function finish() {
    const d = L();
    const list = d.ids.map(wordById).filter(Boolean);
    const rows = list.map((w) => {
      const due = S().vocabSrs[w.id];
      return `<li><span class="done-dot">${icon.check}</span><span><b lang="en">${esc(enOf(w))}</b><br>${esc(shortTr(w))}</span><span class="when">${due ? `${when(due[1] - today())} yine soracağım` : ""}</span></li>`;
    });
    const title = d.kind === "new" ? `${list.length} kelime öğrendin.` : `${list.length} kelimeyi hatırladın.`;
    screen({ task: title, stage: `<ul class="done">${rows.join("")}</ul>`, cls: "is-top" });
    dock("", button("home", "Yola dön"));
    $("#home").onclick = () => {
      S().lesson = null;
      save();
      go("bugun");
    };
    $("#home").focus({ preventScroll: true });
  }

  App.pages.ders = { focus: true, fixed: true, needs: ["ydsvocab", "vocab"], render: draw };
  Object.assign(App, { isOpenLesson: isOpen, BOOKS, unitsOf, wordById, findWord: find, enOf, trOf, shortTr, neighbours, splitExample, cardBack, wordClass, isLearned, dueIds, parts, partDone, unitNow, nextLesson, startLesson, startReview, startPractice, plain });
})();

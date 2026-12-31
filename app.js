import * as pdfjs from "./vendor/pdf.min.mjs";
pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdf.worker.min.mjs", import.meta.url).href;

/* Kitap içeriği depoda YOKTUR: PDF kullanıcının tarayıcısında (IndexedDB) durur. */
const $ = (s, k = document) => k.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ANAHTAR = "ing-durum";
const bos = () => ({ kelimeler: {}, bolumler: [], sorular: {}, sayfa: 0 });
let D = bos();
try { D = { ...D, ...JSON.parse(localStorage.getItem(ANAHTAR) || "{}") }; } catch {}
const kaydet = () => {
  try { localStorage.setItem(ANAHTAR, JSON.stringify(D)); } catch { alert("Tarayıcı kayıt yapamadı. Yedek sekmesinden yedek al."); }
  $("#adet").textContent = Object.keys(D.kelimeler).length || "";
};

const BECERI = {
  ana: ["Ana fikir", "Paragrafların ilk ve son cümlesine bak, başlıkla karşılaştır."],
  detay: ["Detay bulma", "Sorudaki anahtar sözcüğü metinde tara, sonra o cümleyi dikkatle oku."],
  kelime: ["Kelime bilgisi", "Kelime modülündeki kartları çalış; bağlamdan anlam tahmin et."],
  gonderme: ["Zamir / gönderme (refers to)", "Zamirden önceki cümlede tekil/çoğul uyan ismi ara."],
  cikarim: ["Çıkarım (inference)", "Metinde açık yazmayanı, kanıt cümlesine dayanarak seç."],
  dy: ["True / False", "always, never, only gibi kesin ifadelere dikkat et."],
  diger: ["Diğer", "Yanlış yaptığın soruları tekrar çöz."],
};
function beceriTahmin(m) {
  const t = m.toLowerCase();
  const zamir = /[‘’'"](it|its|they|them|their|this|these|that|those|he|him|his|she|her|there|one|ones|which|who)\s?[‘’'"*]/.test(t);
  if (/refers? to|referr?ing to/.test(t) || (zamir && /line \d+/.test(t))) return "gonderme";
  if (/main idea|best title|purpose|mainly about|topic/.test(t)) return "ana";
  if (/infer|imply|implies|suggest|conclude|probably/.test(t)) return "cikarim";
  if (/true or false|\(t\)|\(f\)|\bt\s*\/\s*f\b/.test(t)) return "dy";
  if (/line \d+|synonym|antonym|meaning|closest in|the word|vocabulary/.test(t)) return "kelime";
  return "detay";
}

/* ---------- PDF saklama ---------- */
const db = () => new Promise((ok, hata) => {
  const i = indexedDB.open("ing-kitap", 1);
  i.onupgradeneeded = () => i.result.createObjectStore("d");
  i.onsuccess = () => ok(i.result); i.onerror = () => hata(i.error);
});
async function idb(mod, is) {
  const b = await db();
  return new Promise((ok, hata) => {
    const t = b.transaction("d", mod), r = is(t.objectStore("d"));
    t.oncomplete = () => ok(r.result); t.onerror = () => hata(t.error);
  });
}

let pdf = null;
async function pdfAc(veri) {
  return pdfjs.getDocument({
    data: veri, cMapUrl: new URL("./vendor/cmaps/", import.meta.url).href, cMapPacked: true,
    standardFontDataUrl: new URL("./vendor/standard_fonts/", import.meta.url).href,
    wasmUrl: new URL("./vendor/wasm/", import.meta.url).href,
  }).promise;
}
async function satirlar(n) {
  const c = await (await pdf.getPage(n)).getTextContent();
  let m = "";
  for (const i of c.items) m += (i.str ?? "") + (i.hasEOL ? "\n" : "");
  return m.split("\n").map((s) => s.replace(/\s+/g, " ").trim()).filter(Boolean);
}

/* Kitaptaki parça başlıkları büyük harflidir. */
function baslikMi(s) {
  const h = s.match(/\p{L}/gu) || [];
  return h.length >= 3 && s.length <= 60 && !/^([a-h]\s?[.)]|\d+\s?[.)])/i.test(s) && !/^[ivxl]+$/i.test(s)
    && h.filter((c) => c === c.toUpperCase()).length / h.length >= .85;
}

/* İçindekiler varsa ondan, yoksa sayfa başlıklarından bölüm çıkarır. */
async function bolumBul() {
  const liste = [];
  for (const o of (await pdf.getOutline()) || []) {
    try {
      const d = typeof o.dest === "string" ? await pdf.getDestination(o.dest) : o.dest;
      liste.push({ ad: o.title.trim(), bas: (await pdf.getPageIndex(d[0])) + 1 });
    } catch {}
  }
  if (liste.length < 2) {
    liste.length = 0;
    for (let n = 1; n <= pdf.numPages; n++) {
      const l = await satirlar(n);
      const unite = l.slice(0, 4).find((x) => /^(unit|chapter|reading|section|part)\s+(\d+|[ivx]+)\b/i.test(x));
      const basliklar = l.filter(baslikMi);
      // Çok sayıda büyük harfli satır = içindekiler / dizin sayfası
      if (l.includes("CONTENTS") || l.includes("INDEX OF TITLES") || basliklar.length > 8) continue;
      const ad = unite || basliklar.slice(0, 2).join(" · ");
      if (ad) liste.push({ ad: ad.slice(0, 60), bas: n });
    }
  }
  if (!liste.length) for (let n = 1; n <= pdf.numPages; n += 10) liste.push({ ad: `Sayfa ${n}–${Math.min(n + 9, pdf.numPages)}`, bas: n });
  liste.sort((a, b) => a.bas - b.bas);
  if (liste[0].bas > 1) liste.unshift({ ad: "Giriş", bas: 1 });
  return liste.map((b, i) => ({ ...b, id: "b" + Date.now() + i }));
}
const son = (i) => Math.max(D.bolumler[i].bas, (D.bolumler[i + 1]?.bas ?? pdf.numPages + 1) - 1);

/* Numaralı soruları, A/B gruplarını ve şıkları bulur (soru olmayanı kullanıcı siler). */
async function soruBul(i) {
  const l = [];
  let grup = "", yonerge = "", q = null;
  const bitir = () => {
    if (!q) return;
    const kok = q.kok.join(" "), b = beceriTahmin(kok);
    const metin = [kok, ...q.sik].join("\n").trim().slice(0, 700);
    l.push({ no: q.no, sayfa: q.sayfa, metin, beceri: b === "detay" && yonerge ? beceriTahmin(yonerge) : b, cevap: "", anahtar: "", durum: "" });
    q = null;
  };
  for (let n = D.bolumler[i].bas; n <= son(i); n++) {
    for (const x of await satirlar(n)) {
      if (/^\d{1,3}$/.test(x)) continue; // sayfa / satır numarası
      const g = x.match(/^([A-E])\s?\.(\s+.*)?$/);
      const soru = x.match(/^(\d{1,2})\s?[.)](?!\d)\s*(.*)$/);
      const sik = x.match(/^[•*·\s]*([a-e]\).*)$/);
      if (g) { bitir(); grup = g[1]; yonerge = g[2] || ""; }
      else if (/^(mark|answer|choose|complete|fill|match|read|write|find)\b/i.test(x)) { bitir(); yonerge = x; }
      else if (baslikMi(x)) { bitir(); grup = yonerge = ""; }
      else if (soru) { bitir(); q = { no: grup + soru[1], sayfa: n, kok: soru[2] ? [soru[2]] : [], sik: [] }; }
      else if (q && sik) q.sik.push(sik[1]);
      else if (q) {
        if (q.sik.length) q.sik[q.sik.length - 1] += " " + x;
        else if (q.kok.join(" ").length < 200) q.kok.push(x);
      }
    }
  }
  bitir();
  return l;
}

/* ---------- Okuma ekranı ---------- */
let sekme = "oku", cizim = 0, gozcu = null;
async function oku() {
  const ana = $("#ana"), benim = ++cizim;
  if (!pdf) {
    ana.innerHTML = `<section class="kagit"><h1>Reader at Work</h1>
    <p>Kaynak 1: kitabın PDF dosyasını seç. Dosya <b>yalnızca bu tarayıcıda</b> saklanır, hiçbir yere yüklenmez.</p>
    <label class="dugme ana">PDF seç<input id="dosya" type="file" accept="application/pdf" hidden></label>
    <p id="hal" class="soluk"></p></section>`;
    $("#dosya").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      $("#hal").textContent = "Kitap açılıyor, bölümler ayrılıyor…";
      try {
        const veri = await f.arrayBuffer();
        pdf = await pdfAc(veri.slice(0));
        const kimlik = `${f.name}|${f.size}`;
        if (D.kimlik !== kimlik) { D.kimlik = kimlik; D.bolumler = await bolumBul(); D.sorular = {}; D.sayfa = 0; kaydet(); }
        try { await idb("readwrite", (s) => s.put(veri, "pdf")); } catch { alert("PDF saklanamadı; sayfayı yenileyince tekrar seçmen gerekecek."); }
        oku();
      } catch (h) { console.error(h); pdf = null; $("#hal").textContent = "PDF açılamadı: " + h.message; }
    };
    return;
  }
  if (!D.bolumler.length) { D.bolumler = await bolumBul(); kaydet(); }
  const i = Math.min(D.sayfa, D.bolumler.length - 1), b = D.bolumler[i];
  if (!D.sorular[b.id]) { D.sorular[b.id] = await soruBul(i); kaydet(); }
  if (benim !== cizim || sekme !== "oku") return;
  ana.innerHTML = `<div class="iki"><section class="kagit"><h1>Reader at Work</h1>
    <div class="satir"><select id="bsec" aria-label="Bölüm">${D.bolumler.map((x, k) => `<option value="${k}" ${k === i ? "selected" : ""}>${esc(x.ad)} (s. ${x.bas})</option>`).join("")}</select></div>
    <details><summary>Bölümleri düzenle</summary>
      <div class="satir"><input id="bad" value="${esc(b.ad)}" aria-label="Bölüm adı"><input id="bbas" type="number" min="1" max="${pdf.numPages}" value="${b.bas}" aria-label="Başlangıç sayfası" style="width:90px"><button id="bkaydet">Kaydet</button></div>
      <div class="satir"><button id="bekle">+ Yeni bölüm</button><button id="bsil">Bu bölümü sil</button><button id="pdfsil">Kitabı değiştir</button></div>
    </details>
    <p class="soluk">Bir kelimeye tıkla → Kelime modülüne gönder.</p>
    <div id="sayfalar"></div>
    <div class="satir"><button id="once" ${i ? "" : "disabled"}>← Önceki bölüm</button><button id="sonra" ${i < D.bolumler.length - 1 ? "" : "disabled"}>Sonraki bölüm →</button></div>
    </section><aside class="kagit cevaplar" id="cevaplar"></aside></div>`;
  const git = (k) => { D.sayfa = k; kaydet(); oku(); scrollTo(0, 0); };
  $("#bsec").onchange = (e) => git(+e.target.value);
  $("#once").onclick = () => git(i - 1);
  $("#sonra").onclick = () => git(i + 1);
  const sirala = (id) => { D.bolumler.sort((a, c) => a.bas - c.bas); D.sayfa = Math.max(0, D.bolumler.findIndex((x) => x.id === id)); kaydet(); oku(); };
  $("#bkaydet").onclick = () => {
    b.ad = $("#bad").value.trim() || b.ad;
    b.bas = Math.min(pdf.numPages, Math.max(1, +$("#bbas").value || b.bas));
    sirala(b.id);
  };
  $("#bekle").onclick = () => { const y = { id: "b" + Date.now(), ad: "Yeni bölüm", bas: Math.min(pdf.numPages, b.bas + 1) }; D.bolumler.push(y); sirala(y.id); };
  $("#bsil").onclick = () => {
    if (D.bolumler.length < 2 || !confirm("Bölüm ve cevapları silinsin mi?")) return;
    D.bolumler.splice(i, 1); delete D.sorular[b.id]; D.sayfa = Math.max(0, i - 1); kaydet(); oku();
  };
  $("#pdfsil").onclick = async () => { if (!confirm("Kitap kaldırılsın mı? Kelimelerin kalır.")) return; await idb("readwrite", (s) => s.delete("pdf")); pdf = null; oku(); };
  sorulariCiz(i);
  await sayfalariCiz(i, benim);
}

async function sayfalariCiz(i, benim) {
  const kap = $("#sayfalar");
  gozcu?.disconnect();
  gozcu = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { gozcu.unobserve(x.target); sayfaCiz(x.target); } }), { rootMargin: "800px" });
  for (let n = D.bolumler[i].bas; n <= son(i); n++) {
    const v = (await pdf.getPage(n)).getViewport({ scale: 1 });
    if (benim !== cizim) return;
    const d = document.createElement("div");
    d.className = "sayfa"; d.id = "s" + n; d.dataset.n = n;
    d.style.width = "100%"; d.style.aspectRatio = `${v.width} / ${v.height}`;
    kap.append(d); gozcu.observe(d);
  }
}
async function sayfaCiz(d) {
  const p = await pdf.getPage(+d.dataset.n);
  const olcek = d.clientWidth / p.getViewport({ scale: 1 }).width;
  const v = p.getViewport({ scale: olcek });
  const oran = Math.min(devicePixelRatio || 1, 2);
  d.style.height = v.height + "px"; d.style.width = v.width + "px";
  d.style.setProperty("--total-scale-factor", olcek);
  d.style.setProperty("--scale-factor", olcek);
  const c = document.createElement("canvas");
  c.width = v.width * oran; c.height = v.height * oran;
  const katman = document.createElement("div"); katman.className = "textLayer";
  d.replaceChildren(c, katman);
  await p.render({ canvas: c, viewport: v, transform: oran === 1 ? null : [oran, 0, 0, oran, 0, 0] }).promise;
  const t = new pdfjs.TextLayer({ textContentSource: await p.getTextContent(), container: katman, viewport: v });
  await t.render();
  for (const s of t.textDivs) {
    const parcalar = s.textContent.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/);
    if (parcalar.length < 2) continue;
    s.replaceChildren(...parcalar.map((x, k) => {
      if (!(k % 2)) return document.createTextNode(x);
      const w = document.createElement("span");
      w.className = "w" + (D.kelimeler[x.toLowerCase()] ? " kayitli" : ""); w.textContent = x;
      return w;
    }));
  }
  if (!katman.textContent.trim()) d.title = "Bu sayfa taranmış görüntü: kelimeler tıklanamaz.";
}

function sorulariCiz(i) {
  const b = D.bolumler[i], l = D.sorular[b.id], kutu = $("#cevaplar");
  kutu.innerHTML = `<h2 style="margin-top:0">Cevap kâğıdı</h2>
  <p class="soluk">Sorular soldaki kitap sayfasında. Cevap anahtarını girersen otomatik kontrol edilir; yoksa ✓ / ✗ ile işaretle. Soru olmayan satırı sil.</p>
  ${l.map((s, k) => `<div class="soru ${s.durum}" data-k="${k}">
    <p><b>${esc(s.no)}.</b> <span class="soluk">s. ${s.sayfa}</span> ${esc(s.metin)}</p>
    <textarea data-a="cevap" placeholder="Cevabın" aria-label="Cevap">${esc(s.cevap)}</textarea>
    <div class="satir"><input data-a="anahtar" placeholder="Doğru cevap" aria-label="Doğru cevap" value="${esc(s.anahtar)}">
    <select data-a="beceri" aria-label="Beceri">${Object.entries(BECERI).map(([k2, v]) => `<option value="${k2}" ${k2 === s.beceri ? "selected" : ""}>${v[0]}</option>`).join("")}</select></div>
    <div class="satir"><button data-d="dogru" aria-pressed="${s.durum === "dogru"}">✓ Doğru</button><button data-d="yanlis" aria-pressed="${s.durum === "yanlis"}">✗ Yanlış</button><button data-git>Sayfaya git</button><button data-sil>Sil</button></div>
  </div>`).join("") || "<p>Bu bölümde numaralı soru bulunamadı. Elle ekleyebilirsin.</p>"}
  <div class="satir"><button id="sekle">+ Soru ekle</button><button id="stara">Soruları yeniden tara</button></div>`;
  const isaret = (kart, s) => {
    kart.className = "soru " + s.durum;
    kart.querySelectorAll("[data-d]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.d === s.durum));
  };
  const duz = (x) => x.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  kutu.oninput = (e) => {
    const kart = e.target.closest(".soru"), a = e.target.dataset.a; if (!a) return;
    l[kart.dataset.k][a] = e.target.value; kaydet();
  };
  kutu.onchange = (e) => {
    const kart = e.target.closest(".soru"); if (!kart || !["cevap", "anahtar"].includes(e.target.dataset.a)) return;
    const s = l[kart.dataset.k];
    if (duz(s.cevap) && duz(s.anahtar)) { s.durum = duz(s.cevap) === duz(s.anahtar) ? "dogru" : "yanlis"; isaret(kart, s); kaydet(); }
  };
  kutu.onclick = (e) => {
    const d = e.target.closest("button"); if (!d) return;
    if (d.id === "sekle") {
      const no = prompt("Soru numarası:", l.length + 1); if (!no) return;
      l.push({ no, sayfa: b.bas, metin: "", beceri: "detay", cevap: "", anahtar: "", durum: "" }); kaydet(); return sorulariCiz(i);
    }
    if (d.id === "stara") {
      if (!confirm("Bu bölümdeki cevaplar silinip sorular yeniden taransın mı?")) return;
      soruBul(i).then((y) => { D.sorular[b.id] = y; kaydet(); sorulariCiz(i); }); return;
    }
    const kart = d.closest(".soru"), s = l[kart.dataset.k];
    if (d.dataset.d) { s.durum = s.durum === d.dataset.d ? "" : d.dataset.d; isaret(kart, s); kaydet(); }
    else if ("git" in d.dataset) $("#s" + s.sayfa)?.scrollIntoView({ behavior: "smooth" });
    else if ("sil" in d.dataset) { l.splice(kart.dataset.k, 1); kaydet(); sorulariCiz(i); }
  };
}

/* ---------- Tıklanan kelime ---------- */
document.addEventListener("click", (e) => {
  const w = e.target.closest?.(".w");
  if (!w) return;
  const kelime = w.textContent.toLowerCase(), kayit = D.kelimeler[kelime], kutu = $("#balon");
  const baglam = w.closest(".textLayer").textContent.replace(/\s+/g, " ");
  // Cümle: tıklanan sözcüğün metin katmanındaki konumundan
  const r = document.createRange(); r.setStart(w.closest(".textLayer"), 0); r.setEndBefore(w);
  const yer = r.toString().replace(/\s+/g, " ").length;
  const bas = Math.max(...[".", "?", "!"].map((c) => baglam.lastIndexOf(c, yer))) + 1;
  const bit = baglam.slice(yer).search(/[.?!]/);
  const cumle = baglam.slice(bas, bit < 0 ? yer + 120 : yer + bit + 1).trim().slice(0, 300);
  kutu.hidden = false;
  kutu.innerHTML = `<strong>${esc(kelime)}</strong><p class="soluk">${esc(cumle)}</p>
  <div class="satir"><input id="anlam" placeholder="Türkçe anlamı (isteğe bağlı)" value="${esc(kayit?.anlam)}"><button id="getir" title="Kelime MyMemory çeviri servisine gönderilir">Anlam öner</button></div>
  <div class="satir"><button class="dugme ana" id="gonder">${kayit ? "Güncelle" : "Kelime modülüne gönder"}</button>
  <a href="https://tureng.com/tr/turkce-ingilizce/${encodeURIComponent(kelime)}" target="_blank" rel="noopener">Tureng’de bak</a><button id="kapat">Kapat</button></div>`;
  $("#kapat").onclick = () => (kutu.hidden = true);
  $("#getir").onclick = async () => {
    const alan = $("#anlam");
    try {
      const j = await (await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(kelime)}&langpair=en|tr`)).json();
      if (j.responseStatus != 200) throw 0;
      alan.value = j.responseData.translatedText;
    } catch { alan.placeholder = "Alınamadı, Tureng’e bak"; }
  };
  $("#gonder").onclick = () => {
    D.kelimeler[kelime] = { kutu: 0, ...kayit, anlam: $("#anlam").value.trim(), cumle, bolum: kayit?.bolum ?? D.bolumler[D.sayfa]?.ad ?? "" };
    kaydet(); kutu.hidden = true;
    document.querySelectorAll(".w").forEach((x) => { if (x.textContent.toLowerCase() === kelime) x.classList.add("kayitli"); });
  };
});

/* ---------- Kelime modülü ---------- */
function kelime() {
  const l = Object.entries(D.kelimeler);
  $("#ana").innerHTML = `<section class="kagit"><h1>Kelimeler</h1>
  <div class="satir"><button class="dugme ana" id="calis" ${l.length ? "" : "disabled"}>Kartlarla çalış</button><input id="ara" placeholder="Ara" aria-label="Kelime ara"></div>
  <div id="kart"></div>
  ${l.length ? `<table><tbody>${l.map(([k, v]) => `<tr data-k="${esc(k)}"><td><b>${esc(k)}</b><div class="soluk">${esc(v.bolum)}</div></td><td><input value="${esc(v.anlam)}" placeholder="anlamı" aria-label="Anlam"><div class="soluk">${esc(v.cumle)}</div></td><td><button aria-label="Sil">✕</button></td></tr>`).join("")}</tbody></table>` : "<p>Henüz kelime yok. Kitapta bir kelimeye tıklayıp gönder.</p>"}</section>`;
  $("#ara").oninput = (e) => document.querySelectorAll("tr[data-k]").forEach((t) => (t.hidden = !(t.dataset.k + t.querySelector("input").value).toLowerCase().includes(e.target.value.toLowerCase())));
  const t = $("table");
  if (t) {
    t.onchange = (e) => { D.kelimeler[e.target.closest("tr").dataset.k].anlam = e.target.value; kaydet(); };
    t.onclick = (e) => { if (e.target.tagName === "BUTTON") { delete D.kelimeler[e.target.closest("tr").dataset.k]; kaydet(); kelime(); } };
  }
  $("#calis").onclick = () => {
    // Az bilinenler önce
    const sira = Object.keys(D.kelimeler).sort((a, b) => D.kelimeler[a].kutu - D.kelimeler[b].kutu || Math.random() - .5).slice(0, 20);
    const goster = (n) => {
      const k = sira[n], v = D.kelimeler[k];
      if (!v) return kelime();
      $("#kart").innerHTML = `<div class="kart"><p class="soluk">${n + 1} / ${sira.length}</p><h2>${esc(k)}</h2><div id="arka" hidden><p><b>${esc(v.anlam || "(anlam girilmemiş)")}</b></p><p class="soluk">${esc(v.cumle)}</p></div>
      <div class="satir" style="justify-content:center"><button id="cevir">Çevir</button><button id="bildim">Bildim</button><button id="bilmedim">Bilmedim</button></div></div>`;
      const sonuc = (ok) => { v.kutu = ok ? Math.min(v.kutu + 1, 4) : 0; kaydet(); goster(n + 1); };
      $("#cevir").onclick = () => ($("#arka").hidden = false);
      $("#bildim").onclick = () => sonuc(true);
      $("#bilmedim").onclick = () => sonuc(false);
    };
    goster(0);
  };
}

/* ---------- Eksik analizi ---------- */
function analiz() {
  const hepsi = D.bolumler.flatMap((b) => (D.sorular[b.id] || []).filter((s) => s.durum).map((s) => ({ ...s, bolum: b.ad })));
  const grup = (alan) => Object.entries(Object.groupBy ? Object.groupBy(hepsi, (s) => s[alan]) : hepsi.reduce((a, s) => ((a[s[alan]] ||= []).push(s), a), {}))
    .map(([k, l]) => ({ k, n: l.length, d: l.filter((s) => s.durum === "dogru").length })).sort((a, b) => a.d / a.n - b.d / b.n);
  const tablo = (l, ad) => `<table><tbody>${l.map((x) => { const y = Math.round((100 * x.d) / x.n); return `<tr><td>${esc(ad(x.k))}</td><td style="width:40%"><div class="cubuk"><i style="width:${y}%"></i></div></td><td>%${y} (${x.d}/${x.n})</td></tr>`; }).join("")}</tbody></table>`;
  const beceri = grup("beceri"), zayif = beceri.filter((x) => x.n >= 3 && x.d / x.n < .7);
  const zor = Object.values(D.kelimeler).filter((v) => !v.kutu).length;
  $("#ana").innerHTML = `<section class="kagit"><h1>Eksik Analizi</h1>${hepsi.length ? `
    <p>${hepsi.length} soru değerlendirildi, ${hepsi.filter((s) => s.durum === "dogru").length} doğru.</p>
    <h2>Öncelikli eksikler</h2>${zayif.length ? `<ul>${zayif.map((x) => `<li><b>${BECERI[x.k][0]}</b>: ${BECERI[x.k][1]}</li>`).join("")}</ul>` : "<p>Belirgin bir eksik görünmüyor (bir beceride en az 3 soru ve %70 altı başarı gerekir).</p>"}
    <h2>Becerilere göre</h2>${tablo(beceri, (k) => BECERI[k][0])}
    <h2>Bölümlere göre</h2>${tablo(grup("bolum"), (k) => k)}
    <h2>Yanlış yaptıkların</h2><ul>${hepsi.filter((s) => s.durum === "yanlis").map((s) => `<li>${esc(s.bolum)} · soru ${esc(s.no)} (s. ${s.sayfa})</li>`).join("") || "<li>Yok</li>"}</ul>` : "<p>Analiz için önce soruları cevaplayıp ✓ / ✗ ile işaretle.</p>"}
    <h2>Kelime</h2><p>${zor} kelimeyi henüz öğrenmedin.</p></section>`;
}

/* ---------- Yedek ---------- */
function yedek() {
  $("#ana").innerHTML = `<section class="kagit"><h1>Yedek</h1><p>Kelimelerin ve cevapların bu tarayıcıda durur. Başka cihaza taşımak için yedek al. Yedekte PDF yoktur.</p>
  <div class="satir"><button class="dugme ana" id="indir">Yedeği indir</button><label class="dugme">Yedekten yükle<input id="yukle" type="file" accept=".json" hidden></label></div></section>`;
  $("#indir").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(D)], { type: "application/json" }));
    a.download = "ingilizce-yedek.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("#yukle").onchange = async (e) => {
    try {
      const y = JSON.parse(await e.target.files[0].text());
      if (!y.kelimeler || !Array.isArray(y.bolumler) || !y.sorular) throw 0;
      if (!confirm("Mevcut kayıtların üzerine yazılsın mı?")) return;
      // Kutu ve sayfa sayılarını zorla sayıya çevir: yedek dosyasına güvenme
      y.bolumler.forEach((b) => (b.bas = Math.max(1, +b.bas || 1)));
      Object.values(y.kelimeler).forEach((v) => (v.kutu = +v.kutu || 0));
      Object.values(y.sorular).flat().forEach((s) => { s.sayfa = +s.sayfa || 1; if (!BECERI[s.beceri]) s.beceri = "diger"; if (!["dogru", "yanlis"].includes(s.durum)) s.durum = ""; });
      D = { ...bos(), ...y, sayfa: +y.sayfa || 0 }; kaydet(); alert("Yüklendi.");
    } catch { alert("Geçerli bir yedek dosyası değil."); }
  };
}

/* ---------- Sekmeler ---------- */
const EKRAN = { oku, kelime, analiz, yedek };
function ac(s) {
  sekme = s; cizim++; $("#balon").hidden = true;
  document.querySelectorAll("[data-sekme]").forEach((b) => b.setAttribute("aria-current", b.dataset.sekme === s ? "page" : "false"));
  EKRAN[s]();
}
$("#sekmeler").onclick = (e) => { const b = e.target.closest("[data-sekme]"); if (b) ac(b.dataset.sekme); };
$("#tema").onclick = () => {
  const y = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = y;
  try { localStorage.setItem("ing-tema", y); } catch {}
};
kaydet();
try { const v = await idb("readonly", (s) => s.get("pdf")); if (v) pdf = await pdfAc(v); } catch (h) { console.error(h); }
ac("oku");

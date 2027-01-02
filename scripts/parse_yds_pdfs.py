"""Extract complete official ÖSYM YDS English exam PDFs (80 questions,
7 shared Cloze/Reading passages, and official answer key each) into
public/data/yds.js with diagonal watermark removal.

Usage:
    python scripts/parse_yds_pdfs.py

Also automatically picks up any additional ÖSYM YDS PDFs placed in
<project_root>/pdfs/yds/*.pdf if added later.
"""

from __future__ import annotations

import json
import pathlib
import re
import sys

import fitz

PROJECT_ROOT = pathlib.Path(r"C:\Users\ataka\Desktop\İngilizce")
UPLOAD_DIR = pathlib.Path(
    r"C:\Users\ataka\.gemini\antigravity\brain\e20b851e-2c6b-4967-8730-8dbecf11dd16\.user_uploaded"
)
DOWNLOADS_DIR = pathlib.Path(r"C:\Users\ataka\Downloads")
EXTRACTED_DIR = PROJECT_ROOT / "scripts" / "yds_extracted"
EXTRA_PDF_DIR = PROJECT_ROOT / "pdfs" / "yds"
OUT_PATH = PROJECT_ROOT / "public" / "data" / "yds.js"

# Image-based ÖSYM PDFs transcribed via multimodal vision to scripts/yds_extracted/*.json;
# official answer keys are always read deterministically from native PDF text.
# Tuple: (code, date_label, pdf_path, answer_key_page_1based, extracted_json_path)
VISION_EXAMS = [
    ("2023-YDS/2", "22 Ekim 2023", DOWNLOADS_DIR / "2023_YDS2_ingilizce.pdf", 29, EXTRACTED_DIR / "2023_yds2.json"),
    ("2023-YDS/1", "9 Nisan 2023", UPLOAD_DIR / "media_1798836845304_416a8726.pdf", 46, EXTRACTED_DIR / "2023_yds1.json"),
    ("2022-YDS/2", "23 Ekim 2022", UPLOAD_DIR / "media_1798836845304_b42c887d.pdf", 46, EXTRACTED_DIR / "2022_yds2.json"),
    ("2022-YDS/1", "10 Nisan 2022", UPLOAD_DIR / "media_1798836845304_66046914.pdf", 46, EXTRACTED_DIR / "2022_yds1.json"),
]

BUILT_IN_EXAMS = [
    ("2021-YDS/2", "10 Ekim 2021", UPLOAD_DIR / "media_1798835876697_34a745c6.pdf"),
    ("2021-YDS/1", "18 Nisan 2021", UPLOAD_DIR / "media_1798835876697_620595f3.pdf"),
    ("2020-YDS/1", "27 Eylül 2020", UPLOAD_DIR / "media_1798835876697_15d1fe43.pdf"),
    ("2018-YDS/3", "2 Aralık 2018", UPLOAD_DIR / "media_1798835876697_cd4c8a7b.pdf"),
]

OPT_RE = re.compile(r"^([A-E])\)$")
QNUM_RE = re.compile(r"^(\d{1,2})\.$")
INST_RE = re.compile(r"^(\d{1,2})-(\d{1,2}):")

PASSAGE_RANGES = [
    (17, 21),
    (22, 26),
    (43, 46),
    (47, 50),
    (51, 54),
    (55, 58),
    (59, 62),
]

WM_MARKERS = (
    "Ö S Y M",
    "telif hakları",
    "ÖSYM’ye",
    "ÖSYM'ye",
    "yazılı izni",
    "kullanılamaz",
    "kuruluş tarafından",
    "hiçbir kişi",
)

SECTIONS_TEMPLATE = [
    {"label": "Kelime", "range": "1–6", "startIdx": 0},
    {"label": "Dilbilgisi", "range": "7–16", "startIdx": 6},
    {"label": "Cloze", "range": "17–26", "startIdx": 16},
    {"label": "Cümle Tam.", "range": "27–36", "startIdx": 26},
    {"label": "Çeviri", "range": "37–42", "startIdx": 36},
    {"label": "Okuma", "range": "43–62", "startIdx": 42},
    {"label": "Diyalog", "range": "63–67", "startIdx": 62},
    {"label": "Yakın Anlam", "range": "68–71", "startIdx": 67},
    {"label": "Paragraf", "range": "72–75", "startIdx": 71},
    {"label": "Anlam Büt.", "range": "76–80", "startIdx": 75},
]


def section_meta(qn: int) -> tuple[str, str, str]:
    if 1 <= qn <= 6:
        return (
            "Kelime Bilgisi",
            "Anlamsal Tahmin",
            "1. Boşluğun hemen yanındaki edat veya eş dizimlilik (collocation) ipucunu yakala. 2. Olumlu/olumsuz anlam yönüyle uyumsuz şıkları eleyip bağlamla doğrula.",
        )
    if 7 <= qn <= 16:
        return (
            "Dilbilgisi & Bağlaç",
            "Yapısal Çözümleme",
            "1. Önce zaman zarfı, aktif-pasif uyumu ve boşluk sonrası yapıya (isim öbeği mi, tam cümle mi?) bak. 2. Edat eşleşmelerini ('consistent with', 'depend on') ve zıtlık-sebep yönünü kontrol et.",
        )
    if 17 <= qn <= 26:
        return (
            "Cloze Test",
            "Yapısal Çözümleme",
            "1. Boşluğun geçtiği cümlenin bir öncesini ve sonrasını birlikte oku. 2. Şıklardaki bağlaç/edat/zaman uyumunu parçanın genel zamanına ve anlam yönüne göre ele.",
        )
    if 27 <= qn <= 36:
        return (
            "Cümle Tamamlama",
            "Yapısal Çözümleme",
            "1. Kök tam cümle mi yoksa bağlaçlı yan cümle mi ayırt et; zıtlık ('although/while') varsa yönü tersine çevir. 2. Zamir takibi, özne-tekil/çoğul ve zaman uyumunu kontrol edip anlam sağlaması yap.",
        )
    if 37 <= qn <= 42:
        return (
            "Çeviri",
            "Yapısal Çözümleme",
            "1. Önce ana özne, ana yüklem ve temel bağlacı eşleştir. 2. Aktif-pasif, kip ('may/must/should') veya bağlaç yönü kaymış şıkları ilk turda ele.",
        )
    if 43 <= qn <= 62:
        return (
            "Okuma Parçası",
            "Mantıksal Denetim",
            "1. Sorudaki anahtar ifadeyi parçada bulup yalnızca o satırların desteklediği sonucu ara. 2. Kelimeleri birebir tekrar edip mantıksal yönü ters çeviren veya abartan ('always/never/only') şıkları ele.",
        )
    if 63 <= qn <= 67:
        return (
            "Diyalog Tamamlama",
            "Anlamsal Tahmin",
            "1. Boşluktan hemen sonraki tepki cümlesine ('Yes/No', 'But', 'Actually', 'them/this') odaklan. 2. Önceki soru veya öneriyle zamir ve ton uyumu kurmayan şıkları çıkar.",
        )
    if 68 <= qn <= 71:
        return (
            "Yakın Anlam",
            "Mantıksal Denetim",
            "1. Orijinal cümledeki bağlacı, miktar/kesinlik zarfını ('only/rarely/most') ve kip gücünü koru. 2. Kökün söylemediği yeni iddia veya sebep-sonuç yönü ekleyen şıkları ele.",
        )
    if 72 <= qn <= 75:
        return (
            "Paragraf Tamamlama",
            "Anlamsal Tahmin",
            "1. Boşluğun hemen öncesindeki son kelimeyle ve sonrasındaki gönderme ifadeleriyle ('this/these/such/however') köprü kur. 2. Konu dışına taşan veya zaman/özne sıçraması yapan şıkları ele.",
        )
    return (
        "Anlam Bütünlüğü",
        "Mantıksal Denetim",
        "1. Paragrafın ana odağını ve öznesini belirle. 2. (I)–(V) cümleleri arasında gönderme zincirini ('this/they/however') kıran veya farklı bir alt konuya geçen cümleyi işaretle.",
    )


def clean_s(s: str) -> str:
    s = s.replace("\uf02d", "– ").replace("\ufffd", "-").replace("`", "'").replace("**", "")
    # Fix isolated soft-hyphen / NBSP glitches
    s = s.replace("\u00a0", " ").replace("\u00ad", "")
    # Fix stray "– -" or double dashes around speaker lines
    s = re.sub(r"–\s*–", "–", s)
    s = re.sub(r"[ \t]+", " ", s)
    # Remove stray spaces before punctuation
    s = re.sub(r"\s+([,.;:?!])", r"\1", s)
    return s.strip()


def clean_pdf_words(page: fitz.Page) -> list[tuple]:
    """Return non-watermark horizontal words inside exam body area."""
    raw_words = [w for w in page.get_text("words") if 72 < w[1] < 735]
    # Group by block_no (w[5]) to catch multi-word diagonal watermark blocks
    block_texts: dict[int, list[str]] = {}
    for w in raw_words:
        block_texts.setdefault(w[5], []).append(w[4])

    wm_blocks: set[int] = set()
    for bno, toks in block_texts.items():
        joined = " ".join(toks)
        if any(marker in joined for marker in WM_MARKERS):
            wm_blocks.add(bno)

    kept: list[tuple] = []
    for w in raw_words:
        x0, y0, x1, y1, txt, bno = w[0], w[1], w[2], w[3], w[4], w[5]
        if bno in wm_blocks:
            continue
        # Rotated diagonal watermark glyphs always have large bbox height (>18pt)
        if (y1 - y0) > 18.0:
            continue
        # Drop isolated giant rotated Ö/S/Y/M characters if outside normal size
        if (x1 - x0) > 25.0 and txt in {"Ö", "S", "Y", "M"}:
            continue
        # Drop stray watermark punctuation/fragment floating at huge aspect/height
        if x0 < 0 or y0 < 0:
            continue
        kept.append(w)
    return kept


def words_to_text(wlist: list[tuple], preserve_dialogue: bool = False) -> str:
    if not wlist:
        return ""
    wlist = sorted(wlist, key=lambda w: (w[1], w[0]))
    lines: list[list[tuple]] = []
    for w in wlist:
        if not lines or abs(w[1] - lines[-1][0][1]) > 5.0:
            lines.append([w])
        else:
            lines[-1].append(w)

    out_lines: list[tuple[float, str]] = []
    for ln in lines:
        ln.sort(key=lambda w: w[0])
        txt = clean_s(" ".join(w[4] for w in ln))
        if txt:
            out_lines.append((ln[0][1], txt))

    if preserve_dialogue:
        parts: list[str] = []
        for idx, (y, t) in enumerate(out_lines):
            is_speaker = bool(re.match(r"^[A-Z][A-Za-z' -]{1,24}:$", t))
            starts_dash = t.startswith("–") or t.startswith("\uf02d")
            big_gap = idx > 0 and (y - out_lines[idx - 1][0] > 18.0)
            if idx > 0 and (is_speaker or starts_dash or big_gap):
                parts.append("\n" + t)
            else:
                parts.append((" " if parts else "") + t)
        joined = "".join(parts)
        joined = re.sub(r"\n +", "\n", joined)
        # Ensure "Name:\n–" stays clean without stray blank lines
        return joined.strip()

    # Join hyphenated line wraps only when a single trailing hyphen ends a line
    text = " ".join(t for _, t in out_lines)
    text = re.sub(r"\s+", " ", text)
    return clean_s(text)


def parse_yds_pdf(exam_id: int, code: str, date_label: str, path: pathlib.Path) -> dict[str, object]:
    doc = fitz.open(path)

    # 1. Official answer key on last page
    ans_text = doc[-1].get_text()
    ans_map: dict[int, int] = {}
    for m in re.finditer(r"(\d{1,2})\.\s*([A-E])\b", ans_text):
        ans_map[int(m.group(1))] = "ABCDE".index(m.group(2))

    # 2. Parse question pages
    questions: dict[int, dict[str, object]] = {}
    passages: dict[str, str] = {}
    q_to_passage: dict[int, str] = {}

    for pno in range(len(doc) - 1):
        page = doc[pno]
        ptxt = page.get_text()
        if "TEST OF ENGLISH" not in ptxt and "YDS/" not in ptxt:
            continue
        if "SINAVDA UYULACAK KURALLAR" in ptxt or "AÇIKLAMA" in ptxt:
            continue

        mid_x = page.rect.width / 2.0
        all_words = clean_pdf_words(page)

        for col_idx in (0, 1):
            col_min = 0.0 if col_idx == 0 else mid_x
            col_max = mid_x if col_idx == 0 else page.rect.width
            col_words = [w for w in all_words if col_min <= w[0] < col_max]
            if not col_words:
                continue

            margin_lo = 35.0 if col_idx == 0 else mid_x + 15.0
            margin_hi = 62.0 if col_idx == 0 else mid_x + 42.0

            q_anchors: list[tuple[int, float, tuple]] = []
            for w in sorted(col_words, key=lambda x: (x[1], x[0])):
                m = QNUM_RE.match(w[4])
                if m and margin_lo <= w[0] <= margin_hi:
                    qn = int(m.group(1))
                    if 1 <= qn <= 80 and qn not in questions:
                        if not q_anchors or q_anchors[-1][0] != qn:
                            q_anchors.append((qn, w[1], w))

            # Detect shared Cloze/Reading passage in left column
            if col_idx == 0:
                for w in sorted(col_words, key=lambda x: (x[1], x[0])):
                    m = INST_RE.match(w[4])
                    if not m:
                        continue
                    s_q, e_q = int(m.group(1)), int(m.group(2))
                    if (s_q, e_q) not in PASSAGE_RANGES:
                        continue
                    iy = w[1]
                    first_qy = q_anchors[0][1] - 6.0 if q_anchors else 730.0
                    above_q = sorted(
                        [x for x in col_words if iy - 2.0 <= x[1] < first_qy],
                        key=lambda x: (x[1], x[0]),
                    )
                    lines_tmp: list[list[tuple]] = []
                    for x in above_q:
                        if not lines_tmp or abs(x[1] - lines_tmp[-1][0][1]) > 5.0:
                            lines_tmp.append([x])
                        else:
                            lines_tmp[-1].append(x)
                    pass_start_idx = 1
                    for li in range(1, len(lines_tmp)):
                        if lines_tmp[li][0][1] - lines_tmp[li - 1][0][1] > 16.0:
                            pass_start_idx = li
                            break
                    pass_words = [x for ln in lines_tmp[pass_start_idx:] for x in ln]
                    p_text = words_to_text(pass_words)
                    pid = f"p{s_q}_{e_q}"
                    passages[pid] = p_text
                    for qk in range(s_q, e_q + 1):
                        q_to_passage[qk] = pid
                    break

            for qi, (qn, qy, qw) in enumerate(q_anchors):
                y_start = qy - 4.0
                y_end = q_anchors[qi + 1][1] - 4.0 if qi + 1 < len(q_anchors) else 735.0
                slice_words = [w for w in col_words if y_start <= w[1] < y_end and w is not qw]

                opt_labels = []
                for w in slice_words:
                    m = OPT_RE.match(w[4])
                    if m:
                        opt_labels.append((m.group(1), w[0], w[1], w[2], w[3], w))

                by_letter: dict[str, tuple] = {}
                for item in sorted(opt_labels, key=lambda x: x[2]):
                    by_letter[item[0]] = item
                if len(by_letter) != 5:
                    raise RuntimeError(f"{code} Q{qn}: expected 5 option labels, got {sorted(by_letter.keys())}")

                min_opt_y = min(v[2] for v in by_letter.values())
                label_ids = {id(v[5]) for v in by_letter.values()}
                stem_words = [w for w in slice_words if w[1] < min_opt_y - 3.0 and id(w) not in label_ids]
                stem = words_to_text(stem_words, preserve_dialogue=(63 <= qn <= 67))

                sorted_opts = sorted(by_letter.values(), key=lambda x: (x[2], x[1]))
                rows: list[list[tuple]] = []
                for op in sorted_opts:
                    if not rows or abs(op[2] - rows[-1][0][2]) > 6.0:
                        rows.append([op])
                    else:
                        rows[-1].append(op)
                for r in rows:
                    r.sort(key=lambda x: x[1])

                opt_texts: dict[str, str] = {}
                for ri, r in enumerate(rows):
                    ry_lo = min(op[2] for op in r) - 4.0
                    ry_hi = (min(op[2] for op in rows[ri + 1]) - 4.0) if ri + 1 < len(rows) else y_end
                    for oi, op in enumerate(r):
                        letter, _lx0, _ly0, lx1, _ly1, _ = op
                        rx_lo = lx1 - 1.0
                        rx_hi = r[oi + 1][1] - 2.0 if oi + 1 < len(r) else col_max
                        ow = [
                            w
                            for w in slice_words
                            if ry_lo <= w[1] < ry_hi and rx_lo <= w[0] < rx_hi and id(w) not in label_ids
                        ]
                        opt_texts[letter] = words_to_text(ow)

                topic, mechanism, strategy = section_meta(qn)
                q_obj: dict[str, object] = {
                    "num": qn,
                    "topic": topic,
                    "mechanism": mechanism,
                    "stem": stem,
                    "options": [opt_texts[c] for c in "ABCDE"],
                    "correct": ans_map[qn],
                    "strategy": strategy,
                }
                questions[qn] = q_obj

    doc.close()

    # Attach passageId and validate 1..80
    ordered_qs: list[dict[str, object]] = []
    for n in range(1, 81):
        if n not in questions:
            raise RuntimeError(f"{code}: missing Q{n}")
        q = questions[n]
        if n in q_to_passage:
            q["passageId"] = q_to_passage[n]
        ordered_qs.append(q)

    return {
        "id": exam_id,
        "code": code,
        "date": date_label,
        "title": f"{code} — İngilizce ({date_label})",
        "sections": SECTIONS_TEMPLATE,
        "passages": passages,
        "questions": ordered_qs,
    }


def clean_dialogue_s(s: str) -> str:
    """Clean dialogue stem line-by-line so speaker turn newlines are preserved."""
    lines = [clean_s(ln) for ln in s.splitlines()]
    lines = [ln for ln in lines if ln]
    return "\n".join(lines)


def clean_passage_s(s: str) -> str:
    """Clean passage text while preserving intentional paragraph breaks."""
    paras = [clean_s(p) for p in re.split(r"\n\s*\n+", s)]
    paras = [p for p in paras if p]
    return "\n\n".join(paras)


def extract_answer_key(pdf_path: pathlib.Path, page_1based: int) -> dict[int, int]:
    """Read official 80-item answer key deterministically from native PDF text."""
    doc = fitz.open(pdf_path)
    try:
        if page_1based < 1 or page_1based > len(doc):
            raise RuntimeError(f"{pdf_path.name}: answer key page {page_1based} out of range (1..{len(doc)})")
        ans_text = doc[page_1based - 1].get_text()
    finally:
        doc.close()

    ans_map: dict[int, int] = {}
    for m in re.finditer(r"\b(\d{1,2})\.\s*([A-E])\b", ans_text):
        ans_map[int(m.group(1))] = "ABCDE".index(m.group(2))
    if len(ans_map) != 80:
        ans_map = {}
        for m in re.finditer(r"\b(\d{1,2})\.?\s*([A-E])\b", ans_text):
            ans_map[int(m.group(1))] = "ABCDE".index(m.group(2))
    missing = [n for n in range(1, 81) if n not in ans_map]
    if missing:
        raise RuntimeError(f"{pdf_path.name} p.{page_1based}: incomplete answer key, missing={missing}")
    return ans_map


def load_vision_exam(
    exam_id: int,
    code: str,
    date_label: str,
    pdf_path: pathlib.Path,
    ans_page: int,
    json_path: pathlib.Path,
) -> dict[str, object]:
    """Combine vision-transcribed JSON with native-text official ÖSYM answer key."""
    data = json.loads(json_path.read_text(encoding="utf-8"))
    ans_map = extract_answer_key(pdf_path, ans_page)

    q_to_passage: dict[int, str] = {}
    for s_q, e_q in PASSAGE_RANGES:
        pid = f"p{s_q}_{e_q}"
        for qk in range(s_q, e_q + 1):
            q_to_passage[qk] = pid

    passages_raw = data.get("passages", {})
    passages: dict[str, str] = {}
    for s_q, e_q in PASSAGE_RANGES:
        pid = f"p{s_q}_{e_q}"
        txt = clean_passage_s(str(passages_raw.get(pid, "")))
        if len(txt) < 100:
            raise RuntimeError(f"{code}: passage {pid} missing or too short ({len(txt)} chars)")
        passages[pid] = txt

    q_by_num: dict[int, dict[str, object]] = {}
    opt_prefix_re = re.compile(r"^[A-E]\s*[\)\.]\s*")
    for item in data.get("questions", []):
        qn = int(item["num"])
        raw_stem = str(item.get("stem", ""))
        if 17 <= qn <= 26:
            stem = ""
        elif 63 <= qn <= 67:
            stem = clean_dialogue_s(raw_stem)
        else:
            stem = clean_s(raw_stem)

        raw_opts = item.get("options", [])
        if len(raw_opts) != 5:
            raise RuntimeError(f"{code} Q{qn}: expected 5 options, got {len(raw_opts)}")
        opts = [clean_s(opt_prefix_re.sub("", str(o))) for o in raw_opts]
        if any(not o for o in opts):
            raise RuntimeError(f"{code} Q{qn}: empty option found")
        if not (17 <= qn <= 26) and not stem:
            raise RuntimeError(f"{code} Q{qn}: empty stem found")

        topic, mechanism, strategy = section_meta(qn)
        q_obj: dict[str, object] = {
            "num": qn,
            "topic": topic,
            "mechanism": mechanism,
            "stem": stem,
            "options": opts,
            "correct": ans_map[qn],
            "strategy": strategy,
        }
        if qn in q_to_passage:
            q_obj["passageId"] = q_to_passage[qn]
        q_by_num[qn] = q_obj

    ordered_qs: list[dict[str, object]] = []
    for n in range(1, 81):
        if n not in q_by_num:
            raise RuntimeError(f"{code}: missing Q{n}")
        ordered_qs.append(q_by_num[n])

    return {
        "id": exam_id,
        "code": code,
        "date": date_label,
        "title": f"{code} — İngilizce ({date_label})",
        "sections": SECTIONS_TEMPLATE,
        "passages": passages,
        "questions": ordered_qs,
    }


def main() -> int:
    exams: list[dict[str, object]] = []
    next_id = 1

    for code, date_label, pdf_path, ans_page, json_path in VISION_EXAMS:
        if not pdf_path.exists():
            print(f"ERROR: Missing PDF: {pdf_path}", file=sys.stderr)
            return 1
        if not json_path.exists():
            print(f"ERROR: Missing extracted JSON: {json_path}", file=sys.stderr)
            return 1
        ex = load_vision_exam(next_id, code, date_label, pdf_path, ans_page, json_path)
        exams.append(ex)
        print(f"Loaded {code} ({date_label}): {len(ex['questions'])} questions, {len(ex['passages'])} passages")
        next_id += 1

    for code, date_label, pdf_path in BUILT_IN_EXAMS:
        if not pdf_path.exists():
            print(f"ERROR: Missing PDF: {pdf_path}", file=sys.stderr)
            return 1
        ex = parse_yds_pdf(next_id, code, date_label, pdf_path)
        exams.append(ex)
        print(f"Parsed {code} ({date_label}): {len(ex['questions'])} questions, {len(ex['passages'])} passages")
        next_id += 1

    # Optional future PDFs dropped into <project_root>/pdfs/yds/
    if EXTRA_PDF_DIR.exists():
        for pdf_path in sorted(EXTRA_PDF_DIR.glob("*.pdf")):
            code = pdf_path.stem
            ex = parse_yds_pdf(next_id, code, "PDF", pdf_path)
            exams.append(ex)
            print(f"Parsed extra {code}: {len(ex['questions'])} questions, {len(ex['passages'])} passages")
            next_id += 1

    payload = {"exams": exams}
    header = (
        "/* YDS Denemeleri — Gerçek ÖSYM İngilizce Çıkmış Sınavları\n"
        "   Oluşturan: scripts/parse_yds_pdfs.py (PyMuPDF filigran temizlemeli + görsel aktarımlı JSON)\n"
        "   Yeni YDS PDF'i eklemek için pdfs/yds/ klasörüne koyup scripts/parse_yds_pdfs.py çalıştırın. */\n"
    )
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(
        header + "window.YDS = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUT_PATH} ({OUT_PATH.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

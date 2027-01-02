"""
Reader at Work I (METU) OCR PDF -> data/book.js ayrıştırıcısı (PyMuPDF / fitz).
Kullanım:
  python scripts/parse_book.py "path/to/www.ingilizcecin.com-reader-at-work-1-12377.pdf"
"""

import difflib
import json
import re
import sys
from pathlib import Path

import fitz

DEFAULT_PDF = r"C:\Users\ataka\Desktop\www.ingilizcecin.com-reader-at-work-1-12377.pdf"
OUT_JS = Path(__file__).resolve().parent.parent / "public" / "data" / "book.js"


def norm_title(s: str) -> str:
    s = s.upper()
    s = s.replace("İ", "I").replace("Ğ", "G").replace("Ş", "S").replace("Ü", "U").replace("Ö", "O").replace("Ç", "C")
    s = re.sub(r"[^A-Z0-9\s]", " ", s)
    return re.sub(r"\s+", " ", s).strip()


OCR_REPLACEMENTS = [
    ("Lord Bath. & is about 400 years old.", "Lord Bath. It is about 400 years old."),
    ("Come lo ihc Old England Restaurant in Nailsca", "Come to the Old England Restaurant in Nailsea"),
    ("Do you want lo book a table?", "Do you want to book a table?"),
    ("Nailsca, near Bristol", "Nailsea, near Bristol"),
    ("Our meals arc fantastic. They arc", "Our meals are fantastic. They are"),
    ("have a good lime with", "have a good time with"),
    ("Whi^h to more economical", "Which is more economical"),
    ("correcl|y a nd satisfactorliy", "correctly and satisfactorily"),
    ("envnonmenta;afety", "environmental safety"),
    ("Why ar* the meals", "Why are the meals"),
]


def clean_ocr_text(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    s = s.replace(" ,", ",").replace(" .", ".").replace(" ;", ";").replace(" ?", "?").replace(" !", "!")
    s = re.sub(r"(______\s*)+", "______ ", s)
    for bad, good in OCR_REPLACEMENTS:
        if bad in s:
            s = s.replace(bad, good)
    return s.strip()


def format_title(t: str) -> str:
    words = t.split()
    minor = {"a", "an", "the", "and", "or", "of", "in", "on", "at", "to", "for", "from", "by", "with", "vs.", "vs"}
    out = []
    for idx, w in enumerate(words):
        if re.match(r"^(U\.S\.|D\.H\.|TV|II|III|IV)$", w):
            out.append(w)
        elif idx > 0 and w.lower() in minor:
            out.append(w.lower())
        else:
            out.append(w.capitalize() if w.isupper() else w)
    return " ".join(out)


def parse_toc(doc: fitz.Document) -> list[dict]:
    """PDF 4-9 arası İçindekiler sayfalarından (1..204) başlık ve kitap sayfa numarasını çıkarır."""
    entries = []
    for pno in range(3, 9):
        d = doc[pno].get_text("dict")
        rows = []
        for b in d["blocks"]:
            if b["type"] != 0:
                continue
            for ln in b["lines"]:
                txt = "".join(s["text"] for s in ln["spans"]).strip()
                if not txt:
                    continue
                rows.append((ln["bbox"][1], ln["bbox"][0], txt))
        rows.sort()
        grouped = []
        for y0, x0, txt in rows:
            if grouped and abs(grouped[-1][0] - y0) <= 6.5:
                grouped[-1][1].append((x0, txt))
            else:
                grouped.append([y0, [(x0, txt)]])
        for _, cols in grouped:
            cols.sort()
            num_s = "".join(t for x, t in cols if x < 150).strip()
            title_s = " ".join(t for x, t in cols if 150 <= x < 445).strip()
            page_s = "".join(t for x, t in cols if x >= 445).strip()
            if title_s in ("CONTENTS", "Foreword", "Acknowledgements", "INDEX OF TITLES"):
                continue
            if re.match(r"^[ivxlcdm]+$", page_s, re.I) or re.match(r"^[ivxlcdm]+$", title_s, re.I):
                continue
            if num_s and re.match(r"^\d+$", num_s):
                entries.append(
                    {
                        "num": int(num_s),
                        "title": title_s,
                        "bookPage": int(re.sub(r"\D", "", page_s)) if re.search(r"\d", page_s) else None,
                    }
                )
            elif title_s and entries:
                entries[-1]["title"] = (entries[-1]["title"] + " " + title_s).strip()
                if page_s and re.search(r"\d", page_s):
                    entries[-1]["bookPage"] = int(re.sub(r"\D", "", page_s))
    fixes = {
        "HOME SWEfeT HOME": "HOME SWEET HOME",
        "POLYMER BA'iTERIES FOR ELECTRIC VEHICLES": "POLYMER BATTERIES FOR ELECTRIC VEHICLES",
        "LE'ITER FROM FAMILY FRIENDS AGENCY": "LETTER FROM FAMILY FRIENDS AGENCY",
    }
    for e in entries:
        e["title"] = fixes.get(e["title"], e["title"])
    return entries


def detect_book_pages(doc: fitz.Document) -> list[tuple[int, int | None, bool]]:
    """PDF 13..352 sayfaları için (pdf_page_1idx, book_page, is_duplicate) listesi döner."""
    raw = []
    for pno in range(12, 352):
        d = doc[pno].get_text("dict")
        cands = []
        for b in d["blocks"]:
            if b["type"] != 0:
                continue
            for ln in b["lines"]:
                txt = "".join(s["text"] for s in ln["spans"]).strip()
                x0, y0, _, _ = ln["bbox"]
                if y0 > 695 and 180 < x0 < 390 and re.match(r"^\d{1,3}['’.,]?$", txt):
                    cands.append((y0, int(re.sub(r"\D", "", txt))))
        bp = sorted(cands)[-1][1] if cands else None
        raw.append([pno + 1, bp])

    for i, item in enumerate(raw):
        if item[1] is None:
            prev_bp = raw[i - 1][1] if i > 0 else None
            next_bp = raw[i + 1][1] if i + 1 < len(raw) else None
            if prev_bp is not None and next_bp is not None and next_bp - prev_bp == 2:
                item[1] = prev_bp + 1
            elif prev_bp is not None:
                item[1] = prev_bp + 1

    seen_bp = set()
    out = []
    for pno1, bp in raw:
        dup = bp is not None and bp in seen_bp
        if bp is not None:
            seen_bp.add(bp)
        out.append((pno1, bp, dup))
    return out


def extract_page_lines(page: fitz.Page, pdf_pno: int, book_page: int | None) -> list[dict]:
    """Bir PDF sayfasındaki satırları koordinat ve font bilgisiyle çıkarır."""
    d = page.get_text("dict")
    lines = []
    for b in d["blocks"]:
        if b["type"] != 0:
            continue
        for ln in b["lines"]:
            spans = [s for s in ln["spans"] if s["text"].strip()]
            if not spans:
                continue
            spans.sort(key=lambda s: s["bbox"][0])
            parts = []
            max_gap = 0.0
            for idx, s in enumerate(spans):
                if idx > 0:
                    gap = s["bbox"][0] - spans[idx - 1]["bbox"][2]
                    max_gap = max(max_gap, gap)
                    if gap > 38:
                        parts.append(" ______ ")
                    elif gap > 2:
                        parts.append(" ")
                parts.append(s["text"])
            raw_txt = "".join(parts).strip()
            if not raw_txt:
                continue
            x0 = spans[0]["bbox"][0]
            y0 = ln["bbox"][1]
            x1 = spans[-1]["bbox"][2]
            sz = max(s["size"] for s in spans)
            flags = max(s["flags"] for s in spans)

            if y0 > 695 and 180 < x0 < 390 and re.match(r"^\d{1,3}['’.,]?$", raw_txt):
                continue

            lines.append(
                {
                    "pdfPage": pdf_pno,
                    "bookPage": book_page,
                    "x0": x0,
                    "y0": y0,
                    "x1": x1,
                    "size": sz,
                    "bold": bool(flags & 16),
                    "italic": bool(flags & 2),
                    "text": re.sub(r"\s+", " ", raw_txt).strip(),
                    "maxGap": max_gap,
                }
            )
    if pdf_pno == 18:
        top = sorted([r for r in lines if r["y0"] < 100], key=lambda r: (round(r["y0"] / 4.0), r["x0"]))
        left_col = sorted([r for r in lines if 100 <= r["y0"] < 470 and r["x0"] < 300], key=lambda r: (round(r["y0"] / 4.0), r["x0"]))
        right_col = sorted([r for r in lines if 100 <= r["y0"] < 470 and r["x0"] >= 300], key=lambda r: (round(r["y0"] / 4.0), r["x0"]))
        bottom = sorted([r for r in lines if r["y0"] >= 470], key=lambda r: (round(r["y0"] / 4.0), r["x0"]))
        return top + left_col + right_col + bottom
    lines.sort(key=lambda r: (round(r["y0"] / 4.0), r["x0"]))
    return lines


def find_passage_starts(all_lines: list[dict], toc: list[dict]) -> list[dict]:
    """TOC rehberliğinde metin başlangıç indekslerini bulur."""
    toc_by_num = {e["num"]: e for e in toc}
    starts = {}

    for idx, ln in enumerate(all_lines):
        t = re.sub(r"[_.\s]+$", "", ln["text"].strip())
        if ln["size"] >= 20 and re.match(r"^\d{1,3}$", t):
            num = int(t)
            if num in toc_by_num and num not in starts:
                bp = ln["bookPage"]
                exp_bp = toc_by_num[num]["bookPage"]
                if exp_bp is None or bp is None or abs(bp - exp_bp) <= 4:
                    starts[num] = idx

    for e in toc:
        num = e["num"]
        if num < 3 or num in starts:
            continue
        exp_bp = e["bookPage"]
        target_norm = norm_title(e["title"].split("&")[0])
        if not target_norm:
            continue
        best_idx = None
        best_score = 0.0
        for idx, ln in enumerate(all_lines):
            if ln["bookPage"] is not None and exp_bp is not None and abs(ln["bookPage"] - exp_bp) > 3:
                continue
            txt = ln["text"].strip()
            letters = [c for c in txt if c.isalpha()]
            if len(letters) < 3:
                continue
            upper_ratio = sum(c.isupper() for c in letters) / len(letters)
            if upper_ratio < 0.75 and ln["size"] < 16.5:
                continue
            cand_norm = norm_title(txt)
            score = difflib.SequenceMatcher(None, target_norm, cand_norm).ratio()
            if cand_norm == target_norm or (len(cand_norm) >= 6 and target_norm.startswith(cand_norm)):
                score = max(score, 0.92)
            if score > best_score and score >= 0.78:
                best_score = score
                best_idx = idx
        if best_idx is not None:
            if best_idx > 0 and re.match(r"^\d{1,3}[_.]?$", all_lines[best_idx - 1]["text"].strip()):
                best_idx -= 1
            starts[num] = best_idx

    return [{"num": num, "startIdx": idx, "toc": toc_by_num[num]} for num, idx in sorted(starts.items(), key=lambda kv: kv[1])]


def strip_margin_line_numbers(lines: list[dict]) -> list[dict]:
    # Sayfa bazında sol marj hesapla (tek/çift sayfa tarama kayması kenar numaralarını kaçırmasın)
    by_page: dict[int, list[float]] = {}
    for ln in lines:
        if len(ln["text"]) > 25 and not re.match(r"^(\d{1,2}|[a-e]|i{1,3}|iv)\s*[.)]", ln["text"].strip()):
            by_page.setdefault(ln["pdfPage"], []).append(ln["x0"])

    page_base: dict[int, float] = {}
    for pno, xs in by_page.items():
        xs.sort()
        page_base[pno] = xs[len(xs) // 2]

    out = []
    for ln in lines:
        t = ln["text"].strip()
        base_x = page_base.get(ln["pdfPage"])
        if base_x is not None and re.match(r"^\d{1,3}$", t) and ln["size"] < 20:
            val = int(t)
            if val % 5 == 0 and 5 <= val <= 150 and ln["x0"] < base_x - 10:
                continue
        out.append(ln)
    return out


def find_question_boundary(rest: list[dict], body_font: float) -> int:
    """Soruların başladığı ilk satır indeksini döner."""
    for k, ln in enumerate(rest):
        if k == 0:
            continue
        t = ln["text"].strip()
        # Açık soru bölümü başlığı: A. / B. + büyük harfle başlayan yönerge veya yalnız harf
        if re.match(r"^([A-F])\.\s*(?:[A-Z][a-z]|$)", t) and not re.match(r"^(A\.M\.|P\.M\.|U\.S\.)", t, re.I):
            return k
        # Açık soru yönergesi (font farkı şart değil)
        if re.match(
            r"^(Mark the|Answer the|Choose the|Complete the|Fill in|Match the|Read the|Write |Find |Study the|Circle |Give |List |Decide |State |What do the following)\b",
            t,
        ):
            return k
        # Doğrudan "1. ..." sorusu (font gövdeden küçükse VEYA arkasından 2. geliyorsa)
        if re.match(r"^1\s*[.)]\s+\S+", t):
            has_q2 = any(re.match(r"^2\s*[.)]\s+", rest[m]["text"].strip()) for m in range(k + 1, min(len(rest), k + 14)))
            if has_q2 or ln["size"] <= body_font - 0.5 or t.endswith("?"):
                return k
    return len(rest)


def split_passage_sections(lines: list[dict], toc_entry: dict) -> dict:
    lines = strip_margin_line_numbers(lines)
    i = 0
    num = toc_entry["num"]
    if i < len(lines) and re.match(r"^\d{1,3}[_.]?$", lines[i]["text"].strip()):
        i += 1
    while i < len(lines):
        t = lines[i]["text"].strip()
        letters = [c for c in t if c.isalpha()]
        upper_ratio = (sum(c.isupper() for c in letters) / len(letters)) if letters else 0
        if i < 4 and (lines[i]["size"] >= 16.5 or (upper_ratio >= 0.82 and len(t) <= 65 and not t.endswith("."))):
            i += 1
        else:
            break

    rest = lines[i:]
    body_sizes = [ln["size"] for ln in rest if len(ln["text"]) > 35]
    body_font = sorted(body_sizes)[len(body_sizes) // 2] if body_sizes else 15.0

    q_idx = find_question_boundary(rest, body_font)
    body_lines = rest[:q_idx]
    q_lines = rest[q_idx:]

    footnotes = []
    clean_body_lines = []
    for ln in body_lines:
        t = ln["text"].strip()
        m = re.match(r"^[*'•]?\s*([A-Za-z][A-Za-z\s'-]{1,25}):\s*(.+)$", t)
        if m and ln["size"] <= body_font - 1.5 and len(t) < 70:
            footnotes.append({"word": m.group(1).strip(), "meaning": m.group(2).strip()})
        else:
            clean_body_lines.append(ln)

    paragraphs = merge_paragraphs(clean_body_lines)
    q_sections = parse_question_lines(q_lines)

    book_pages = sorted({ln["bookPage"] for ln in lines if ln["bookPage"] is not None})
    page_label = (
        f"{book_pages[0]}–{book_pages[-1]}"
        if len(book_pages) > 1
        else str(book_pages[0] if book_pages else (toc_entry["bookPage"] or ""))
    )

    return {
        "num": num,
        "title": format_title(toc_entry["title"]),
        "rawTitle": toc_entry["title"],
        "bookPage": page_label,
        "paragraphs": paragraphs,
        "footnotes": footnotes,
        "sections": q_sections,
    }


def merge_paragraphs(lines: list[dict]) -> list[str]:
    if not lines:
        return []
    by_page = {}
    for ln in lines:
        by_page.setdefault(ln["pdfPage"], []).append(ln)

    page_margins = {}
    page_right = {}
    for pno, pls in by_page.items():
        xs = sorted(ln["x0"] for ln in pls if len(ln["text"]) > 15)
        x1s = [ln["x1"] for ln in pls]
        page_margins[pno] = xs[len(xs) // 4] if xs else min(ln["x0"] for ln in pls)
        page_right[pno] = max(x1s) if x1s else 500.0

    paras = []
    cur = ""
    prev = None

    for ln in lines:
        t = ln["text"].strip()
        if not t:
            continue
        pno = ln["pdfPage"]
        margin = page_margins[pno]
        right_max = page_right[pno]

        is_indented = (ln["x0"] - margin) >= 10.0
        same_page_gap = prev is not None and prev["pdfPage"] == pno and (ln["y0"] - prev["y0"]) > (ln["size"] * 1.45)
        prev_short_end = (
            prev is not None
            and prev["x1"] < right_max - 65
            and bool(re.search(r'[.!?:"\')]$', prev["text"].strip()))
        )

        starts_new = (not cur) or is_indented or same_page_gap or prev_short_end
        if starts_new and cur:
            paras.append(clean_ocr_text(cur))
            cur = t
        elif cur:
            if cur.endswith("-") and not cur.endswith(" -") and t and t[0].islower():
                cur = cur[:-1] + t
            else:
                cur = cur + " " + t
        else:
            cur = t
        prev = ln

    if cur:
        paras.append(clean_ocr_text(cur))
    return paras


def classify_skill(text: str, section_inst: str = "") -> str:
    t = (text + " " + section_inst).lower()
    if re.search(r"correct order|sequence|chronological", t):
        return "order"
    if re.search(r"refers?\s+to|referr?ing\s+to|\bline\s+\d+,\s*['‘’\"]", t):
        if "refers" in t:
            return "reference"
        return "vocab"
    if re.search(r"true\s*\(t\)|false\s*\(f\)|true\s*/\s*false", t):
        return "tf"
    if re.search(r"main idea|mainly about|best title|purpose of", t):
        return "main"
    if re.search(r"closest in meaning|synonym|antonym|opposite|vocabulary|definition|\bmeans\b", t):
        return "vocab"
    if re.search(r"infer|imply|implies|suggest|conclude|probably", t):
        return "inference"
    return "detail"


def parse_question_lines(q_lines: list[dict]) -> list[dict]:
    if not q_lines:
        return []

    # Boşluk doldurma soruları: ayrı satırda çok sağda kalan kısa devamları "______ " ile işaretle
    q_xs = [ln["x0"] for ln in q_lines if re.match(r"^\d{1,2}\s*[.)]", ln["text"].strip())]
    q_left = min(q_xs) if q_xs else 60.0

    sections = []
    cur_sec = {"label": "", "instruction": "", "events": [], "items": []}

    def push_sec():
        nonlocal cur_sec
        if cur_sec["instruction"] or cur_sec["items"] or cur_sec["events"]:
            sections.append(cur_sec)
        cur_sec = {"label": "", "instruction": "", "events": [], "items": []}

    cur_q = None
    in_events_list = False

    def flush_q():
        nonlocal cur_q
        if cur_q:
            cur_q["q"] = clean_ocr_text(cur_q["q"])
            expanded_opts = []
            for o in cur_q["options"]:
                cleaned = re.sub(r"\s*______\s*(?=[a-e]\)\s)", " ", clean_ocr_text(o))
                parts = [pt.strip() for pt in re.split(r"\s+(?=[a-e]\)\s)", cleaned) if pt.strip()]
                if len(parts) >= 2:
                    expanded_opts.extend(re.sub(r"\s*______\s*$", "", pt).strip() for pt in parts)
                else:
                    expanded_opts.append(clean_ocr_text(o))
            cur_q["options"] = expanded_opts
            if len(cur_q["options"]) == 1:
                cur_q["q"] = clean_ocr_text(cur_q["q"] + " " + cur_q["options"][0])
                cur_q["options"] = []
            if not cur_q["options"] and "tf" in classify_skill("", cur_sec["instruction"]):
                cur_q["type"] = "tf"
                cur_q["options"] = ["T (True)", "F (False)"]
            elif cur_q["options"]:
                cur_q["type"] = "mcq"
            else:
                cur_q["type"] = "open"
            cur_q["skill"] = classify_skill(cur_q["q"], cur_sec["instruction"])
            cur_sec["items"].append(cur_q)
            cur_q = None

    for ln in q_lines:
        t = ln["text"].strip()
        if not t:
            continue

        # A. / B. / C. bölüm başlığı (OCR bazen ',' kullanır veya önceki soruya yapıştırır)
        m_inline_sec = re.search(
            r"\.?\s*([A-F])[.,]\s+((?:Mark|Answer|Choose|Complete|Fill|Match|Read|Write|Find|Study|What do|Below)\b.*)$",
            t,
        )
        if m_inline_sec and m_inline_sec.start() > 0:
            prefix_t = t[: m_inline_sec.start()].strip()
            if prefix_t and cur_q is not None:
                if cur_q["options"]:
                    cur_q["options"][-1] += " " + prefix_t
                else:
                    cur_q["q"] = (cur_q["q"] + " " + prefix_t).strip()
            flush_q()
            push_sec()
            cur_sec["label"] = m_inline_sec.group(1)
            cur_sec["instruction"] = m_inline_sec.group(2).strip()
            in_events_list = False
            continue

        m_sec = re.match(r"^([A-F])[.,]\s*((?:Mark|Answer|Choose|Complete|Fill|Match|Read|Write|Find|Study|What do|Below)\b.*)$", t)
        if not m_sec:
            m_sec = re.match(r"^([A-F])\.\s*(.*)$", t)
        if m_sec and not re.match(r"^(A\.M\.|P\.M\.|U\.S\.)", t, re.I) and (len(t) <= 3 or re.match(r"^[A-Z]", m_sec.group(2))):
            flush_q()
            push_sec()
            cur_sec["label"] = m_sec.group(1)
            cur_sec["instruction"] = m_sec.group(2).strip()
            in_events_list = False
            continue

        if (
            cur_q is None
            and not cur_sec["items"]
            and re.match(r"^(Mark|Answer|Choose|Complete|Fill|Match|Read|Write|Find|Study|Circle|What do)\b", t)
        ):
            cur_sec["instruction"] = (cur_sec["instruction"] + " " + t).strip()
            continue

        m_ev = re.match(r"^([a-h])\)\s*(.+)$", t)
        if m_ev and cur_q is None and ("order" in cur_sec["instruction"].lower() or "list of the events" in cur_sec["instruction"].lower()):
            in_events_list = True
            cur_sec["events"].append({"key": m_ev.group(1), "text": clean_ocr_text(m_ev.group(2))})
            continue

        m_rom = re.match(r"^(i{1,3}|iv|v)\)\s*(.+)$", t, re.I)
        if m_rom and in_events_list and cur_q is None:
            cur_q = {"id": "1", "q": cur_sec["instruction"] or "Choose the correct order:", "options": [], "events": cur_sec["events"][:]}
            cur_sec["events"] = []
            in_events_list = False
            cur_q["options"].append(f"{m_rom.group(1).lower()}) {m_rom.group(2).strip()}")
            continue
        if m_rom and cur_q is not None and cur_q.get("events"):
            cur_q["options"].append(f"{m_rom.group(1).lower()}) {m_rom.group(2).strip()}")
            continue

        m_q = re.match(r"^(\d{1,2})\s*[.)]\s*(.*)$", t)
        if m_q and int(m_q.group(1)) <= 20:
            flush_q()
            cur_q = {"id": m_q.group(1), "q": m_q.group(2).strip(), "options": []}
            continue

        m_opt = re.match(r"^[.•*]?\s*([a-e])\s*\)\s*(.+)$", t)
        if m_opt and cur_q is not None:
            cur_q["options"].append(f"{m_opt.group(1)}) {m_opt.group(2).strip()}")
            continue

        if cur_q is not None:
            if cur_q["options"]:
                cur_q["options"][-1] += " " + t
            else:
                # Eğer devam satırı boşluktan sonra çok sağda başlıyorsa önüne ______ ekle
                if ln["x0"] > q_left + 130 and len(t) <= 35:
                    cur_q["q"] = (cur_q["q"] + " ______ " + t).strip()
                else:
                    cur_q["q"] = (cur_q["q"] + " " + t).strip()
        elif in_events_list and cur_sec["events"]:
            cur_sec["events"][-1]["text"] = clean_ocr_text(cur_sec["events"][-1]["text"] + " " + t)
        elif cur_sec["instruction"]:
            cur_sec["instruction"] = clean_ocr_text(cur_sec["instruction"] + " " + t)

    flush_q()
    push_sec()
    return sections


def match_ak_header(line: str, toc: list[dict], min_num: int) -> int | None:
    """Cevap anahtarındaki başlık satırını TOC ile doğrulayarak metin numarasını döner."""
    m = re.match(r"^([0-9IlO$* ]{1,5})[.*:,]\s*([A-Z][A-Z0-9\s\'\-:?,&/().!*]+)$", line)
    if not m:
        return None
    raw_num, raw_title = m.group(1), m.group(2)
    cand_norm = norm_title(raw_title)
    if len(cand_norm) < 3:
        return None
    num_digits = raw_num.replace("I", "1").replace("l", "1").replace("O", "0").replace("$", "5").replace("*", "")
    num_digits = re.sub(r"\D", "", num_digits)
    parsed_num = int(num_digits) if num_digits else None

    best_num = None
    best_score = 0.0
    for e in toc:
        if e["num"] < min_num:
            continue
        if parsed_num is not None and abs(e["num"] - parsed_num) > 15 and e["num"] != parsed_num:
            continue
        t_norm = norm_title(e["title"])
        score = difflib.SequenceMatcher(None, t_norm, cand_norm).ratio()
        if t_norm.startswith(cand_norm) or cand_norm.startswith(t_norm[:12]):
            score = max(score, 0.88)
        if parsed_num == e["num"] and score >= 0.50:
            score += 0.22
        if score > best_score:
            best_score = score
            best_num = e["num"]
    return best_num if best_score >= 0.68 else None


def normalize_ak_line(s: str) -> str:
    # Yaygın OCR başlangıç hataları: "!. " -> "1. ", "I " -> "1. ", "i4." -> "14.", "S." -> "3."
    s = re.sub(r"^(?:!|l|I)(?=[.\s])", "1", s)
    s = re.sub(r"^i(\d)\b", r"1\1", s)
    s = re.sub(r"\s+(?:l|I)\s*[.,]", " 1.", s)
    # "T-5 T" veya "F-5 F" gibi birleşmiş T/F çiftlerini ayır
    s = re.sub(r"\b([TFtf])[-–](\d{1,2})\s+([TFtf])\b", r"\1 \2. \3", s)
    return s


def parse_answer_keys(doc: fitz.Document, toc: list[dict]) -> dict[int, dict]:
    ak = {}
    cur_num = None
    cur_sec = ""
    cur_q = None
    min_num = 1

    for pno in range(357, len(doc)):
        txt = doc[pno].get_text("text")
        for raw_ln in txt.splitlines():
            s = raw_ln.strip()
            if not s:
                continue
            hdr_num = match_ak_header(s, toc, min_num)
            if hdr_num is not None:
                cur_num = hdr_num
                min_num = hdr_num
                cur_sec = ""
                cur_q = None
                ak.setdefault(cur_num, {"sections": {}})
                continue
            if cur_num is None:
                continue

            m_sec = re.match(r"^([A-F])(?:\s+Sequencing)?\s*[:.,]\s*(.*)$", s)
            if m_sec and not re.match(r"^[A-F]\.\s*[a-z]{3,}", s):
                cur_sec = m_sec.group(1)
                cur_q = None
                rest = m_sec.group(2).strip()
                if rest:
                    s = rest
                else:
                    continue
            elif re.match(r"^[A-F]$", s):
                cur_sec = s
                cur_q = None
                continue

            norm_s = normalize_ak_line(s)

            m_seq = re.search(r"\b(i{1,3}|iv)\s*[.)]\s*([a-h](?:\s*[,.]\s*[a-h])+)", norm_s, re.I)
            if m_seq:
                sec_map = ak[cur_num]["sections"].setdefault(cur_sec, {})
                sec_map["1"] = m_seq.group(1).lower()
                cur_q = None
                continue

            pairs = re.findall(r"(\d{1,2})\s*[.,:]?\s*([a-d]|T|F|t|f)(?=\s+\d|\s*$)", norm_s)
            if pairs and len("".join(p[0] + p[1] for p in pairs)) >= len(norm_s.replace(" ", "")) * 0.40:
                sec_map = ak[cur_num]["sections"].setdefault(cur_sec, {})
                for qn, ans in pairs:
                    sec_map[qn] = ans.upper() if ans in ("T", "F", "t", "f") else ans.lower()
                cur_q = None
                continue

            # Numaralı açık uçlu cevap ("1. ...", "4 She is...", "7 the neighbours")
            m_oq = re.match(r"^(\d{1,2})(?:\s*[.)\-:]|\s+(?=[A-Za-z(]))\s*(.+)$", norm_s)
            if m_oq and 1 <= int(m_oq.group(1)) <= 20:
                cur_q = m_oq.group(1)
                sec_map = ak[cur_num]["sections"].setdefault(cur_sec, {})
                sec_map[cur_q] = m_oq.group(2).strip()
            elif cur_q is not None:
                sec_map = ak[cur_num]["sections"].setdefault(cur_sec, {})
                sec_map[cur_q] = (sec_map.get(cur_q, "") + " " + s).strip()

    return ak


def attach_answers(passages: list[dict], ak: dict[int, dict]) -> None:
    for p in passages:
        entry = ak.get(p["num"])
        if not entry:
            continue
        sec_map_all = entry["sections"]
        for sec in p["sections"]:
            s_lbl = sec["label"]
            s_ans = sec_map_all.get(s_lbl) or (sec_map_all.get("") if len(p["sections"]) == 1 else {}) or {}
            for q in sec["items"]:
                ans = s_ans.get(q["id"])
                if not ans:
                    continue
                q["answerText"] = ans
                if q["type"] == "mcq":
                    for idx, opt in enumerate(q["options"]):
                        m = re.match(r"^([a-e]|i{1,3}|iv)\)", opt.strip(), re.I)
                        if m and m.group(1).lower() == ans.lower():
                            q["answer"] = idx
                            break
                elif q["type"] == "tf":
                    if ans.upper().startswith("T"):
                        q["answer"] = 0
                    elif ans.upper().startswith("F"):
                        q["answer"] = 1
                else:
                    q["answer"] = ans


def main():
    pdf_path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_PDF
    doc = fitz.open(pdf_path)

    toc = parse_toc(doc)
    page_info = detect_book_pages(doc)

    all_lines = []
    prev_bp = None
    skip_until_big_header = False

    for pno1, bp, is_dup in page_info:
        if is_dup:
            continue
        pls = extract_page_lines(doc[pno1 - 1], pno1, bp)
        if prev_bp is not None and bp is not None and bp - prev_bp > 1:
            skip_until_big_header = True
        if skip_until_big_header:
            cut = None
            for k, ln in enumerate(pls):
                if ln["size"] >= 20 and re.match(r"^\d{1,3}[_.]?$", ln["text"].strip()):
                    cut = k
                    break
            if cut is not None:
                pls = pls[cut:]
                skip_until_big_header = False
            else:
                pls = []
        all_lines.extend(pls)
        if bp is not None:
            prev_bp = bp

    starts = find_passage_starts(all_lines, toc)
    passages = []
    for idx, st in enumerate(starts):
        end_idx = starts[idx + 1]["startIdx"] if idx + 1 < len(starts) else len(all_lines)
        chunk = all_lines[st["startIdx"] : end_idx]
        p_obj = split_passage_sections(chunk, st["toc"])
        n = p_obj["num"]
        band_start = ((n - 1) // 30) * 30 + 1
        band_end = min(204, band_start + 29)
        p_obj["chapter"] = f"Texts {band_start}–{band_end}"
        passages.append(p_obj)

    passages = [p for p in passages if any(s["items"] for s in p["sections"])]
    ak = parse_answer_keys(doc, toc)
    attach_answers(passages, ak)

    print(f"TOC entries: {len(toc)}")
    print(f"Extracted passages: {len(passages)} (first={passages[0]['num']} {passages[0]['title']}, last={passages[-1]['num']} {passages[-1]['title']})")
    no_para = [p["num"] for p in passages if not p["paragraphs"]]
    no_q = [p["num"] for p in passages if not p["sections"]]
    total_q = sum(len(s["items"]) for p in passages for s in p["sections"])
    with_ans = sum(1 for p in passages for s in p["sections"] for q in s["items"] if "answer" in q or "answerText" in q)
    print(f"Empty paragraphs: {no_para}")
    print(f"Empty questions: {no_q}")
    print(f"Total questions: {total_q}, with answer key: {with_ans}")

    for check_n in (3, 143, 189):
        hit = next((p for p in passages if p["num"] == check_n), None)
        if hit:
            print(f"\n--- CHECK #{check_n}: {hit['title']} (p. {hit['bookPage']}) ---")
            print("Paragraphs:", len(hit["paragraphs"]), "| first:", hit["paragraphs"][0][:110])
            print("Sections:", [(s["label"], s["instruction"][:55], len(s["items"])) for s in hit["sections"]])
            for s in hit["sections"]:
                for q in s["items"][:3]:
                    print("  Q:", q["id"], q["type"], q["skill"], "|", q["q"][:75], "| ans:", q.get("answer"), "|", str(q.get("answerText"))[:50])

    OUT_JS.parent.mkdir(parents=True, exist_ok=True)
    header_comment = (
        "/* Reader at Work I — PyMuPDF (fitz) ile PDF'ten paragraf & soru yapısına göre ayrıştırıldı.\n"
        "   Oluşturan: scripts/parse_book.py */\n"
    )
    OUT_JS.write_text(header_comment + "window.BOOK = " + json.dumps(passages, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"\nWrote {OUT_JS} ({OUT_JS.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()

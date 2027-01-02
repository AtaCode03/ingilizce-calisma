"""Extract 1,500 unique vocabulary words (100 units × 15 words) from
Zafer Hoca Dil Akademisi — En Çok Kullanılan 1500 Kelime Modülü PDF
into public/data/vocab.js for zero-build browser loading.
"""

from __future__ import annotations

import json
import pathlib
import re
import sys

import fitz

PDF_PATH = pathlib.Path(
    r"C:\Users\ataka\.gemini\antigravity\brain\e20b851e-2c6b-4967-8730-8dbecf11dd16"
    r"\.user_uploaded\media_1798834327534_11a04951.pdf"
)
OUT_PATH = pathlib.Path(r"C:\Users\ataka\Desktop\İngilizce\public\data\vocab.js")

TURKISH_CHARS_RE = re.compile(r"[çğıöşüÇĞİÖŞÜ]")
PARTICLE_TOKENS = {
    "up", "down", "out", "in", "on", "off", "to", "for", "of", "with",
    "into", "over", "away", "back", "about", "by", "from", "at", "a",
    "an", "the", "one's",
}
MANUAL_OVERRIDES = {
    1792: ("Punctuality", "Being on time", "dakiklik"),
    1894: ("Sphere", "Globe", "küre"),
    1901: ("Lingered", "Stayed late", "oyalanmak"),
    1950: ("Tramped", "Walked heavily", "kuvvetli adımla yürümek"),
    1961: ("Tunnel", "Underground passageway", "tünel"),
}
NON_SYN_HEADS = {"Prior", "Put", "Refrain", "Stem", "Susceptible", "Look", "Rule"}


def clean_text(s: str | None) -> str:
    if not s:
        return ""
    s = s.replace("\ufffd", "-")
    s = s.replace("`", "'").replace("**", "")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def clean_meaning(s: str | None) -> str:
    s = clean_text(s)
    # Fix missing spaces around numbered senses like "1) Cıvata2)Sürgü"
    s = re.sub(r"(\S)([2-9]\))", r"\1 \2", s)
    s = re.sub(r"([1-9]\))(\S)", r"\1 \2", s)
    s = re.sub(r"\s+", " ", s).strip(" ,;")
    return s


def clean_pron(s: str | None) -> str:
    s = clean_text(s)
    return s.strip("/ ").strip()


def split_exam_nocolon(text: str) -> tuple[str, str, str]:
    tokens = text.split(" ")
    split_idx = 1
    while split_idx < len(tokens):
        tok = tokens[split_idx]
        if TURKISH_CHARS_RE.search(tok):
            break
        if tok[0].isupper() or tok in PARTICLE_TOKENS:
            split_idx += 1
            continue
        break

    en_tokens = tokens[:split_idx]
    tr = " ".join(tokens[split_idx:]).strip(" ,;")
    syn = ""

    # Separate trailing capitalized English synonym if present
    # e.g. "Insolent Rude" -> en="Insolent", syn="Rude"
    # e.g. "Look up to Respect" -> en="Look up to", syn="Respect"
    if len(en_tokens) >= 2 and en_tokens[-1][0].isupper():
        last = en_tokens[-1].strip(" ,;")
        head = " ".join(en_tokens[:-1]).strip(" ,;")
        if head and (head.split()[0] not in NON_SYN_HEADS or len(en_tokens) >= 3):
            en_tokens = en_tokens[:-1]
            syn = last

    en = " ".join(en_tokens).strip(" ,;")
    return en, syn, tr


def extract_words(pdf_path: pathlib.Path) -> list[dict[str, object]]:
    doc = fitz.open(pdf_path)
    core_raw: list[tuple[int, str, str, str]] = []
    exam_raw: list[tuple[int, str]] = []

    for pno in range(len(doc)):
        tables = doc[pno].find_tables()
        for t in tables.tables:
            for r in t.extract():
                if not r:
                    continue
                if len(r) == 8:
                    for off in (0, 4):
                        sno = clean_text(r[off])
                        if sno.isdigit():
                            core_raw.append(
                                (
                                    int(sno),
                                    clean_text(r[off + 1]),
                                    clean_pron(r[off + 2]),
                                    clean_meaning(r[off + 3]),
                                )
                            )
                elif len(r) == 4:
                    sno = clean_text(r[0])
                    if sno.isdigit() and int(sno) <= 1127:
                        core_raw.append(
                            (
                                int(sno),
                                clean_text(r[1]),
                                clean_pron(r[2]),
                                clean_meaning(r[3]),
                            )
                        )
                elif len(r) == 3:
                    sno = clean_text(r[0])
                    if sno.isdigit():
                        raw = (r[1] or "").replace("\ufffd", "-").strip()
                        exam_raw.append((int(sno), raw))

    doc.close()

    core_raw.sort(key=lambda x: x[0])
    exam_raw.sort(key=lambda x: x[0])

    # Deduplicate core (keeping sorted S.No order)
    seen_en: set[str] = set()
    core_entries: list[dict[str, object]] = []
    for _sno, en, pron, tr in core_raw:
        k = en.lower()
        if not en or not tr or k in seen_en:
            continue
        seen_en.add(k)
        core_entries.append({"en": en, "pron": pron, "tr": tr})

    # Clean, split, and parse exam entries
    exam_items: list[tuple[int, str]] = []
    for sno, raw in exam_raw:
        if "KPDS" in raw.upper():
            continue
        if "\n" in raw:
            lines = [ln.strip() for ln in raw.splitlines() if ln.strip()]
            if len(lines) >= 2 and all(":" in ln for ln in lines):
                for ln in lines:
                    exam_items.append((sno, ln))
            else:
                exam_items.append((sno, " ".join(lines)))
        else:
            exam_items.append((sno, raw))

    exam_unique: list[dict[str, object]] = []
    for sno, text in exam_items:
        text = clean_text(text)
        if not text:
            continue
        syn = ""
        if sno in MANUAL_OVERRIDES:
            en, syn, tr = MANUAL_OVERRIDES[sno]
        elif ":" in text:
            en_part, tr_part = text.split(":", 1)
            en = clean_text(en_part)
            tr = clean_meaning(tr_part)
        else:
            en, syn, tr = split_exam_nocolon(text)
            en = clean_text(en)
            syn = clean_text(syn)
            tr = clean_meaning(tr)

        k = en.lower()
        if not en or not tr or k in seen_en:
            continue
        seen_en.add(k)
        item: dict[str, object] = {"en": en, "pron": "", "tr": tr}
        if syn:
            item["syn"] = syn
        exam_unique.append(item)

    target_exam = 1500 - len(core_entries)
    print(f"core_entries={len(core_entries)}, exam_unique={len(exam_unique)}, target_exam={target_exam}")
    if len(exam_unique) < target_exam:
        raise RuntimeError(f"Not enough unique exam words: {len(exam_unique)} < {target_exam}")

    indices = [round(i * (len(exam_unique) - 1) / (target_exam - 1)) for i in range(target_exam)]
    assert len(set(indices)) == target_exam, "Uniform sampling indices collided"
    selected_exam = [exam_unique[i] for i in indices]

    combined = core_entries + selected_exam
    assert len(combined) == 1500, f"Expected 1500 words, got {len(combined)}"

    result: list[dict[str, object]] = []
    for idx, entry in enumerate(combined, start=1):
        out: dict[str, object] = {
            "id": idx,
            "en": entry["en"],
            "pron": entry["pron"],
            "tr": entry["tr"],
        }
        if entry.get("syn"):
            out["syn"] = entry["syn"]
        result.append(out)
    return result


def build_vocab_payload(words: list[dict[str, object]]) -> dict[str, object]:
    units: list[dict[str, object]] = []
    for unit_id in range(1, 101):
        start_idx = (unit_id - 1) * 15
        end_idx = unit_id * 15
        chunk = words[start_idx:end_idx]
        if unit_id <= 75:
            section = "Temel Kelimeler"
        elif unit_id == 76:
            section = "Temel & Sınav Kelimeleri"
        else:
            section = "Sınav ve Akademik Kelimeler"
        units.append(
            {
                "id": unit_id,
                "title": f"Ünite {unit_id}: {section}",
                "range": f"{start_idx + 1}–{end_idx}",
                "section": section,
                "words": chunk,
            }
        )
    return {
        "source": "Zafer Hoca Dil Akademisi — En Çok Kullanılan 1500 Kelime Modülü",
        "totalWords": 1500,
        "perUnit": 15,
        "units": units,
    }


def main() -> int:
    if not PDF_PATH.exists():
        print(f"ERROR: PDF not found at {PDF_PATH}", file=sys.stderr)
        return 1

    words = extract_words(PDF_PATH)
    payload = build_vocab_payload(words)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    header = (
        "/* Kelimeler — 100 Ünite × 15 Kelime = 1.500 Kelime\n"
        "   Kaynak: Zafer Hoca Dil Akademisi — En Çok Kullanılan 1500 Kelime Modülü\n"
        "   Oluşturan: scripts/parse_vocab.py (PyMuPDF tablo ayrıştırması) */\n"
    )
    js_body = "window.VOCAB = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n"
    OUT_PATH.write_text(header + js_body, encoding="utf-8")
    print(f"Wrote {OUT_PATH} ({OUT_PATH.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

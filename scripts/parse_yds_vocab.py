"""Build public/data/yds_vocab.js from the "YDS Kelimeleri Sözlüğü" PDF.

Usage: python scripts/parse_yds_vocab.py path/to/sozluk.pdf

Needs Poppler's `pdftohtml` on PATH; everything else is standard library.
The book prints words every candidate should know in red and synonyms in blue,
so both are read from the font color. Only red entries are exported.
"""

from __future__ import annotations

import collections
import difflib
import html
import itertools
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "public" / "data" / "yds_vocab.js"
YDS_PATH = ROOT / "public" / "data" / "yds.js"
IDS_PATH = ROOT / "scripts" / "yds_vocab_ids.json"
CONTENT_DIR = ROOT / "scripts" / "yds_vocab_content"

SOURCE = "YDS Kelimeleri Sözlüğü — Afşin Aygün, Ayşe Poluman, Cüneyt Bademcioğlu"
PER_UNIT = 15
HOMOGRAPH_GAP = 45
FIRST_ID = 20001
FIRST_PAGE, LAST_PAGE = 3, 180
RED, BLUE = "#ff0000", "#0000ff"
BODY_SIZE = 15
COLUMN_SPLIT = 440
POS = {"fiil", "isim", "sıfat", "zarf", "edat", "bağlaç", "zamir"}
CONTENT_FIELDS = ("pos", "kisa", "ex", "exTr", "col", "tip", "distractors")

# Too basic to study; their high exam frequency would otherwise fill the first units.
STOP = set(
    "a an the i in on at of to for by as it is be or and but if so no not do some any all "
    "this that with from up out off one two being am are was were has have had can will".split()
)

# Known long before YDS study starts. Kept, but moved to the last units.
BASIC = set(
    """use study change such as age work through long still take keep following call plant great good
    around question early then far point better last enough war case means of used to rather than
    that is working yet fact given found begin after another before between both during each every
    few first food full give go help high hot house idea important job kind know large late learn
    leave less let life light like little live look lot low make many meet money more most move much
    must name near need never new next night number old only open other own part pay people place play
    possible put read ready reason right room run safe same say school see show since small
    something sometimes soon speak start stay stop story strong sure talk teach teacher tell than thing think
    time together town travel true try turn under until very wait walk want war watch water way week
    well when where which while white who why win with without word world write year young
    interest known better adult healthy medicine a lot of a few a little again""".split()
)

TOKEN_RE = re.compile(
    r'<page number="(\d+)"'
    r'|<fontspec id="(\d+)" size="(\d+)" family="[^"]*" color="([^"]*)"'
    r'|<text top="(-?\d+)" left="(-?\d+)" width="-?\d+" height="-?\d+" font="(\d+)">(.*?)</text>'
)
ANT_RE = re.compile(r"[,;]?\s*zıt\s+anl\.\s*=\s*")


def squeeze(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    s = re.sub(r"([a-z])- (?=[a-z])", r"\1-", s)
    return re.sub(r"\s+([,;.])", r"\1", s)


def read_entries(pdf: pathlib.Path) -> list[list[tuple[str, str]]]:
    """Return entries as lists of (color, text) spans in reading order."""
    xml = subprocess.run(
        ["pdftohtml", "-xml", "-i", "-stdout", "-f", str(FIRST_PAGE), "-l", str(LAST_PAGE), str(pdf)],
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
    ).stdout.decode("utf-8")

    fonts: dict[str, tuple[int, str]] = {}
    pages: list[list[tuple[int, int, str, str]]] = []
    for m in TOKEN_RE.finditer(xml):
        if m[1]:
            pages.append([])
        elif m[2]:
            fonts[m[2]] = (int(m[3]), m[4])
        else:
            size, color = fonts[m[7]]
            if size == BODY_SIZE:
                text = html.unescape(re.sub(r"<[^>]+>", "", m[8]))
                pages[-1].append((int(m[5]), int(m[6]), color, text))

    entries: list[list[tuple[str, str]]] = []
    for page in pages:
        for right in (False, True):
            lines: list[list[tuple[int, int, str, str]]] = []
            for span in sorted(s for s in page if (s[1] >= COLUMN_SPLIT) == right):
                # Glyphs from the Turkish fallback font sit a few pixels higher.
                if lines and abs(span[0] - lines[-1][0][0]) <= 7:
                    lines[-1].append(span)
                else:
                    lines.append([span])
            for line in lines:
                line.sort(key=lambda s: s[1])
                x = line[0][1]
                if x < 100 or COLUMN_SPLIT <= x < 475:
                    entries.append([])
                elif entries:
                    entries[-1].append(("", " "))
                if entries:
                    entries[-1].extend((s[2], s[3]) for s in line)
    return entries


def pull_usages(body: str) -> tuple[str, list[tuple[str, str]]]:
    """Cut "(English = Turkish; ...)" groups out of a definition."""
    usages, out, depth, start = [], [], 0, 0
    for i, ch in enumerate(body):
        if ch == "(":
            if depth == 0:
                out.append(body[start:i])
                start = i
            depth += 1
        elif ch == ")" and depth and not (depth == 1 and re.search(r"(?:^|[\s;,(])\d$", body[start:i])):
            depth -= 1
            if depth == 0:
                group = body[start : i + 1]
                start = i + 1
                if "=" not in group or "anl." in group:
                    out.append(group)
                    continue
                for pair in re.split(r";\s*(?=[^;]*=)", group[1:-1]):
                    if "=" in pair:
                        en, tr = pair.split("=", 1)
                        usages.append((squeeze(en), squeeze(tr)))
    out.append(body[start:])
    return squeeze("".join(out)), usages


def split_terms(text: str) -> list[str]:
    parts = re.split(r"[,;]\s*(?![^()]*\))", text)
    return [p for p in (squeeze(x).strip(" .,;") for x in parts) if p]


def parse_entry(spans: list[tuple[str, str]]) -> dict | None:
    text = squeeze("".join(t for _, t in spans))
    if "=" not in text or spans[0][0] != RED:
        return None
    head, body = (squeeze(x) for x in text.split("=", 1))
    pos = ""
    m = re.search(r"\s*\(([^)]*)\)$", head)
    if m and all(p.strip() in POS for p in re.split(r"[/,]", m[1])):
        pos, head = m[1], head[: m.start()].strip()

    body, usages = pull_usages(body)
    sentences = [u for u in usages if re.search(r"[.?!][\"”’']?$", u[0])]
    ex, ex_tr = sentences[0] if sentences else ("", "")
    col = [f"{en} = {tr}" for en, tr in usages if (en, tr) not in sentences]

    # Blue runs are broken up by line ends; commas between them are black.
    blue = squeeze("".join(t if c in (BLUE, "") else "|" for c, t in spans))
    syn = [t for run in blue.split("|") for t in split_terms(run) if re.search(r"[A-Za-z]{2}", t)]

    senses, ant = [], []
    for raw in re.split(r"(?:^|[;,]?\s+)\d\)\s*", body):
        if not raw.strip():
            continue
        chunk = ANT_RE.split(raw)
        for tail in chunk[1:]:
            ant.extend(split_terms(tail))
        meaning = [t for t in split_terms(chunk[0]) if t not in syn]
        if meaning:
            senses.append(", ".join(meaning))
    if not senses:
        return None
    tr = senses[0] if len(senses) == 1 else " ".join(f"{i}) {s}" for i, s in enumerate(senses, 1))
    return {
        "en": head, "pos": pos, "tr": tr, "senses": senses,
        "syn": list(dict.fromkeys(syn)), "ant": list(dict.fromkeys(ant)), "ex": ex, "exTr": ex_tr, "col": col,
    }


def merge(entries: list[dict]) -> list[dict]:
    """Same headword and part of speech printed twice becomes one card."""
    out: dict[tuple[str, str], dict] = {}
    for e in entries:
        key = (e["en"].lower(), e["pos"])
        if key not in out:
            out[key] = e
            continue
        o = out[key]
        o["senses"] += [s for s in e["senses"] if s not in o["senses"]]
        o["tr"] = o["senses"][0] if len(o["senses"]) == 1 else " ".join(
            f"{i}) {s}" for i, s in enumerate(o["senses"], 1)
        )
        for k in ("syn", "ant", "col"):
            o[k] += [x for x in e[k] if x not in o[k]]
        if not o["ex"]:
            o["ex"], o["exTr"] = e["ex"], e["exTr"]
    return list(out.values())


def inflections(word: str) -> set[str]:
    forms = {word, word + "s", word + "es", word + "ed", word + "ing"}
    if word.endswith("e"):
        forms |= {word + "d", word[:-1] + "ing"}
    if re.search(r"[^aeiou]y$", word):
        forms |= {word[:-1] + "ies", word[:-1] + "ied"}
    return forms


def base_form(en: str) -> str:
    return squeeze(re.sub(r"\([^)]*\)", "", en)).lower()


def exam_counter():
    raw = YDS_PATH.read_text(encoding="utf-8-sig")
    data = json.JSONDecoder().raw_decode(raw, raw.index("{", raw.index("window.YDS")))[0]
    text = " ".join(
        " ".join([*map(str, e["passages"].values()), *(q["stem"] + " " + " ".join(q["options"]) for q in e["questions"])])
        for e in data["exams"]
    ).lower()
    tokens = re.findall(r"[a-z]+(?:-[a-z]+)*", text)
    singles = collections.Counter(tokens)
    joined = " " + " ".join(tokens) + " "

    def count(en: str) -> int:
        word = re.split(r"\s*/\s*", base_form(en))[0]
        if " " not in word:
            return sum(singles[f] for f in inflections(word))
        first, rest = word.split(" ", 1)
        return sum(joined.count(f" {f} {rest} ") for f in inflections(first))

    return count


def guess_pos(e: dict) -> str:
    if e["pos"]:
        return e["pos"]
    # Turkish infinitive endings separate verbs reliably; others stay unlabelled.
    return "fiil" if re.search(r"m[ae]k$", re.sub(r"\s*\([^)]*\)", "", e["senses"][0]).split(",")[0].strip()) else ""


def bigrams(word: str) -> set[str]:
    padded = f"^{word}$"
    return {padded[i : i + 2] for i in range(len(padded) - 1)}


def add_distractors(words: list[dict]) -> None:
    """Pick three look-alikes of the same kind, never a synonym or shared meaning."""
    index: dict[str, list[int]] = collections.defaultdict(list)
    for i, e in enumerate(words):
        e["base"] = base_form(e["en"])
        e["grams"] = bigrams(e["base"])
        e["near"] = {e["base"], *(x.lower() for x in e["syn"])}
        e["means"] = {t.lower() for s in e["senses"] for t in split_terms(s)}
        for g in e["grams"]:
            index[g].append(i)

    def allowed(e: dict, o: dict) -> bool:
        stem = max(5, len(e["base"]) - 3)
        return (
            o["verb"] == e["verb"]
            and (" " in o["base"]) == (" " in e["base"])
            and not o["near"] & e["near"]
            and not o["means"] & e["means"]
            # Same root (accept / acceptance) gives the answer away.
            and o["base"][:stem] != e["base"][:stem]
        )

    for n, e in enumerate(words):
        shared = collections.Counter(i for g in e["grams"] for i in index[g])
        ranked = sorted(
            shared,
            key=lambda i: (-2 * shared[i] / (len(e["grams"]) + len(words[i]["grams"])), i),
        )
        close = [words[i] for i in ranked if allowed(e, words[i])][:25]
        close.sort(key=lambda o: -difflib.SequenceMatcher(None, o["base"], e["base"], autojunk=False).ratio())
        # Rare shapes run out of look-alikes; neighbours in frequency fill the gap.
        nearby = (o for o in words[max(0, n - 40) : n + 40] if allowed(e, o))
        e["distractors"] = list(dict.fromkeys(o["en"] for o in [*close[:3], *nearby]))[:3]


def load_content() -> dict[str, dict]:
    content: dict[str, dict] = {}
    for path in sorted(CONTENT_DIR.glob("*.json")):
        for key, value in json.loads(path.read_text(encoding="utf-8")).items():
            if key in content:
                raise SystemExit(f"{path.name}: duplicate content for {key}")
            content[key] = value
    return content


def section_of(e: dict) -> str:
    if base_form(e["en"]) in BASIC:
        return "Temel kelimeler"
    return "Sınavlarda sık çıkanlar" if e["freq"] >= 3 else "Sınavlarda çıkanlar" if e["freq"] else "Çekirdek YDS kelimeleri"


def spread_homographs(words: list[dict]) -> list[dict]:
    """Keeps "cause" (verb) and "cause" (noun) at least HOMOGRAPH_GAP words apart, within the same section."""
    out: list[dict] = []
    for _, group in itertools.groupby(words, key=section_of):
        waiting, last, start = list(group), {}, len(out)
        while waiting:
            at = len(out) - start
            i = next((i for i, e in enumerate(waiting) if at - last.get(e["en"].lower(), -HOMOGRAPH_GAP) >= HOMOGRAPH_GAP), 0)
            e = waiting.pop(i)
            last[e["en"].lower()] = at
            out.append(e)
    return out


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__, file=sys.stderr)
        return 2
    raw = read_entries(pathlib.Path(sys.argv[1]))
    words = merge([e for e in map(parse_entry, raw) if e and base_form(e["en"]) not in STOP and len(e["en"]) > 1])

    count = exam_counter()
    for e in words:
        e["freq"] = count(e["en"])
        e["pos"] = guess_pos(e)
        e["verb"] = e["pos"].startswith("fiil")
    words.sort(key=lambda e: (base_form(e["en"]) in BASIC, -e["freq"], e["en"].lower(), e["pos"]))

    add_distractors(words)
    words = spread_homographs(words)

    # Progress is stored by id in the browser, so ids must survive a rebuild.
    ids = json.loads(IDS_PATH.read_text(encoding="utf-8")) if IDS_PATH.exists() else {}
    next_id = max(ids.values(), default=FIRST_ID - 1) + 1
    content = load_content()
    result = []
    for e in words:
        key = f"{e['en'].lower()}|{e['pos']}"
        if key not in ids:
            ids[key] = next_id
            next_id += 1
        item = {"id": ids[key], "en": e["en"], "pron": "", "pos": e["pos"], "tr": e["tr"],
                "syn": ", ".join(e["syn"]), "ant": ", ".join(e["ant"]), "freq": e["freq"],
                "ex": e["ex"], "exTr": e["exTr"], "col": e["col"], "tip": "",
                "distractors": e["distractors"], "src": "sozluk"}
        own = content.pop(str(item["id"]), None)
        if own:
            item.update({k: own[k] for k in CONTENT_FIELDS if own.get(k)})
            item["src"] = "ozgun"
        result.append({k: v for k, v in item.items() if v not in ("", []) or k == "pron"})
    if content:
        raise SystemExit(f"Content for unknown ids: {sorted(content)[:10]}")

    units = []
    for i in range(0, len(result), PER_UNIT):
        chunk = result[i : i + PER_UNIT]
        n = i // PER_UNIT + 1
        section = section_of(max(chunk, key=lambda w: (base_form(w["en"]) not in BASIC, w["freq"])))
        units.append({"id": n, "title": f"Ünite {n}", "range": f"{i + 1}–{i + len(chunk)}", "section": section, "words": chunk})

    payload = {"source": SOURCE, "totalWords": len(result), "perUnit": PER_UNIT, "units": units}
    OUT_PATH.write_text(
        "/* YDS Kelimeleri. Üreten: scripts/parse_yds_vocab.py; elle düzenlemeyin. */\n"
        "window.YDS_VOCAB = " + json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8", newline="\n",
    )
    IDS_PATH.write_text(json.dumps(ids, ensure_ascii=False, indent=0, sort_keys=True) + "\n", encoding="utf-8", newline="\n")
    print(f"{len(raw)} entries, {len(result)} core words, {len(units)} units, "
          f"{sum(w['freq'] >= 3 for w in result)} seen 3+ times, {OUT_PATH.stat().st_size:,} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

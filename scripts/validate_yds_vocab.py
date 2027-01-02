"""Validate authored YDS cards independently of the generated examples."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "scripts/yds_vocab_content"
SOURCE = ROOT / "public/data/yds_vocab.js"
POS = {"fiil", "isim", "sıfat", "zarf", "edat", "bağlaç", "zamir"}
BAD = re.compile(
    r"[*\x60_�\x00-\x1f\x7f-\x9f]|Ã|Ä[±Ÿž°]|Å[Ÿž]|â€|\]\(|~~|<\w+>"
    r"|^\s*(?:#{1,6}|[-+>]|\d+\.)\s"
)


class ObjectPairs(list):
    """Keep repeated JSON keys visible."""


def normalize(value):
    return " ".join(value.casefold().split())


def base(value):
    return normalize(re.sub(r"\([^)]*\)", "", value))


def variants(value):
    # Dictionary entries such as "focus on / upon" share the first words.
    first, *others = (part.strip() for part in base(value).split("/"))
    forms = {first}
    for part in others:
        if part:
            prefix = first.rpartition(" ")[0] if " " not in part else ""
            forms.add(f"{prefix} {part}".strip())
    return forms - {""}


def valid_text(value):
    return isinstance(value, str) and bool(value.strip()) and not BAD.search(value)


def check(card, word):
    short = card.get("kisa")
    if not valid_text(short) or len(short) > 32 or not re.fullmatch(
        r"[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]+(?:[ '-][A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]+)*", short
    ) or len(short.split()) > 4:
        yield "invalid kisa: expected 1-4 words, up to 32 characters"
    for field in ("ex", "exTr", "tip"):
        if not valid_text(card.get(field)):
            yield f"missing or invalid {field}"
    pos = card.get("pos", word.get("pos"))
    if not isinstance(pos, str) or pos not in POS:
        yield "missing or invalid pos"

    example = card.get("ex")
    forms = variants(word["en"])
    if valid_text(example):
        pattern = "|".join(map(re.escape, forms))
        if len(re.findall(rf"(?<!\w)(?:{pattern})(?!\w)", example, re.I)) != 1:
            yield f"expected one occurrence of {word['en']}"
        size = len(re.findall(r"[A-Za-z]+(?:['’-][A-Za-z]+)*", example))
        if not 8 <= size <= 16:
            yield f"example has {size} words"

    cols = card.get("col")
    if type(cols) is not list or not 1 <= len(cols) <= 2 or not all(
        valid_text(c) and c.count("=") == 1 and " = " in c
        and all(side.strip() for side in c.split("=")) for c in cols
    ):
        yield "expected one or two 'English = Turkish' collocations"

    choices = card.get("distractors")
    if type(choices) is not list or len(choices) != 3 or not all(map(valid_text, choices)):
        yield "expected three distractors"
        return
    blocked = forms | {normalize(word["en"])}
    synonyms = word.get("syn", "")
    for term in re.split(r"[,;]", synonyms):
        blocked.update(variants(term))
    for term in re.split(r"[,;/]", synonyms):
        blocked.update((normalize(term), base(term)))
    values = set(map(normalize, choices))
    if len(values) != 3:
        yield "repeated distractor"
    if values & blocked:
        yield f"answer or synonym among distractors: {sorted(values & blocked)}"


def validate(units, paths):
    words = {str(w["id"]): w for unit in units for w in unit["words"]}
    seen, examples = {}, {}
    errors = 0
    for path in paths:
        key = "?"
        try:
            rows = json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=ObjectPairs)
            if not isinstance(rows, ObjectPairs):
                raise ValueError("expected a JSON object")
        except (OSError, ValueError) as exc:
            print(f"{path.name} [{key}] {exc}")
            errors += 1
            continue
        for key, fields in rows:
            label = f"{path.name} [{key}]"
            issues = []
            if key in seen:
                issues.append(f"duplicate ID from {seen[key]}")
            seen[key] = path.name
            if key not in words:
                issues.append("unknown ID")
            if not isinstance(fields, ObjectPairs):
                issues.append("expected card object")
            else:
                card = dict(fields)
                if len(card) != len(fields):
                    issues.append("duplicate field")
                if key in words:
                    issues.extend(check(card, words[key]))
                if valid_text(card.get("ex")):
                    sentence = normalize(card["ex"]).rstrip(".!?")
                    if sentence in examples:
                        issues.append(f"duplicate example from {examples[sentence]}")
                    examples[sentence] = label
            for issue in issues:
                print(label, issue)
                errors += 1
    target = {str(w["id"]) for unit in units[:79] for w in unit["words"]}
    print(f"Cards: {len(words.keys() & seen.keys())}, missing in first 79 units: "
          f"{len(target - seen.keys())}, errors: {errors}")
    return int(bool(errors))


def main():
    try:
        script = SOURCE.read_text(encoding="utf-8")
        data = json.loads(script.split("window.YDS_VOCAB =", 1)[1].strip().rstrip(";"))
        return validate(data["units"], sorted(CONTENT.glob("*.json")))
    except (OSError, ValueError, IndexError, KeyError) as exc:
        print(f"{SOURCE.name} [?] {exc}")
        return 1


if __name__ == "__main__":
    sys.exit(main())

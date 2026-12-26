from pathlib import Path

files = list(Path("src").rglob("*"))
files.append(Path("index.html"))

fixed = 0
for p in files:
    if not p.is_file() or p.suffix.lower() not in {
        ".ts", ".tsx", ".js", ".jsx", ".css", ".html", ".json"
    }:
        continue

    try:
        original = p.read_text(encoding="utf-8")
    except Exception:
        continue

    words = original.split(" ")
    output = []

    for word in words:
        if any(x in word for x in ("à¤", "â", "ðŸ", "Ã")):
            try:
                word = word.encode("cp1252").decode("utf-8")
            except (UnicodeEncodeError, UnicodeDecodeError):
                pass
        output.append(word)

    repaired = " ".join(output)

    if repaired != original:
        p.write_text(repaired, encoding="utf-8")
        print("Fixed:", p)
        fixed += 1

print("Total files fixed:", fixed)

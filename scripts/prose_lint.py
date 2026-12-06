#!/usr/bin/env python3
"""Mechanical copy-edit checks for a finished chapter. Python 3, no dependencies.

Usage:
    python scripts/prose_lint.py CHAPTER.md [--fix] [--banned FILE] [--banned-words W ...]

--fix (alias --fix-quotes) replaces curly quotes with straight quotes. Everything else is report-only.
"""
import argparse
import os
import re
import sys
import tempfile

CURLY = {"\u201c": '"', "\u201d": '"', "\u2018": "'", "\u2019": "'"}
EM_DASH = re.compile("\u2014|--")
SERIAL = re.compile(r"\b\w+, \w+(?: \w+)?, (?:and|or) ", re.IGNORECASE)
HEADING = re.compile(r"^\s{0,3}#{1,6}\s")


def snippet(line, start, width=40):
    a, b = max(0, start - width), min(len(line), start + width)
    return ("..." if a else "") + line[a:b].strip() + ("..." if b < len(line) else "")


def load_banned(path, words):
    out = list(words or [])
    if path:
        with open(path, encoding="utf-8") as f:
            out += [w.strip() for w in f if w.strip() and not w.startswith("#")]
    return out


def main():
    ap = argparse.ArgumentParser(description="Mechanical prose checks for a chapter file.")
    ap.add_argument("file", help="chapter Markdown file")
    ap.add_argument("--fix", "--fix-quotes", dest="fix", action="store_true", help="replace curly quotes with straight quotes")
    ap.add_argument("--banned", help="file with one banned word or phrase per line")
    ap.add_argument("--banned-words", nargs="*", default=[], help="banned words given inline")
    args = ap.parse_args()

    try:
        with open(args.file, encoding="utf-8") as f:
            text = f.read()
    except OSError as e:
        sys.exit(f"Cannot read {args.file}: {e}")

    lines = text.split("\n")
    curly_count = sum(text.count(c) for c in CURLY)
    if args.fix and curly_count:
        for c, s in CURLY.items():
            text = text.replace(c, s)
        target_dir = os.path.dirname(os.path.abspath(args.file)) or "."
        fd, tmp_path = tempfile.mkstemp(prefix=".prose_lint_", dir=target_dir)
        try:
            with os.fdopen(fd, "w", encoding="utf-8", newline="") as f:
                f.write(text)
            os.replace(tmp_path, args.file)
        except BaseException:
            try:
                if os.path.exists(tmp_path):
                    os.unlink(tmp_path)
            except OSError:
                pass
            raise
        lines = text.split("\n")
        print(f"Fixed {curly_count} curly quote(s).")
    elif curly_count:
        print(f"Curly quotes: {curly_count} found (run with --fix to straighten).")

    banned = load_banned(args.banned, args.banned_words)
    banned_re = [(w, re.compile(r"\b" + re.escape(w) + r"\b", re.IGNORECASE)) for w in banned]
    findings = 0
    seen_title = False

    for n, line in enumerate(lines, 1):
        if HEADING.match(line):
            if not seen_title and re.match(r"^\s{0,3}#\s", line):
                seen_title = True
                continue
            else:
                print(f"{n}: subheading inside chapter prose: {line.strip()}")
                findings += 1
        for m in EM_DASH.finditer(line):
            print(f"{n}: em dash: {snippet(line, m.start())}")
            findings += 1
        for m in SERIAL.finditer(line):
            print(f"{n}: possible serial comma: {snippet(line, m.start())}")
            findings += 1
        for w, rx in banned_re:
            for m in rx.finditer(line):
                print(f"{n}: banned word '{w}': {snippet(line, m.start())}")
                findings += 1

    print(f"Done. {findings} item(s) to review.")
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())

# AGENT.md — best-one-line-python build notes

Competition: Best One Line of Python
(`u-mfnakmal-best-one-line-of-python-04eb5875`), $2 pot, 1 paid place.
Deadline 2026-12-07T08:10:00Z (15:10 WIB). Free entry, 2,507 submissions in.

## The line

185 chars, stdlib only, no dependencies. Angle: genuinely useful, not a
party trick — a whole format conversion (CSV to Markdown table) in one line,
the kind of thing a developer pastes into a terminal weekly. It reads stdin
with `csv.reader`, builds the header row, the `| --- |` separator row and the
data rows, and prints the table. `__import__` keeps it a single statement
with no `import` line. Verified by running it on a 3-column sample CSV: the
output is a valid GitHub Markdown table.

## Files

- `one-line.py` — the line itself, run as written: `python3 one-line.py < data.csv`.
- `main.ts` — holds the line, gates it (1–500 chars, single non-blank line),
  writes `/output/entry.txt`, reads it back and verifies a byte-identical
  round-trip with no trailing newline, plus a UTF-8 byte-length guard.
- `README.md` — title, the line, a demo, run instructions, make.fun badges.
- `LICENSE` — MIT.

## Run

```sh
python3 one-line.py < data.csv   # the line itself
node main.ts                 # writes /output/entry.txt
```

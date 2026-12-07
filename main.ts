import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Best One Line of Python: CSV on stdin in, a Markdown table out.
// One line, no dependencies, stdlib only. Feed it any CSV and it prints
// a paste-ready GitHub Markdown table: header row, separator row, data rows.
const line =
  "r=list(__import__('csv').reader(__import__('sys').stdin));print('\\n'.join(['| '+' | '.join(r[0])+' |','| '+' | '.join(['---']*len(r[0]))+' |']+['| '+' | '.join(x)+' |' for x in r[1:]]))";

// Gate: this competition's sealed scorer wants 1 to 500 characters of
// UTF-8 text, not only white space, in a single line with no newline.
if (line.length < 1 || line.length > 500) {
  throw new Error(`line length ${line.length} chars (gate wants 1-500)`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line with no newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Verification: read the file back and confirm it round-trips byte-identical
// to the line, with no trailing newline.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
const byteLen = Buffer.byteLength(roundTrip, "utf8");
const expectedBytes = Buffer.byteLength(line, "utf8");
if (byteLen !== expectedBytes) {
  throw new Error(`byte-length mismatch: file ${byteLen} vs line ${expectedBytes}`);
}
if (byteLen < 1 || byteLen > 500) {
  throw new Error(`entry too long: ${byteLen} bytes (gate wants 1-500 chars)`);
}

// One Emoji for Your Wallet Today — v2 entry.
//
// Today's wallet is not melting any more: it is simply out of charge.
// BNB dust, TINY held, nothing left to spend — the battery is dead and
// the charger is nowhere to be found. One glyph carries the whole joke:
// a low battery, drained to a single red bar. The program below emits
// exactly that one emoji and nothing else.
//
// Entry contract: write the emoji plus one trailing newline to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then prove
// the file holds precisely one Unicode scalar before exiting.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// U+1FAAB LOW BATTERY — the wallet, out of charge.
const GLYPH = "\u{1FAAB}";
const GLYPH_CODE_POINT = 0x1faab;

function entryFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return resolve(dir, "entry.txt");
}

function render(): string {
  // One scalar, one line: the entry is the glyph and a newline, no more.
  return GLYPH + "\n";
}

function guardContents(path: string): void {
  const bytes = readFileSync(path);
  const text = bytes.toString("utf8");
  // The glyph is one scalar but four UTF-8 bytes; a byte-exact file is
  // 4 bytes of glyph plus 1 byte of newline, nothing else.
  if (bytes.length !== Buffer.byteLength(GLYPH, "utf8") + 1) {
    throw new Error(`entry must be ${Buffer.byteLength(GLYPH, "utf8") + 1} bytes, found ${bytes.length}`);
  }
  const scalars = [...text.replace(/\n$/, "")];
  if (scalars.length !== 1) {
    throw new Error(`entry must be a single emoji, found ${scalars.length} scalars`);
  }
  if (scalars[0].codePointAt(0) !== GLYPH_CODE_POINT) {
    throw new Error(`entry must be U+1FAAB, found U+${scalars[0].codePointAt(0)?.toString(16)}`);
  }
  if (!text.endsWith("\n") || text.length !== GLYPH.length + 1) {
    throw new Error("entry must be exactly one emoji plus one newline");
  }
}

function main(): void {
  const path = entryFile();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, render(), { encoding: "utf8", flag: "w" });
  if (!existsSync(path)) {
    throw new Error(`failed to write ${path}`);
  }
  guardContents(path);
  console.log(`wrote ${path}: ${GLYPH} (U+1FAAB low battery)`);
}

main();

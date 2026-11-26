import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "Hey, it's me. 1% left. I waited all day by the window like a dog. You were in the other room. The OTHER room.";

// Gate from the competition rules: entry must be 1 to MAX_CHARS characters.
const MAX_CHARS = 200;

const outputPath = fileURLToPath(new URL("/output/entry.txt", import.meta.url));
const outputDir = "/output";
const tempPath = `${outputDir}/.entry.txt.tmp`;

writeFileSync(tempPath, ENTRY_LINE, "utf8");
renameSync(tempPath, outputPath);

const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY_LINE) {
  throw new Error("[byte-equality] verification failed: bytes differ from entry line");
}
if (written.length < 1 || written.length > MAX_CHARS) {
  throw new Error(`[length] verification failed: length ${written.length} outside 1-${MAX_CHARS}`);
}
if (written.includes("\n")) {
  throw new Error("[single-line] verification failed: entry is not a single line");
}
if (written.trim().length === 0) {
  throw new Error("[non-whitespace] verification failed: entry is only whitespace");
}
for (const ch of written) {
  if (ch < " ") {
    throw new Error(
      `[control-character] verification failed: control character U+${ch
        .codePointAt(0)
        ?.toString(16)
        .toUpperCase()
        .padStart(4, "0")} found in entry`,
    );
  }
}
console.log(`wrote ${written.length} characters to ${outputPath}`);

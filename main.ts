// Reverse the lines of a file, byte-exact.
//
// Only LF (0x0A) ends a line. Every other byte (CR, BOM, NUL, control
// bytes, multi-byte UTF-8, ...) belongs to its line and is copied
// through untouched: the input is handled purely as a Buffer, never
// decoded as text.
//
// Semantics:
//   - Empty input produces an empty output.
//   - A trailing LF ends the last line; it does not add an empty line.
//   - If the input is non-empty and does not end in LF, the last line
//     still counts and the output gains one LF after it.
//   Hence the output is the input length, or input length + 1.
//
// Algorithm: one scan collects the start offset of every line into a
// growing Int32Array. Then the line segments are copied in reverse
// order into a single preallocated output Buffer, each followed by LF,
// and written with one writeFileSync. This is O(n) time and O(lines)
// extra space, with no per-line array insertion, no quadratic copying,
// and no recursion, so 1,000,000 lines / 10,000,000 bytes are handled
// well within the time caps.

const fs = require("node:fs");
const path = require("node:path");

function reverseLines(buf) {
  const len = buf.length;
  if (len === 0) return Buffer.alloc(0);

  const hasTrailingLf = buf[len - 1] === 0x0a;

  // Collect line start offsets. First line always starts at 0. A new
  // line starts right after each LF, unless that LF is the final byte.
  let capacity = 1024;
  let starts = new Int32Array(capacity);
  let count = 0;
  starts[count++] = 0;

  for (let i = 0; i < len; i++) {
    if (buf[i] === 0x0a && i + 1 < len) {
      if (count === capacity) {
        const grown = new Int32Array(capacity * 2);
        grown.set(starts);
        starts = grown;
        capacity *= 2;
      }
      starts[count++] = i + 1;
    }
  }

  const out = Buffer.alloc(len + (hasTrailingLf ? 0 : 1));
  let pos = 0;

  for (let i = count - 1; i >= 0; i--) {
    const start = starts[i];
    // Line content excludes its terminating LF. For non-last lines the
    // LF sits just before the next line's start; for the last line it
    // is either the final byte (trailing LF) or absent entirely.
    let end;
    if (i + 1 < count) {
      end = starts[i + 1] - 1;
    } else {
      end = hasTrailingLf ? len - 1 : len;
    }
    if (end > start) {
      buf.copy(out, pos, start, end);
      pos += end - start;
    }
    out[pos++] = 0x0a;
  }

  return out;
}

function main() {
  const arg = process.argv[2];

  if (arg) {
    // Brief interface: node main.ts <path> writes the result to stdout.
    const data = fs.readFileSync(arg);
    process.stdout.write(reverseLines(data));
    return;
  }

  // Grader interface: no argument. Read the only file in the input
  // directory and write <id>.out into the output directory.
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const entries = fs.readdirSync(inputDir).sort();
  const inputName =
    entries.find((name) => name.endsWith(".in")) || entries[0];
  if (!inputName) {
    throw new Error("no input file found in " + inputDir);
  }

  const data = fs.readFileSync(path.join(inputDir, inputName));
  const outputName = inputName.endsWith(".in")
    ? inputName.slice(0, -3) + ".out"
    : inputName + ".out";

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, outputName), reverseLines(data));
}

main();

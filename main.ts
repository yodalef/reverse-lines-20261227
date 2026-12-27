import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// One input file sits in /input; the answer goes to /output with the
// same identifier. The environment overrides are for local testing.
const inputDirectory = process.env.INPUT_DIR ?? "/input";
const outputDirectory = process.env.OUTPUT_DIR ?? "/output";

const inputName = readdirSync(inputDirectory).sort().find((name) => name.endsWith(".in"));
const text = readFileSync(join(inputDirectory, inputName), "utf8");

// Lines are separated by line feed only. A carriage return is just a
// character in its line, and a final line feed does not start a new line.
let lines = [];
if (text !== "") {
  lines = text.split("\n");
  if (text.endsWith("\n")) {
    lines.pop();
  }
}

// Spreading a string iterates its Unicode code points, so surrogate
// pairs stay together while combining marks, joiner sequences, flags,
// and a byte order mark are each reversed as separate code points.
const reversedLines = lines.map((line) => [...line].reverse().join(""));
const output = reversedLines.length === 0 ? "" : reversedLines.join("\n") + "\n";

writeFileSync(join(outputDirectory, inputName.replace(/\.in$/, ".out")), output);

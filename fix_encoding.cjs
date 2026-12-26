const fs = require("fs");
const path = require("path");
const { TextDecoder } = require("util");

const decoder = new TextDecoder("windows-1252");
const utf8 = new TextDecoder("utf-8", { fatal: true });

const reverse = new Map();
for (let i = 0; i < 256; i++) {
  reverse.set(decoder.decode(Uint8Array.of(i)), i);
}

function repairWord(word) {
  if (!/[àâðÃ]/.test(word)) return word;

  const bytes = [];
  for (const ch of word) {
    if (!reverse.has(ch)) return word;
    bytes.push(reverse.get(ch));
  }

  try {
    const fixed = utf8.decode(Uint8Array.from(bytes));
    const oldMarks = (word.match(/[àâðÃ]/g) || []).length;
    const newMarks = (fixed.match(/[àâðÃ]/g) || []).length;
    return newMarks < oldMarks ? fixed : word;
  } catch {
    return word;
  }
}

function repairText(text) {
  return text.split(/(\s+)/).map(repairWord).join("");
}

const extensions = new Set([".ts", ".tsx", ".js", ".jsx", ".css", ".html", ".json"]);

function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scan(full);
    else if (extensions.has(path.extname(full).toLowerCase())) {
      const oldText = fs.readFileSync(full, "utf8");
      const newText = repairText(oldText);
      if (newText !== oldText) {
        fs.writeFileSync(full, newText, "utf8");
        console.log("Repaired:", full);
      }
    }
  }
}

scan("src");

const html = fs.readFileSync("index.html", "utf8");
fs.writeFileSync("index.html", repairText(html), "utf8");

console.log("Encoding repair finished.");

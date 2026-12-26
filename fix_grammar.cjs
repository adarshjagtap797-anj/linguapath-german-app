const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");

const marker = '    ]\n  }\n\n  {\n    id: "modal"';
const replacement = '    ]\n  },\n\n  {\n    id: "modal"';

if (!s.includes(marker)) {
  console.log("Location not found. No changes made.");
  process.exit(1);
}

s = s.replace(marker, replacement);
fs.writeFileSync(file, s, "utf8");
console.log("Comma fixed successfully.");

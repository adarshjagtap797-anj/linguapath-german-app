const fs = require("fs");
const file = "src/App.tsx";
let s = fs.readFileSync(file, "utf8");

const pattern = /(\['voice'\s*,\s*'??'\s*,\s*'Voice Teacher'\s*\]\s*,?)/;

if (s.includes("page==='introduction'")) {
  if (s.includes("'introduction','Introduction Studio'")) {
    console.log("Introduction already exists.");
  } else {
    const match = s.match(pattern);
    if (!match) {
      console.log("Voice Teacher entry not found. No changes made.");
      process.exit(1);
    }
    s = s.replace(match[0], match[0] + "['introduction','??','Introduction Studio'],");
    fs.writeFileSync(file, s, "utf8");
    console.log("Introduction added to Sidebar!");
  }
} else {
  console.log("Introduction component is not connected.");
  process.exit(1);
}

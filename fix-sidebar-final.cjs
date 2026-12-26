const fs = require("fs");
const file = "src/App.tsx";
let s = fs.readFileSync(file, "utf8");

const entry = "['introduction','??','Introduction Studio']";

if (s.includes(entry)) {
  console.log("Introduction Sidebar entry already exists.");
} else {
  const pattern = /(\[\s*'voice'\s*,[\s\S]*?\]\s*,)(\s*\[\s*'flash')/;

  if (!pattern.test(s)) {
    console.log("Sidebar pattern not found. File unchanged.");
    process.exit(1);
  }

  s = s.replace(pattern, "$1" + entry + ",$2");
  fs.writeFileSync(file, s, "utf8");
  console.log("Introduction added between Voice Teacher and Flashcards!");
}

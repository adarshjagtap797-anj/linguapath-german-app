const fs = require("fs");
const file = "src/App.tsx";
let s = fs.readFileSync(file, "utf8");

const old = "['voice','??','Voice Teacher'],['flash'";
const replacement = "['voice','??','Voice Teacher'],['introduction','??','Introduction Studio'],['flash'";

if (s.includes("['introduction','??','Introduction Studio']")) {
  console.log("Sidebar option already exists.");
} else if (s.includes(old)) {
  s = s.replace(old, replacement);
  fs.writeFileSync(file, s, "utf8");
  console.log("Sidebar updated successfully!");
} else {
  console.log("Sidebar location not found. No changes made.");
}

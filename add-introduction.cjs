const fs = require("fs");
const file = "src/App.tsx";
let s = fs.readFileSync(file, "utf8");

if (!s.includes("import Introduction")) {
  s = s.replace(
    "import VoiceTeacher from './VoiceTeacher';",
    "import VoiceTeacher from './VoiceTeacher';\nimport Introduction from './Introduction';"
  );
}

if (!s.includes("['introduction'")) {
  s = s.replace(
    "['voice','??','Voice Teacher']",
    "['voice','??','Voice Teacher'],['introduction','??','Introduction Studio']"
  );
}

if (!s.includes("introduction:'Introduction Studio'")) {
  s = s.replace(
    "grammar:'A1 Grammar'",
    "grammar:'A1 Grammar',introduction:'Introduction Studio'"
  );
}

if (!s.includes("page==='introduction'")) {
  s = s.replace(
    "{page==='voice'&&<VoiceTeacher/>}",
    "{page==='voice'&&<VoiceTeacher/>}{page==='introduction'&&<Introduction/>}"
  );
}

fs.writeFileSync(file, s, "utf8");
console.log("Introduction Studio integration completed.");

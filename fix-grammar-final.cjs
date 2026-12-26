const fs = require("fs");

const file = "src/Grammar.tsx";
let code = fs.readFileSync(file, "utf8");

// Original file backup
fs.copyFileSync(file, file + ".backup");

// Remove all duplicate progress declarations
code = code.replace(
  /^[ \t]*const \[progress,\s*setProgress\][\s\S]*?^[ \t]*\}\);\s*$/gm,
  ""
);

// Remove duplicate count declarations
code = code.replace(/^[ \t]*const completedCount = .*;\s*$/gm, "");
code = code.replace(/^[ \t]*const totalQuizQuestions = .*;\s*$/gm, "");

const marker = /^([ \t]*)const lesson = lessons\[selected\];\s*$/m;

if (!marker.test(code)) {
  console.log("ERROR: lesson marker not found. Backup created; file not updated.");
  process.exit(1);
}

const declarations = `const [progress, setProgress] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem("linguapath-grammar-progress") || "{}");
    } catch {
      return {};
    }
  });

  const completedCount = lessons.filter(item => progress[item.id] !== undefined).length;
  const totalQuizQuestions = lessons.reduce((total, item) => total + item.quiz.length, 0);
  `;

code = code.replace(marker, (match, indent) => {
  return indent + declarations.replace(/\n/g, "\n" + indent) + "const lesson = lessons[selected];";
});

fs.writeFileSync(file, code, "utf8");
console.log("Fixed: one progress block and one count block.");

const fs = require("fs");

const file = "src/Grammar.tsx";
let code = fs.readFileSync(file, "utf8");

const pattern = /  const \[progress, setProgress\] = useState<Record<string, number>>\(\(\) => \{[\s\S]*?\n  \}\);\n?/;

const match = code.match(pattern);

if (!match) {
  console.log("Progress block sapadla nahi. File change keleli nahi.");
  process.exit(1);
}

code = code.replace(pattern, "");

const marker = "  const completedCount = lessons.filter";

if (!code.includes(marker)) {
  console.log("completedCount sapadla nahi. File change keleli nahi.");
  process.exit(1);
}

code = code.replace(marker, match[0] + "\n" + marker);

fs.writeFileSync(file, code, "utf8");

console.log("Grammar.tsx fix successful!");

const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");

function replaceOnce(oldText, newText, label) {
  const count = s.split(oldText).length - 1;
  if (count !== 1) {
    console.error("ERROR: " + label + " - expected 1 match, found " + count);
    process.exit(1);
  }
  s = s.replace(oldText, newText);
  console.log("Updated: " + label);
}

replaceOnce(
`  const [selected, setSelected] = useState(0);`,
`  const [selected, setSelected] = useState(0);
  const [activeLevel, setActiveLevel] = useState<"A1" | "A2" | "B1" | "B2">("A1");

  function getLevel(id: string): "A1" | "A2" | "B1" | "B2" {
    if (id.startsWith("a2-")) return "A2";
    if (id.startsWith("b1-")) return "B1";
    if (id.startsWith("b2-")) return "B2";
    return "A1";
  }

  const visibleLessons = lessons
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => getLevel(item.id) === activeLevel);

  const completedCount = lessons.filter(item => progress[item.id] !== undefined).length;
  const totalQuizQuestions = lessons.reduce((total, item) => total + item.quiz.length, 0);
  const levelLessonNumber = visibleLessons.findIndex(entry => entry.index === selected) + 1;`,
"Level filtering");

replaceOnce(
`  function chooseLesson(index: number) {
    setSelected(index);
    setAnswers({});
    setChecked(false);
  }`,
`  function chooseLesson(index: number) {
    setSelected(index);
    setAnswers({});
    setChecked(false);
  }

  function chooseLevel(level: "A1" | "A2" | "B1" | "B2") {
    setActiveLevel(level);
    const firstIndex = lessons.findIndex(item => getLevel(item.id) === level);
    if (firstIndex >= 0) chooseLesson(firstIndex);
  }`,
"Level selection");

replaceOnce(
`        <span className="tag">GERMAN A1 • GRAMMAR COURSE</span>
        <h2>German Grammar मराठीत शिका</h2>
        <p>प्रत्येक धडा वाचा, उदाहरणे ऐका आणि शेवटी Quiz सोडवा.</p>
        <div className="grammar-menu">
          {lessons.map((item, index) => (
            <button key={item.id} className={selected === index ? "primary" : "secondary"} onClick={() => chooseLesson(index)}>
              {item.title} {progress[item.id] !== undefined ? "✓ Completed (" + progress[item.id] + "/" + item.quiz.length + ")" : ""}
            </button>
          ))}
        </div>`,
`        <span className="tag">GERMAN {activeLevel} • GRAMMAR COURSE</span>
        <h2>German Grammar मराठीत शिका</h2>
        <p>तुमचा Level निवडा, धडा शिका, उदाहरणे ऐका आणि Quiz सोडवा.</p>
        <div className="grammar-menu">
          {(["A1", "A2", "B1", "B2"] as const).map(level => (
            <button
              key={level}
              className={activeLevel === level ? "primary" : "secondary"}
              onClick={() => chooseLevel(level)}
            >
              {level}
            </button>
          ))}
        </div>
        <h3>{activeLevel} Lessons ({visibleLessons.length})</h3>
        <div className="grammar-menu">
          {visibleLessons.map(({ item, index }) => (
            <button key={item.id} className={selected === index ? "primary" : "secondary"} onClick={() => chooseLesson(index)}>
              {item.title} {progress[item.id] !== undefined ? "✓ Completed (" + progress[item.id] + "/" + item.quiz.length + ")" : ""}
            </button>
          ))}
        </div>`,
"Level tabs and lesson list");

replaceOnce(
`        <h3>{Object.keys(progress).length} / {lessons.length} Lessons Completed</h3>
        <div className="bar">
          <i style={{ width: (Object.keys(progress).length / lessons.length * 100) + "%" }} />
        </div>
        <p>एकूण प्रगती: {Math.round(Object.keys(progress).length / lessons.length * 100)}%</p>
        <p>सर्वोत्तम Quiz Marks: {Object.values(progress).reduce((total, marks) => total + marks, 0)} / {lessons.length * 3}</p>`,
`        <h3>{completedCount} / {lessons.length} Lessons Completed</h3>
        <div className="bar">
          <i style={{ width: (completedCount / lessons.length * 100) + "%" }} />
        </div>
        <p>एकूण प्रगती: {Math.round(completedCount / lessons.length * 100)}%</p>
        <p>Quiz Marks: {Object.values(progress).reduce((total, marks) => total + marks, 0)} / {totalQuizQuestions}</p>`,
"Progress calculation");

replaceOnce(
`        <span className="tag">LESSON {selected + 1} OF {lessons.length}</span>`,
`        <span className="tag">{activeLevel} • LESSON {levelLessonNumber} OF {visibleLessons.length}</span>`,
"Lesson counter");

fs.writeFileSync(file, s, "utf8");
console.log("\\nGrammar level tabs added successfully.");

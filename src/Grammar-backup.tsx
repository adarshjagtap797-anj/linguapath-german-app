import { useState } from "react";

const lessons = [
  {
    id: "articles",
    title: "1. German Articles – der, die, das",
    intro: "German भाषेत प्रत्येक noun ला grammatical gender असतो.",
    rules: [
      "DER – Masculine: der Mann (पुरुष)",
      "DIE – Feminine: die Frau (स्त्री)",
      "DAS – Neuter: das Kind (मूल)",
      "Plural मध्ये definite article नेहमी DIE असतो: die Kinder.",
      "शब्द शिकताना त्याचा article सुद्धा लक्षात ठेव."
    ],
    examples: [
      ["Der Mann ist hier.", "तो पुरुष इथे आहे.", "डेर मान इस्त हीअर"],
      ["Die Frau ist nett.", "ती स्त्री प्रेमळ आहे.", "डी फ्राऊ इस्त नेट"],
      ["Das Kind spielt.", "मूल खेळत आहे.", "दास किंट श्पील्ट"]
    ],
    quiz: [
      { q: "___ Mann", options: ["Der", "Die", "Das"], a: 0, why: "Mann हा masculine noun आहे." },
      { q: "___ Frau", options: ["Das", "Die", "Der"], a: 1, why: "Frau हा feminine noun आहे." },
      { q: "___ Kind", options: ["Die", "Der", "Das"], a: 2, why: "Kind हा neuter noun आहे." }
    ]
  },
  {
    id: "pronouns",
    title: "2. Personal Pronouns",
    intro: "Pronouns म्हणजे नामाऐवजी वापरले जाणारे शब्द.",
    rules: [
      "ICH = मी",
      "DU = तू",
      "ER = तो | SIE = ती | ES = ते",
      "WIR = आम्ही / आपण",
      "IHR = तुम्ही (अनेक जण)",
      "SIE = ते / त्या किंवा आदरार्थी तुम्ही"
    ],
    examples: [
      ["Ich bin Adarsh.", "मी आदर्श आहे.", "इख बिन आदर्श"],
      ["Du bist nett.", "तू प्रेमळ आहेस.", "डू बिस्ट नेट"],
      ["Wir lernen Deutsch.", "आम्ही जर्मन शिकतो.", "वीअर लेअरनेन डॉइच"]
    ],
    quiz: [
      { q: "ICH म्हणजे काय?", options: ["तू", "मी", "तो"], a: 1, why: "ICH म्हणजे मी." },
      { q: "WIR म्हणजे काय?", options: ["आम्ही", "ती", "तुम्ही"], a: 0, why: "WIR म्हणजे आम्ही / आपण." },
      { q: "ER म्हणजे काय?", options: ["ते", "ती", "तो"], a: 2, why: "ER म्हणजे तो." }
    ]
  },
  {
    id: "sein",
    title: "3. Verb SEIN – असणे",
    intro: "SEIN म्हणजे 'असणे'. स्वतःची ओळख सांगताना हा verb खूप वापरला जातो.",
    rules: [
      "ICH BIN = मी आहे",
      "DU BIST = तू आहेस",
      "ER / SIE / ES IST = तो / ती / ते आहे",
      "WIR SIND = आम्ही आहोत",
      "IHR SEID = तुम्ही आहात",
      "SIE SIND = ते आहेत / आपण आहात"
    ],
    examples: [
      ["Ich bin Student.", "मी विद्यार्थी आहे.", "इख बिन श्टुडेंट"],
      ["Du bist müde.", "तू थकलेला आहेस.", "डू बिस्ट म्यूडे"],
      ["Wir sind Freunde.", "आम्ही मित्र आहोत.", "वीअर झिंट फ्रॉइंडे"]
    ],
    quiz: [
      { q: "Ich ___ Student.", options: ["bist", "bin", "ist"], a: 1, why: "ICH सोबत BIN वापरतात." },
      { q: "Du ___ nett.", options: ["bist", "sind", "bin"], a: 0, why: "DU सोबत BIST वापरतात." },
      { q: "Wir ___ hier.", options: ["ist", "seid", "sind"], a: 2, why: "WIR सोबत SIND वापरतात." }
    ]
  },
  {
    id: "haben",
    title: "4. Verb HABEN – जवळ असणे / असणे",
    intro: "HABEN चा अर्थ 'जवळ असणे' किंवा 'काहीतरी असणे' असा होतो.",
    rules: [
      "ICH HABE = माझ्याकडे आहे",
      "DU HAST = तुझ्याकडे आहे",
      "ER / SIE / ES HAT = त्याच्याकडे / तिच्याकडे आहे",
      "WIR HABEN = आमच्याकडे आहे",
      "IHR HABT = तुमच्याकडे आहे",
      "SIE HABEN = त्यांच्याकडे आहे"
    ],
    examples: [
      ["Ich habe ein Buch.", "माझ्याकडे एक पुस्तक आहे.", "इख हाबे आइन बुख"],
      ["Du hast einen Stift.", "तुझ्याकडे एक पेन आहे.", "डू हास्ट आयनेन श्टिफ्ट"],
      ["Wir haben Zeit.", "आमच्याकडे वेळ आहे.", "वीअर हाबेन त्साइट"]
    ],
    quiz: [
      { q: "Ich ___ ein Buch.", options: ["hat", "habe", "hast"], a: 1, why: "ICH सोबत HABE वापरतात." },
      { q: "Du ___ Zeit.", options: ["hast", "haben", "hat"], a: 0, why: "DU सोबत HAST वापरतात." },
      { q: "Sie ___ ein Auto. (ती)", options: ["habe", "hast", "hat"], a: 2, why: "SIE (ती) सोबत HAT वापरतात." }
    ]
  },
  {
    id: "verbs",
    title: "5. Regular Verbs – क्रियापदे",
    intro: "German मध्ये regular verb चे रूप subject नुसार बदलते.",
    rules: [
      "उदाहरण: LERNEN = शिकणे.",
      "शेवटचे -EN काढा: LERN.",
      "ICH + E = ich lerne.",
      "DU + ST = du lernst.",
      "ER / SIE / ES + T = er lernt.",
      "WIR + EN = wir lernen."
    ],
    examples: [
      ["Ich lerne Deutsch.", "मी जर्मन शिकतो.", "इख लेअरने डॉइच"],
      ["Du lernst Deutsch.", "तू जर्मन शिकतोस.", "डू लेअरनस्ट डॉइच"],
      ["Er lernt Deutsch.", "तो जर्मन शिकतो.", "एअर लेअरन्ट डॉइच"]
    ],
    quiz: [
      { q: "Ich ___ Deutsch. (lernen)", options: ["lernst", "lerne", "lernt"], a: 1, why: "ICH सोबत verb ला -e लागते." },
      { q: "Du ___ Deutsch. (lernen)", options: ["lernt", "lernen", "lernst"], a: 2, why: "DU सोबत -st लागते." },
      { q: "Er ___ Deutsch. (lernen)", options: ["lernt", "lerne", "lernst"], a: 0, why: "ER सोबत -t लागते." }
    ]
  },
  {
    id: "sentences",
    title: "6. Sentence Formation – वाक्य तयार करणे",
    intro: "साध्या German विधानाच्या वाक्यात conjugated verb साधारणपणे दुसऱ्या स्थानावर येतो.",
    rules: [
      "Basic pattern: Subject + Verb + बाकीचे शब्द.",
      "Ich lerne Deutsch. = मी जर्मन शिकतो.",
      "Du wohnst in Indien. = तू भारतात राहतोस.",
      "वेळ आधी सांगितली तरी verb दुसऱ्या स्थानावर येतो: Heute lerne ich Deutsch.",
      "प्रश्नात verb सुरुवातीला येऊ शकतो: Lernst du Deutsch?"
    ],
    examples: [
      ["Ich wohne in Indien.", "मी भारतात राहतो.", "इख वोनə इन इंडियन"],
      ["Heute lerne ich Deutsch.", "आज मी जर्मन शिकतो.", "हॉयटे लेअरने इख डॉइच"],
      ["Lernst du Deutsch?", "तू जर्मन शिकतोस का?", "लेअरनस्ट डू डॉइच"]
    ],
    quiz: [
      { q: "योग्य वाक्य निवडा.", options: ["Ich Deutsch lerne.", "Ich lerne Deutsch.", "Lerne Deutsch ich."], a: 1, why: "साध्या विधानात verb दुसऱ्या स्थानावर येतो." },
      { q: "Lernst ___ Deutsch?", options: ["du", "ich bin", "Deutsch"], a: 0, why: "प्रश्न: Lernst du Deutsch?" },
      { q: "Heute ___ ich Deutsch.", options: ["lerne", "lernen", "lernst"], a: 0, why: "Heute पहिल्या स्थानावर आल्यावर verb दुसऱ्या स्थानावर येतो." }
    ]
  },
  {
    id: "negation",
    title: "7. NICHT आणि KEIN – नकारार्थी वाक्य",
    intro: "एखादी गोष्ट नाकारणे किंवा 'नाही' म्हणणे यासाठी NICHT आणि KEIN वापरतात.",
    rules: [
      "NICHT – क्रिया, विशेषण किंवा निश्चित गोष्ट नाकारणे.",
      "Ich komme nicht. = मी येत नाही.",
      "KEIN – एखादे noun नाकारणे; साधारणपणे 'एकही नाही / नाही'.",
      "Ich habe kein Auto. = माझ्याकडे कार नाही.",
      "Ich bin nicht müde. = मी थकलो नाही."
    ],
    examples: [
      ["Ich komme nicht.", "मी येत नाही.", "इख कोमे निख्ट"],
      ["Ich habe kein Auto.", "माझ्याकडे कार नाही.", "इख हाबे काइन आउटो"],
      ["Das ist nicht gut.", "हे चांगले नाही.", "दास इस्त निख्ट गूट"]
    ],
    quiz: [
      { q: "Ich habe ___ Auto.", options: ["nicht", "kein", "keine"], a: 1, why: "Auto या noun सोबत इथे KEIN वापरतो." },
      { q: "Ich komme ___.", options: ["nicht", "kein", "keine"], a: 0, why: "क्रिया नाकारण्यासाठी NICHT वापरतो." },
      { q: "Ich bin ___ müde.", options: ["kein", "keine", "nicht"], a: 2, why: "विशेषण müde नाकारण्यासाठी NICHT वापरतो." }
    ]
  },
  {
    id: "cases",
    title: "8. Nominativ आणि Akkusativ",
    intro: "German मध्ये noun ची भूमिका दाखवण्यासाठी cases वापरतात. सुरुवातीला Subject आणि Direct Object समजून घेऊ.",
    rules: [
      "Nominativ – वाक्यात कृती करणारा subject.",
      "Akkusativ – कृतीचा थेट परिणाम ज्याच्यावर होतो तो object.",
      "Masculine article बदलतो: DER → DEN.",
      "Feminine: DIE → DIE. Neuter: DAS → DAS.",
      "उदाहरण: Der Mann sieht den Hund. = तो पुरुष कुत्र्याला पाहतो."
    ],
    examples: [
      ["Der Mann sieht den Hund.", "तो पुरुष कुत्र्याला पाहतो.", "डेर मान झीट डेन हुंट"],
      ["Ich kaufe einen Apfel.", "मी एक सफरचंद विकत घेतो.", "इख काउफे आयनेन अप्फेल"],
      ["Ich sehe die Frau.", "मी त्या स्त्रीला पाहतो.", "इख झेए डी फ्राऊ"]
    ],
    quiz: [
      { q: "Akkusativ मध्ये DER चे रूप काय?", options: ["Die", "Den", "Das"], a: 1, why: "Masculine article DER चे DEN होते." },
      { q: "Ich sehe ___ Mann.", options: ["den", "der", "die"], a: 0, why: "Mann हा masculine direct object आहे." },
      { q: "Nominativ म्हणजे काय?", options: ["कृती करणारा Subject", "फक्त क्रियापद", "काळ"], a: 0, why: "Nominativ हा subject दाखवतो." }
    ]
  }
];

export default function Grammar() {
  const [selected, setSelected] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem("linguapath-grammar-progress") || "{}");
    } catch {
      return {};
    }
  });
  const lesson = lessons[selected];
  const score = lesson.quiz.filter((q, i) => answers[i] === q.a).length;

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const voice = new SpeechSynthesisUtterance(text);
    voice.lang = "de-DE";
    voice.rate = 0.82;
    speechSynthesis.speak(voice);
  }

  function chooseLesson(index: number) {
    setSelected(index);
    setAnswers({});
    setChecked(false);
  }

  return (
    <div className="grammar-page">
      <section className="panel">
        <span className="tag">GERMAN A1 • GRAMMAR COURSE</span>
        <h2>German Grammar मराठीत शिका</h2>
        <p>प्रत्येक धडा वाचा, उदाहरणे ऐका आणि शेवटी Quiz सोडवा.</p>
        <div className="grammar-menu">
          {lessons.map((item, index) => (
            <button key={item.id} className={selected === index ? "primary" : "secondary"} onClick={() => chooseLesson(index)}>
              {item.title} {progress[item.id] !== undefined ? "✓ Completed (" + progress[item.id] + "/" + item.quiz.length + ")" : ""}
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <span className="tag">YOUR GRAMMAR PROGRESS</span>
        <h3>{Object.keys(progress).length} / {lessons.length} Lessons Completed</h3>
        <div className="bar">
          <i style={{ width: (Object.keys(progress).length / lessons.length * 100) + "%" }} />
        </div>
        <p>एकूण प्रगती: {Math.round(Object.keys(progress).length / lessons.length * 100)}%</p>
        <p>सर्वोत्तम Quiz Marks: {Object.values(progress).reduce((total, marks) => total + marks, 0)} / {lessons.length * 3}</p>
      </section>

      <section className="panel">
        <span className="tag">LESSON {selected + 1} OF {lessons.length}</span>
        <h2>{lesson.title}</h2>
        <p>{lesson.intro}</p>
        <h3>नियम समजून घ्या</h3>
        <ul>{lesson.rules.map((rule, i) => <li key={i}>{rule}</li>)}</ul>
      </section>

      <section className="panel">
        <h3>German Examples आणि उच्चार</h3>
        {lesson.examples.map(([de, mr, pron]) => (
          <div className="example" key={de}>
            <div><b>{de}</b><p>{mr}</p><small>उच्चार: {pron}</small></div>
            <button className="secondary" onClick={() => speak(de)}>🔊 ऐका</button>
          </div>
        ))}
      </section>

      <section className="panel">
        <span className="tag">PRACTICE QUIZ</span>
        <h3>तुम्हाला समजले का?</h3>
        {lesson.quiz.map((q, i) => (
          <div className="question" key={i}>
            <b>{i + 1}. {q.q}</b>
            <div className="opts">
              {q.options.map((option, j) => (
                <button key={j} disabled={checked} className={answers[i] === j ? "chosen" : ""} onClick={() => setAnswers(old => ({ ...old, [i]: j }))}>
                  {option}
                </button>
              ))}
            </div>
            {checked && <p>{answers[i] === q.a ? "✓ बरोबर!" : "योग्य उत्तर: " + q.options[q.a]} — {q.why}</p>}
          </div>
        ))}
        {!checked ? (
          <button className="primary" disabled={Object.keys(answers).length !== lesson.quiz.length} onClick={() => { const next = { ...progress, [lesson.id]: score }; setProgress(next); localStorage.setItem("linguapath-grammar-progress", JSON.stringify(next)); setChecked(true); }}>Check Answers</button>
        ) : (
          <div><h3>तुमचा Score: {score}/{lesson.quiz.length}</h3><button className="primary" onClick={() => chooseLesson(selected)}>पुन्हा सराव करा</button></div>
        )}
      </section>
    </div>
  );
}


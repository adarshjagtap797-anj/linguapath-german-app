const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");

if (s.includes('id: "a2-dativ-advanced"')) {
  console.log("A2 lessons already exist. No changes made.");
  process.exit(0);
}

const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found. File unchanged.");
  process.exit(1);
}

const a2 = [
  {
    id: "a2-dativ-advanced",
    title: "A2.1 – Dativ Case Advanced",
    intro: "Dativ हा indirect object दाखवतो. कोणाला? किंवा कशाला? या प्रश्नांची उत्तरे Dativ मध्ये मिळतात.",
    rules: [
      "Masculine: der → dem",
      "Feminine: die → der",
      "Neuter: das → dem",
      "Plural: die → den; अनेक plural nouns ला -n जोडतात.",
      "Dativ verbs: helfen, danken, gefallen, gehören.",
      "Dativ ओळखण्यासाठी Wem? हा प्रश्न विचारा."
    ],
    examples: [
      ["Ich helfe dem Mann.", "मी त्या पुरुषाला मदत करतो.", "इख हेल्फे डेम मान"],
      ["Sie dankt der Lehrerin.", "ती शिक्षिकेचे आभार मानते.", "झी डांक्ट देर लेअररीन"],
      ["Das Buch gehört dem Kind.", "पुस्तक त्या मुलाचे आहे.", "दास बूख गेहोर्ट डेम किंट"],
      ["Wir helfen den Kindern.", "आम्ही मुलांना मदत करतो.", "वीअर हेल्फेन डेन किंडर्न"],
      ["Er antwortet seinem Vater.", "तो त्याच्या वडिलांना उत्तर देतो.", "एअर आंटवोर्टेट झायनेम फाटर"],
      ["Ich gebe der Frau das Buch.", "मी त्या स्त्रीला पुस्तक देतो.", "इख गेबे देर फ्राऊ दास बूख"],
      ["Die Tasche gehört meiner Mutter.", "ती बॅग माझ्या आईची आहे.", "डी टाशे गेहोर्ट मायनर मुटर"],
      ["Kannst du mir helfen?", "तू मला मदत करू शकतोस का?", "कान्स्ट डू मीर हेल्फेन"]
    ],
    quiz: [
      { q: "Dativ मध्ये DEM कोणासाठी?", options: ["Masculine आणि Neuter", "फक्त Feminine", "Plural"], a: 0, why: "Masculine आणि Neuter मध्ये DEM वापरतात." },
      { q: "Dativ मध्ये DIE चे रूप?", options: ["den", "der", "dem"], a: 1, why: "Feminine Dativ मध्ये DER येते." },
      { q: "Wem hilft er?", options: ["dem Mann", "den Mann", "der Mann"], a: 0, why: "Helfen सोबत Dativ वापरतात." },
      { q: "Plural Dativ article?", options: ["den", "dem", "des"], a: 0, why: "Plural Dativ मध्ये DEN वापरतात." },
      { q: "Dativ कोणता प्रश्न दाखवतो?", options: ["Wer?", "Wem?", "Wann?"], a: 1, why: "Dativ साठी Wem? विचारतात." },
      { q: "Ich helfe ___ Frau.", options: ["die", "der", "den"], a: 1, why: "Frau Feminine Dativ आहे." },
      { q: "Danken सोबत कोणती case?", options: ["Dativ", "Akkusativ", "Nominativ"], a: 0, why: "Danken हा Dativ verb आहे." },
      { q: "Das Buch gehört ___ Kind.", options: ["dem", "den", "das"], a: 0, why: "Kind Neuter आहे; Dativ मध्ये DEM." },
      { q: "Dativ plural मध्ये कोणते ending अनेकदा येते?", options: ["-s", "-n", "-e"], a: 1, why: "अनेक plural nouns ला -n जोडतात." },
      { q: "Ich gebe ___ Kindern Süßigkeiten.", options: ["den", "die", "das"], a: 0, why: "Kindern हे plural Dativ आहे." }
    ]
  },
  {
    id: "a2-akk-dat",
    title: "A2.2 – Akkusativ vs Dativ",
    intro: "Akkusativ direct object दाखवतो आणि Dativ indirect object दाखवतो. दोन्ही एकाच वाक्यात येऊ शकतात.",
    rules: [
      "Akkusativ साठी Wen? किंवा Was? विचारतात.",
      "Dativ साठी Wem? विचारतात.",
      "Ich gebe dem Kind den Ball: dem Kind = Dativ, den Ball = Akkusativ.",
      "काही verbs नेहमी Dativ घेतात: helfen, danken, gefallen.",
      "काही verbs Akkusativ घेतात: sehen, kaufen, haben.",
      "दोन objects असतील तर त्यांची भूमिका ओळखा."
    ],
    examples: [
      ["Ich sehe den Mann.", "मी त्या पुरुषाला पाहतो.", "इख झेए डेन मान"],
      ["Ich helfe dem Mann.", "मी त्या पुरुषाला मदत करतो.", "इख हेल्फे डेम मान"],
      ["Sie gibt dem Kind einen Apfel.", "ती मुलाला एक सफरचंद देते.", "झी गिब्ट डेम किंट आयनन आप्फेल"],
      ["Er kauft seiner Mutter Blumen.", "तो त्याच्या आईसाठी फुले खरेदी करतो.", "एअर काउफ्ट झायनर मुटर ब्लूमन"],
      ["Wir schreiben dem Lehrer eine E-Mail.", "आम्ही शिक्षकांना ई-मेल लिहितो.", "वीअर श्रायबेन डेम लेअरर आयने ई-मेल"],
      ["Ich frage den Lehrer.", "मी शिक्षकांना प्रश्न विचारतो.", "इख फ्रागे डेन लेअरर"],
      ["Kannst du mir das Buch geben?", "तू मला ते पुस्तक देऊ शकतोस का?", "कान्स्ट डू मीर दास बूख गेबेन"],
      ["Sie zeigt ihrem Bruder das Foto.", "ती तिच्या भावाला फोटो दाखवते.", "झी त्सायग्ट ईरम ब्रूडर दास फोटो"]
    ],
    quiz: [
      { q: "Ich sehe ___ Hund.", options: ["dem", "den", "der"], a: 1, why: "Sehen सोबत Akkusativ येतो." },
      { q: "Ich helfe ___ Kind.", options: ["dem", "das", "den"], a: 0, why: "Helfen सोबत Dativ येतो." },
      { q: "Wen? कोणती case?", options: ["Dativ", "Akkusativ", "Genitiv"], a: 1, why: "Wen? हा Akkusativ प्रश्न आहे." },
      { q: "Wem? कोणती case?", options: ["Dativ", "Nominativ", "Akkusativ"], a: 0, why: "Wem? हा Dativ प्रश्न आहे." },
      { q: "Ich gebe ___ Frau den Schlüssel.", options: ["der", "die", "den"], a: 0, why: "Frau हा Dativ indirect object आहे." },
      { q: "Den Schlüssel म्हणजे?", options: ["Dativ", "Akkusativ", "Nominativ"], a: 1, why: "तो direct object आहे." },
      { q: "Kaufen सोबत साधारण कोणती case?", options: ["Akkusativ", "Dativ", "Genitiv"], a: 0, why: "Kaufen हा Akkusativ verb आहे." },
      { q: "Danken सोबत कोणती case?", options: ["Akkusativ", "Dativ", "Genitiv"], a: 1, why: "Danken सोबत Dativ येतो." },
      { q: "Sie gibt ___ Mann ein Buch.", options: ["dem", "den", "der"], a: 0, why: "Mann हा Dativ receiver आहे." },
      { q: "Ein Buch या वाक्यात काय आहे?", options: ["Direct object", "Subject", "Time"], a: 0, why: "पुस्तक ही दिली जाणारी वस्तू आहे." }
    ]
  },
  {
    id: "a2-two-way-prepositions",
    title: "A2.3 – Wechselpräpositionen",
    intro: "काही German prepositions जागा आणि हालचाल या दोन्हींसाठी वापरतात. त्यांना two-way prepositions म्हणतात.",
    rules: [
      "मुख्य शब्द: an, auf, hinter, in, neben, über, unter, vor, zwischen.",
      "Wo? म्हणजे कुठे स्थिर आहे? उत्तर Dativ मध्ये.",
      "Wohin? म्हणजे कुठे जात आहे? उत्तर Akkusativ मध्ये.",
      "Ich bin in der Schule = Dativ.",
      "Ich gehe in die Schule = Akkusativ.",
      "फक्त हालचाल आहे म्हणून Akkusativ होत नाही; दिशा/गंतव्य महत्त्वाचे आहे."
    ],
    examples: [
      ["Das Buch liegt auf dem Tisch.", "पुस्तक टेबलावर ठेवलेले आहे.", "दास बूख लीग्ट आउफ डेम टिश"],
      ["Ich lege das Buch auf den Tisch.", "मी पुस्तक टेबलावर ठेवतो.", "इख लेगे दास बूख आउफ डेन टिश"],
      ["Die Katze ist unter dem Stuhl.", "मांजर खुर्चीखाली आहे.", "डी कात्से इस्त उन्टर डेम श्टूल"],
      ["Die Katze läuft unter den Tisch.", "मांजर टेबलाखाली जाते.", "डी कात्से लॉइफ्ट उन्टर डेन टिश"],
      ["Wir sind in der Küche.", "आम्ही स्वयंपाकघरात आहोत.", "वीअर झिंट इन देर क्यूशे"],
      ["Wir gehen in die Küche.", "आम्ही स्वयंपाकघरात जातो.", "वीअर गेहेन इन डी क्यूशे"],
      ["Das Bild hängt an der Wand.", "चित्र भिंतीवर लटकले आहे.", "दास बिल्ट हेंग्ट आन देर वांट"],
      ["Ich hänge das Bild an die Wand.", "मी चित्र भिंतीवर लावतो.", "इख हेंग्गे दास बिल्ट आन डी वांट"]
    ],
    quiz: [
      { q: "Wo? साठी कोणती case?", options: ["Dativ", "Akkusativ", "Genitiv"], a: 0, why: "स्थिर स्थानासाठी Dativ." },
      { q: "Wohin? साठी कोणती case?", options: ["Nominativ", "Akkusativ", "Dativ"], a: 1, why: "दिशा/गंतव्य दाखवताना Akkusativ." },
      { q: "Ich bin ___ Zimmer.", options: ["im", "ins", "in den"], a: 0, why: "Im = in dem, Dativ." },
      { q: "Ich gehe ___ Zimmer.", options: ["im", "ins", "in dem"], a: 1, why: "Ins = in das, Akkusativ." },
      { q: "Auf हा कोणत्या प्रकारचा preposition?", options: ["Two-way", "फक्त Dativ", "फक्त Genitiv"], a: 0, why: "Auf हा Wechselpräposition आहे." },
      { q: "Das Bild hängt an ___ Wand.", options: ["die", "der", "den"], a: 1, why: "स्थिर जागा असल्याने Dativ." },
      { q: "Ich stelle die Lampe auf ___ Tisch.", options: ["dem", "den", "der"], a: 1, why: "कुठे ठेवतो? दिशा असल्याने Akkusativ." },
      { q: "Unter म्हणजे काय?", options: ["खाली", "वर", "मागे"], a: 0, why: "Unter म्हणजे खाली." },
      { q: "Zwischen म्हणजे काय?", options: ["मध्ये / दोघांच्या मध्ये", "समोर", "बाहेर"], a: 0, why: "Zwischen म्हणजे between." },
      { q: "स्थिर स्थान दाखवणारे वाक्य कोणते?", options: ["Ich bin im Park.", "Ich gehe in den Park.", "Ich fahre in die Stadt."], a: 0, why: "Ich bin im Park मध्ये स्थिर स्थान आहे." }
    ]
  },
  {
    id: "a2-adjective-endings",
    title: "A2.4 – Adjektivdeklination",
    intro: "German मध्ये adjective noun च्या आधी आल्यास article आणि gender नुसार त्याचे ending बदलते.",
    rules: [
      "Definite article नंतर adjective ending अनेकदा -e किंवा -en असते.",
      "der gute Mann, die nette Frau, das kleine Kind.",
      "Plural definite article नंतर adjective ला सामान्यतः -en लागते.",
      "Indefinite article नंतर: ein guter Mann, eine nette Frau.",
      "Adjective ending ठरवताना gender, number आणि case पाहा.",
      "Adjective predicate स्वरूपात असेल तर ending लागत नाही: Das Haus ist schön."
    ],
    examples: [
      ["Der alte Mann ist freundlich.", "तो वृद्ध पुरुष मैत्रीपूर्ण आहे.", "डेर आल्टे मान इस्त फ्रॉइंटलिश"],
      ["Die schöne Stadt ist groß.", "सुंदर शहर मोठे आहे.", "डी श्योनə श्टाट इस्त ग्रोस"],
      ["Das kleine Kind spielt.", "लहान मूल खेळते.", "दास क्लायने किंट श्पील्ट"],
      ["Ich sehe den alten Mann.", "मी त्या वृद्ध पुरुषाला पाहतो.", "इख झेए डेन आल्टन मान"],
      ["Sie trägt eine rote Jacke.", "ती लाल जॅकेट घालते.", "झी ट्रेग्ट आयने रोते याके"],
      ["Wir kaufen frisches Brot.", "आम्ही ताजी ब्रेड खरेदी करतो.", "वीअर काउफेन फ्रिशेस ब्रोट"],
      ["Die netten Kinder lernen Deutsch.", "प्रेमळ मुले जर्मन शिकतात.", "डी नेटेन किंडर लेअरनेन डॉइच"],
      ["Das ist ein guter Film.", "हा एक चांगला चित्रपट आहे.", "दास इस्त आइन गूटर फिल्म"]
    ],
    quiz: [
      { q: "Der ___ Mann.", options: ["gute", "guter", "guten"], a: 0, why: "Nominativ masculine definite article नंतर -e." },
      { q: "Die ___ Frau.", options: ["netter", "nette", "netten"], a: 1, why: "Feminine Nominativ मध्ये -e." },
      { q: "Das ___ Kind.", options: ["kleiner", "kleine", "kleines"], a: 1, why: "Neuter definite article नंतर -e." },
      { q: "Ich sehe den ___ Mann.", options: ["alte", "alten", "alter"], a: 1, why: "Akkusativ masculine मध्ये -en." },
      { q: "Ein ___ Mann.", options: ["guter", "gute", "guten"], a: 0, why: "Ein guter Mann." },
      { q: "Eine ___ Jacke.", options: ["rote", "roter", "rotes"], a: 0, why: "Feminine Nominativ मध्ये -e." },
      { q: "Die ___ Kinder.", options: ["netten", "nette", "netter"], a: 0, why: "Plural definite article नंतर -en." },
      { q: "Das Haus ist ___.", options: ["schön", "schöne", "schöner"], a: 0, why: "Predicate adjective ला ending लागत नाही." },
      { q: "Ich kaufe einen ___ Mantel.", options: ["schwarze", "schwarzen", "schwarzer"], a: 1, why: "Akkusativ masculine indefinite article नंतर -en." },
      { q: "Adjective ending ठरवताना काय पाहावे?", options: ["Gender, number, case", "फक्त verb", "फक्त वेळ"], a: 0, why: "तीनही गोष्टी महत्त्वाच्या आहेत." }
    ]
  },
  {
    id: "a2-perfekt-advanced",
    title: "A2.5 – Perfekt Advanced",
    intro: "Perfekt हा बोलण्यात भूतकाळ सांगण्यासाठी खूप वापरला जाणारा tense आहे.",
    rules: [
      "Perfekt = haben किंवा sein + Partizip II.",
      "बहुतेक verbs सोबत haben वापरतात.",
      "स्थान बदल किंवा अवस्था बदल दाखवणाऱ्या काही verbs सोबत sein वापरतात.",
      "Regular verb: machen → gemacht.",
      "काही irregular verbs: sehen → gesehen, schreiben → geschrieben.",
      "Partizip II वाक्याच्या शेवटी येतो.",
      "Separable verb: einkaufen → eingekauft.",
      "Unseparable prefix verbs मध्ये ge- येत नाही: besuchen → besucht."
    ],
    examples: [
      ["Ich habe Deutsch gelernt.", "मी जर्मन शिकलो.", "इख हाबे डॉइच गेलेअर्न्ट"],
      ["Sie hat einen Film gesehen.", "तिने चित्रपट पाहिला.", "झी हाट आयनन फिल्म गेझेएन"],
      ["Wir sind nach Berlin gefahren.", "आम्ही बर्लिनला गेलो.", "वीअर झिंट नाख बेर्लीन गेफारन"],
      ["Er ist spät aufgestanden.", "तो उशिरा उठला.", "एअर इस्त श्पेट आउफगेष्टांडन"],
      ["Ich habe meine Mutter angerufen.", "मी माझ्या आईला फोन केला.", "इख हाबे मायने मुटर आंगेरूफन"],
      ["Sie hat das Buch gelesen.", "तिने पुस्तक वाचले.", "झी हाट दास बूख गेलेझन"],
      ["Wir haben zusammen gekocht.", "आम्ही एकत्र स्वयंपाक केला.", "वीअर हाबेन त्सुझामेन गेकोख्ट"],
      ["Er hat seine Hausaufgaben gemacht.", "त्याने गृहपाठ केला.", "एअर हाट झायने हाउसआउफगाबेन गेमाख्ट"]
    ],
    quiz: [
      { q: "Perfekt ची रचना काय?", options: ["haben/sein + Partizip II", "केवळ infinitive", "werden + infinitive"], a: 0, why: "Perfekt मध्ये auxiliary आणि Partizip II असतो." },
      { q: "Ich ___ gelernt.", options: ["bin", "habe", "werde"], a: 1, why: "Lernen सोबत haben." },
      { q: "Wir ___ gefahren.", options: ["haben", "sind", "werden"], a: 1, why: "Fahren मध्ये प्रवास/स्थानबदल; येथे sein." },
      { q: "Machen चे Partizip II?", options: ["gemacht", "gemachen", "gemachtet"], a: 0, why: "Machen → gemacht." },
      { q: "Sehen चे Partizip II?", options: ["geseht", "gesehen", "gesieht"], a: 1, why: "Sehen → gesehen." },
      { q: "Partizip II साधारण कुठे येतो?", options: ["वाक्याच्या शेवटी", "नेहमी सुरुवातीला", "subject च्या आधी"], a: 0, why: "मुख्य वाक्यात Partizip II शेवटी येतो." },
      { q: "Anrufen चे Partizip II?", options: ["angeruft", "angerufen", "geanrufen"], a: 1, why: "Anrufen → angerufen." },
      { q: "Besuchen चे Partizip II?", options: ["gebesucht", "besucht", "besuchen"], a: 1, why: "Unseparable prefix मुळे ge- येत नाही." },
      { q: "Aufstehen चे Partizip II?", options: ["aufgestanden", "geaufstehen", "aufgestanden sein"], a: 0, why: "Aufstehen → aufgestanden." },
      { q: "Perfekt प्रामुख्याने कुठे वापरतात?", options: ["बोलण्यात भूतकाळ", "फक्त भविष्य", "फक्त आज्ञा"], a: 0, why: "Perfekt हा बोलण्यात भूतकाळासाठी सामान्य आहे." }
    ]
  }
];

s = s.replace(marker, ",\n" + a2.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("A2 first 5 detailed lessons added successfully.");

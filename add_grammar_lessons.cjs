const fs = require("fs");

const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");

const marker = "];\n\nexport default function Grammar()";

const extra = `
  {
    id: "modal",
    title: "9. Modal Verbs – können, müssen, wollen",
    intro: "Modal verbs मुळे क्षमता, गरज आणि इच्छा व्यक्त करता येते.",
    rules: [
      "KÖNNEN = शकणे",
      "MÜSSEN = आवश्यक असणे",
      "WOLLEN = इच्छा असणे",
      "Modal verb दुसऱ्या स्थानावर आणि मुख्य verb शेवटी infinitive स्वरूपात येतो.",
      "Ich kann Deutsch sprechen. = मी जर्मन बोलू शकतो."
    ],
    examples: [
      ["Ich kann schwimmen.", "मी पोहू शकतो.", "इख कान श्विमेन"],
      ["Du musst lernen.", "तुला अभ्यास करणे आवश्यक आहे.", "डू मुस्त लेअरनेन"],
      ["Wir wollen reisen.", "आम्हाला प्रवास करायचा आहे.", "वीअर व्होलेन राइझेन"]
    ],
    quiz: [
      { q: "KÖNNEN म्हणजे काय?", options: ["शकणे", "खाणे", "जाणे"], a: 0, why: "KÖNNEN म्हणजे can / शकणे." },
      { q: "Ich ___ Deutsch sprechen.", options: ["kann", "können", "kannst"], a: 0, why: "ICH सोबत KANN वापरतो." },
      { q: "मुख्य verb कुठे येतो?", options: ["सुरुवातीला", "शेवटी", "कुठेही"], a: 1, why: "Modal sentence मध्ये मुख्य verb शेवटी येतो." }
    ]
  },
  {
    id: "questions",
    title: "10. W-Questions आणि Yes/No Questions",
    intro: "जर्मन भाषेत प्रश्न विचारण्याची पद्धत शिका.",
    rules: [
      "WER = कोण?",
      "WAS = काय?",
      "WO = कुठे?",
      "WANN = केव्हा?",
      "WARUM = का?",
      "W-Question मध्ये प्रश्नार्थक शब्द प्रथम आणि verb दुसऱ्या स्थानी येतो.",
      "Yes/No प्रश्नात verb प्रथम येतो."
    ],
    examples: [
      ["Wie heißt du?", "तुझे नाव काय आहे?", "वी हाइस्ट डू"],
      ["Wo wohnst du?", "तू कुठे राहतोस?", "व्हो व्होनस्ट डू"],
      ["Kommst du heute?", "तू आज येणार आहेस का?", "कोम्स्ट डू हॉइटे"]
    ],
    quiz: [
      { q: "WO म्हणजे काय?", options: ["कधी", "कुठे", "का"], a: 1, why: "WO म्हणजे कुठे." },
      { q: "W-Question मध्ये verb कुठे?", options: ["दुसऱ्या स्थानी", "शेवटी", "पहिल्या स्थानी"], a: 0, why: "W-Question मध्ये verb दुसऱ्या स्थानी येतो." },
      { q: "Yes/No प्रश्नात काय प्रथम येते?", options: ["Noun", "Verb", "Adjective"], a: 1, why: "Yes/No प्रश्नात verb प्रथम येतो." }
    ]
  },
  {
    id: "possessive",
    title: "11. Possessive Pronouns – माझे, तुझे",
    intro: "मालकी किंवा संबंध दाखवण्यासाठी possessive words वापरतात.",
    rules: [
      "MEIN = माझे",
      "DEIN = तुझे",
      "SEIN = त्याचे (पुरुष)",
      "IHR = तिचे",
      "UNSER = आमचे",
      "EUER = तुमचे",
      "Article आणि gender नुसार mein, meine, meinen अशी रूपे बदलतात."
    ],
    examples: [
      ["Das ist mein Buch.", "हे माझे पुस्तक आहे.", "दास इस्त माइन बुख"],
      ["Das ist deine Mutter.", "ही तुझी आई आहे.", "दास इस्त डाइने मुटर"],
      ["Unser Haus ist groß.", "आमचे घर मोठे आहे.", "उनझर हाउस इस्त ग्रोस"]
    ],
    quiz: [
      { q: "MEIN म्हणजे काय?", options: ["माझे", "तुझे", "त्याचे"], a: 0, why: "MEIN म्हणजे माझे." },
      { q: "Das ist ___ Mutter. (माझी)", options: ["mein", "meine", "meinen"], a: 1, why: "Mutter feminine असल्यामुळे MEINE." },
      { q: "UNSER म्हणजे काय?", options: ["तुमचे", "आमचे", "तिचे"], a: 1, why: "UNSER म्हणजे आमचे." }
    ]
  },
  {
    id: "dativ",
    title: "12. Dativ Case",
    intro: "Dativ हा प्रामुख्याने indirect object दाखवतो.",
    rules: [
      "Nominativ: DER, DIE, DAS",
      "Dativ: DEM, DER, DEM",
      "Plural Dativ: DEN (noun ला अनेकदा -n जोडतात).",
      "MIT, NACH, BEI, SEIT, VON, ZU यांच्यानंतर Dativ येतो.",
      "Ich helfe dem Mann. = मी त्या पुरुषाला मदत करतो."
    ],
    examples: [
      ["Ich helfe dem Kind.", "मी त्या मुलाला मदत करतो.", "इख हेल्फे डेम किंट"],
      ["Ich fahre mit dem Bus.", "मी बसने जातो.", "इख फारे मिट डेम बुस"],
      ["Sie ist bei der Mutter.", "ती आईकडे आहे.", "झी इस्त बाइ देर मुटर"]
    ],
    quiz: [
      { q: "Dativ मध्ये DER चे रूप?", options: ["Den", "Dem", "Das"], a: 1, why: "Masculine Dativ मध्ये DEM येतो." },
      { q: "MIT नंतर कोणता case?", options: ["Dativ", "Nominativ", "Akkusativ"], a: 0, why: "MIT नंतर Dativ वापरतात." },
      { q: "Dativ मध्ये DIE चे रूप?", options: ["Der", "Dem", "Den"], a: 0, why: "Feminine Dativ मध्ये DER येतो." }
    ]
  },
  {
    id: "separable",
    title: "13. Separable Verbs",
    intro: "काही German verbs मध्ये prefix वेगळा होऊन वाक्याच्या शेवटी जातो.",
    rules: [
      "AUFSTEHEN = उठणे",
      "EINKAUFEN = खरेदी करणे",
      "ANRUFEN = फोन करणे",
      "साध्या मुख्य वाक्यात conjugated verb दुसऱ्या स्थानी आणि prefix शेवटी जातो.",
      "Ich stehe um 7 Uhr auf."
    ],
    examples: [
      ["Ich stehe früh auf.", "मी लवकर उठतो.", "इख श्टेए फ्र्यू आउफ"],
      ["Wir kaufen heute ein.", "आम्ही आज खरेदी करतो.", "वीअर काउफेन हॉइटे आइन"],
      ["Ich rufe dich an.", "मी तुला फोन करतो.", "इख रूफे डिख आन"]
    ],
    quiz: [
      { q: "AUFSTEHEN म्हणजे काय?", options: ["उठणे", "बसणे", "झोपणे"], a: 0, why: "AUFSTEHEN म्हणजे उठणे." },
      { q: "Ich stehe früh ___.", options: ["ein", "auf", "an"], a: 1, why: "AUFSTEHEN चा prefix AUF शेवटी जातो." },
      { q: "Separable verb मध्ये prefix कुठे जातो?", options: ["शेवटी", "नेहमी प्रथम", "गाळला जातो"], a: 0, why: "मुख्य वाक्यात prefix शेवटी जातो." }
    ]
  },
  {
    id: "prepositions",
    title: "14. Prepositions – स्थान आणि दिशा",
    intro: "Prepositions जागा, दिशा आणि संबंध दाखवतात.",
    rules: [
      "IN = मध्ये",
      "AUF = वर",
      "UNTER = खाली",
      "NEBEN = बाजूला",
      "AN = जवळ / येथे",
      "WO? म्हणजे स्थान – अनेक two-way prepositions सोबत Dativ.",
      "WOHIN? म्हणजे दिशा – अनेक two-way prepositions सोबत Akkusativ."
    ],
    examples: [
      ["Das Buch liegt auf dem Tisch.", "पुस्तक टेबलावर आहे.", "दास बुख लीग्ट आउफ डेम टिश"],
      ["Ich gehe in die Schule.", "मी शाळेत जातो.", "इख गेहे इन डी शूले"],
      ["Der Hund ist unter dem Tisch.", "कुत्रा टेबलाखाली आहे.", "डेर हुंट इस्त उन्टर डेम टिश"]
    ],
    quiz: [
      { q: "IN चा अर्थ?", options: ["मध्ये", "खाली", "वर"], a: 0, why: "IN म्हणजे मध्ये." },
      { q: "WO? प्रश्न कोणता अर्थ दाखवतो?", options: ["दिशा", "स्थान", "वेळ"], a: 1, why: "WO म्हणजे कुठे, म्हणजे स्थान." },
      { q: "WOHIN? म्हणजे काय?", options: ["कुठून", "कुठे (दिशा)", "केव्हा"], a: 1, why: "WOHIN दिशा किंवा destination विचारतो." }
    ]
  },
  {
    id: "perfekt",
    title: "15. Perfekt – भूतकाळ",
    intro: "बोलचालीच्या German मध्ये भूतकाळ सांगण्यासाठी Perfekt खूप वापरतात.",
    rules: [
      "Perfekt = haben किंवा sein + Partizip II.",
      "बहुतेक verbs सोबत HABEN वापरतात.",
      "हालचाल किंवा स्थितीतील बदल दाखवणाऱ्या अनेक verbs सोबत SEIN वापरतात.",
      "Regular verbs मध्ये अनेकदा ge- + stem + -t येते.",
      "उदा. machen → gemacht, lernen → gelernt."
    ],
    examples: [
      ["Ich habe Deutsch gelernt.", "मी जर्मन शिकलो.", "इख हाबे डॉइच गेलेअर्न्ट"],
      ["Sie hat gekocht.", "तिने स्वयंपाक केला.", "झी हात गेकोख्ट"],
      ["Er ist nach Hause gegangen.", "तो घरी गेला.", "एअर इस्त नाख हाउझे गेगांगेन"]
    ],
    quiz: [
      { q: "Perfekt मध्ये कोणती मदत करणारी verbs?", options: ["sein / haben", "werden / können", "machen / gehen"], a: 0, why: "Perfekt मध्ये haben किंवा sein वापरतात." },
      { q: "Lernen चे Partizip II?", options: ["gelernen", "gelernt", "lernte"], a: 1, why: "Lernen → gelernt." },
      { q: "Ich ___ nach Hause gegangen.", options: ["habe", "bin", "hat"], a: 1, why: "Gehen सोबत इथे BIN वापरतो." }
    ]
  },
  {
    id: "future",
    title: "16. Futur – भविष्यकाळ",
    intro: "भविष्यातील कृती सांगण्यासाठी werden वापरतात.",
    rules: [
      "Futur I = werden + infinitive verb.",
      "WERDEN चे रूप: ich werde, du wirst, er wird.",
      "मुख्य infinitive verb वाक्याच्या शेवटी येतो.",
      "बोलचालीत present tense सोबत time word वापरूनही भविष्य सांगतात."
    ],
    examples: [
      ["Ich werde Deutsch lernen.", "मी जर्मन शिकेन.", "इख वेर्डे डॉइच लेअरनेन"],
      ["Du wirst morgen kommen.", "तू उद्या येशील.", "डू विर्स्ट मॉर्गन कोमेन"],
      ["Wir werden reisen.", "आम्ही प्रवास करू.", "वीअर वेर्डेन राइझेन"]
    ],
    quiz: [
      { q: "Futur I मध्ये कोणता verb वापरतात?", options: ["haben", "werden", "sein"], a: 1, why: "Futur I मध्ये WERDEN वापरतात." },
      { q: "Ich ___ lernen.", options: ["werde", "wirst", "wird"], a: 0, why: "ICH सोबत WERDE." },
      { q: "मुख्य verb कुठे येतो?", options: ["शेवटी", "पहिल्या स्थानी", "दुसऱ्या स्थानी"], a: 0, why: "Infinitive verb शेवटी येतो." }
    ]
  },
  {
    id: "imperative",
    title: "17. Imperative – आज्ञार्थी वाक्य",
    intro: "आदेश, विनंती किंवा सूचना देण्यासाठी Imperative वापरतात.",
    rules: [
      "Komm! = ये!",
      "Kommen Sie! = या! (आदरार्थी)",
      "Kommt! = तुम्ही सर्व या!",
      "BITTE जोडल्यास विनंती अधिक नम्र होते."
    ],
    examples: [
      ["Komm bitte!", "कृपया ये!", "कोम बिट्टे"],
      ["Öffnen Sie das Buch!", "पुस्तक उघडा!", "ऑफनेन झी दास बुख"],
      ["Wartet hier!", "इथे थांबा!", "वार्टेट हीअर"]
    ],
    quiz: [
      { q: "Komm! कोणासाठी वापरतात?", options: ["du", "Sie", "wir"], a: 0, why: "Komm हे du साठी आहे." },
      { q: "आदरार्थी आदेश कसा?", options: ["Komm!", "Kommt!", "Kommen Sie!"], a: 2, why: "Kommen Sie हा formal imperative आहे." },
      { q: "BITTE म्हणजे?", options: ["धन्यवाद", "कृपया", "माफ करा"], a: 1, why: "BITTE म्हणजे कृपया." }
    ]
  },
  {
    id: "adjectives",
    title: "18. Adjectives – विशेषणे",
    intro: "Noun चे वर्णन करणारे शब्द म्हणजे adjectives.",
    rules: [
      "GROSS = मोठा",
      "KLEIN = लहान",
      "SCHÖN = सुंदर",
      "म्हणजे Das Haus ist groß. येथे adjective नंतर noun ending लागत नाही.",
      "Noun च्या आधी adjective आल्यास article आणि case नुसार ending बदलू शकते."
    ],
    examples: [
      ["Das Haus ist groß.", "घर मोठे आहे.", "दास हाउस इस्त ग्रोस"],
      ["Der kleine Hund ist süß.", "लहान कुत्रा गोड आहे.", "डेर क्लाइने हुंट इस्त झ्यूस"],
      ["Eine schöne Blume.", "एक सुंदर फूल.", "आइने श्योने ब्लूमे"]
    ],
    quiz: [
      { q: "GROSS म्हणजे?", options: ["लहान", "मोठा", "नवीन"], a: 1, why: "GROSS म्हणजे मोठा." },
      { q: "SCHÖN म्हणजे?", options: ["सुंदर", "वाईट", "थंड"], a: 0, why: "SCHÖN म्हणजे सुंदर." },
      { q: "Adjective काय करते?", options: ["नामाचे वर्णन", "प्रश्न विचारते", "कृती दाखवते"], a: 0, why: "Adjective नामाचे वर्णन करते." }
    ]
  },
  {
    id: "time",
    title: "19. Time, Days आणि Dates",
    intro: "वेळ, दिवस आणि तारीख जर्मनमध्ये सांगायला शिका.",
    rules: [
      "HEUTE = आज",
      "MORGEN = उद्या",
      "GESTERN = काल",
      "UM वापरून घड्याळाची वेळ सांगतात: um 8 Uhr.",
      "AM Montag = सोमवारी; IM Januar = जानेवारीमध्ये.",
      "DER ERSTE = पहिला; DER ZWEITE = दुसरा."
    ],
    examples: [
      ["Es ist acht Uhr.", "आठ वाजले आहेत.", "एस इस्त आख्ट ऊर"],
      ["Heute ist Montag.", "आज सोमवार आहे.", "हॉइटे इस्त मोंटाग"],
      ["Ich komme um neun Uhr.", "मी नऊ वाजता येतो.", "इख कोमे उम नॉयन ऊर"]
    ],
    quiz: [
      { q: "HEUTE म्हणजे?", options: ["काल", "आज", "उद्या"], a: 1, why: "HEUTE म्हणजे आज." },
      { q: "वेळ सांगताना कोणता शब्द?", options: ["um", "mit", "von"], a: 0, why: "वेळेसाठी UM वापरतात." },
      { q: "MORGEN म्हणजे?", options: ["उद्या", "आज", "काल"], a: 0, why: "MORGEN म्हणजे उद्या." }
    ]
  },
  {
    id: "conjunctions",
    title: "20. Conjunctions – und, aber, oder",
    intro: "दोन शब्द किंवा वाक्ये जोडण्यासाठी conjunctions वापरतात.",
    rules: [
      "UND = आणि",
      "ABER = पण",
      "ODER = किंवा",
      "DENN = कारण",
      "या basic conjunctions नंतर सामान्य मुख्य वाक्याचा word order कायम राहतो."
    ],
    examples: [
      ["Ich lerne Deutsch und Englisch.", "मी जर्मन आणि इंग्रजी शिकतो.", "इख लेअरने डॉइच उंट एंग्लिश"],
      ["Ich bin müde, aber glücklich.", "मी थकलो आहे, पण आनंदी आहे.", "इख बिन म्यूडे आबा ग्लुकलिख"],
      ["Tee oder Kaffee?", "चहा की कॉफी?", "टे ओडर काफे"]
    ],
    quiz: [
      { q: "UND म्हणजे?", options: ["पण", "आणि", "कारण"], a: 1, why: "UND म्हणजे आणि." },
      { q: "ABER म्हणजे?", options: ["पण", "किंवा", "आणि"], a: 0, why: "ABER म्हणजे पण." },
      { q: "ODER म्हणजे?", options: ["कारण", "आणि", "किंवा"], a: 2, why: "ODER म्हणजे किंवा." }
    ]
  },
  {
    id: "reflexive",
    title: "21. Reflexive Verbs",
    intro: "स्वतःवर होणारी कृती दाखवणाऱ्या verbs ना reflexive verbs म्हणतात.",
    rules: [
      "SICH WASCHEN = स्वतःला धुणे",
      "ICH WASCHЕ MICH = मी स्वतःला धुतो.",
      "DU WÄSCHST DICH = तू स्वतःला धुतोस.",
      "MICH, DICH, SICH ही reflexive pronouns आहेत."
    ],
    examples: [
      ["Ich wasche mich.", "मी स्वतःला धुतो.", "इख वाशे मिख"],
      ["Du freust dich.", "तू आनंदी होतोस.", "डू फ्रॉयस्ट डिख"],
      ["Er rasiert sich.", "तो दाढी करतो.", "एअर राझीर्ट झिख"]
    ],
    quiz: [
      { q: "ICH सोबत reflexive pronoun?", options: ["dich", "mich", "sich"], a: 1, why: "ICH सोबत MICH वापरतात." },
      { q: "SICH WASCHEN म्हणजे?", options: ["स्वतःला धुणे", "खरेदी करणे", "झोपणे"], a: 0, why: "SICH WASCHEN म्हणजे स्वतःला धुणे." },
      { q: "DU सोबत कोणते रूप?", options: ["mich", "sich", "dich"], a: 2, why: "DU सोबत DICH वापरतात." }
    ]
  },
  {
    id: "comparative",
    title: "22. Comparative – तुलना",
    intro: "दोन गोष्टींची तुलना करण्यासाठी comparative वापरतात.",
    rules: [
      "klein → kleiner = अधिक लहान",
      "schnell → schneller = अधिक वेगवान",
      "oft comparative मध्ये -er जोडतात.",
      "तुलना करताना ALS वापरतात: größer als.",
      "सर्व adjectives नियमित नसतात; उदा. gut → besser."
    ],
    examples: [
      ["Mein Haus ist größer.", "माझे घर अधिक मोठे आहे.", "माइन हाउस इस्त ग्रोसर"],
      ["Anna ist älter als Tom.", "अ‍ॅना टॉमपेक्षा मोठी आहे.", "आना इस्त एल्टर आल्स टॉम"],
      ["Deutsch ist besser.", "जर्मन अधिक चांगले आहे.", "डॉइच इस्त बेसर"]
    ],
    quiz: [
      { q: "KLEIN चे comparative?", options: ["kleiner", "kleinest", "klein"], a: 0, why: "KLEIN → KLEINER." },
      { q: "GUT चे comparative?", options: ["guter", "besser", "gutest"], a: 1, why: "GUT चे irregular रूप BESSER आहे." },
      { q: "तुलना करताना कोणता शब्द?", options: ["aber", "als", "und"], a: 1, why: "तुलनेत ALS वापरतात." }
    ]
  },
  {
    id: "genitive",
    title: "23. Genitiv – मालकी दाखवणे",
    intro: "Genitiv चा वापर मालकी किंवा संबंध दाखवण्यासाठी होतो. A1 मध्ये याची प्राथमिक ओळख घ्या.",
    rules: [
      "Genitiv मालकी किंवा संबंध दाखवतो.",
      "Masculine आणि neuter मध्ये DES वापरतात.",
      "Feminine आणि plural मध्ये DER वापरतात.",
      "Masculine आणि neuter noun ला अनेकदा -(e)s ending लागते.",
      "बोलचालीत मालकी दाखवण्यासाठी VON + Dativ देखील ऐकायला मिळते."
    ],
    examples: [
      ["Das Auto des Mannes.", "त्या पुरुषाची कार.", "दास आउटो डेस मानेस"],
      ["Die Tasche der Frau.", "त्या स्त्रीची पिशवी.", "डी टाशे देर फ्राऊ"],
      ["Das Ende des Tages.", "दिवसाचा शेवट.", "दास एन्डे डेस टागेस"]
    ],
    quiz: [
      { q: "Genitiv मध्ये masculine article?", options: ["des", "dem", "den"], a: 0, why: "Masculine Genitiv मध्ये DES येतो." },
      { q: "Feminine Genitiv article?", options: ["des", "der", "dem"], a: 1, why: "Feminine Genitiv मध्ये DER येतो." },
      { q: "Genitiv काय दाखवतो?", options: ["वेळ", "मालकी / संबंध", "भविष्य"], a: 1, why: "Genitiv मालकी किंवा संबंध दाखवतो." }
    ]
  }
`;

if (!s.includes(marker)) {
  console.error("Insertion point not found. No changes made.");
  process.exit(1);
}

s = s.replace(marker, extra + "\n" + marker);
fs.writeFileSync(file, s, "utf8");
console.log("15 new grammar lessons added. Total lessons: 23.");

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
  },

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
,
{
  "id": "a2-dativ-advanced",
  "title": "A2.1 – Dativ Case Advanced",
  "intro": "Dativ हा indirect object दाखवतो. कोणाला? किंवा कशाला? या प्रश्नांची उत्तरे Dativ मध्ये मिळतात.",
  "rules": [
    "Masculine: der → dem",
    "Feminine: die → der",
    "Neuter: das → dem",
    "Plural: die → den; अनेक plural nouns ला -n जोडतात.",
    "Dativ verbs: helfen, danken, gefallen, gehören.",
    "Dativ ओळखण्यासाठी Wem? हा प्रश्न विचारा."
  ],
  "examples": [
    [
      "Ich helfe dem Mann.",
      "मी त्या पुरुषाला मदत करतो.",
      "इख हेल्फे डेम मान"
    ],
    [
      "Sie dankt der Lehrerin.",
      "ती शिक्षिकेचे आभार मानते.",
      "झी डांक्ट देर लेअररीन"
    ],
    [
      "Das Buch gehört dem Kind.",
      "पुस्तक त्या मुलाचे आहे.",
      "दास बूख गेहोर्ट डेम किंट"
    ],
    [
      "Wir helfen den Kindern.",
      "आम्ही मुलांना मदत करतो.",
      "वीअर हेल्फेन डेन किंडर्न"
    ],
    [
      "Er antwortet seinem Vater.",
      "तो त्याच्या वडिलांना उत्तर देतो.",
      "एअर आंटवोर्टेट झायनेम फाटर"
    ],
    [
      "Ich gebe der Frau das Buch.",
      "मी त्या स्त्रीला पुस्तक देतो.",
      "इख गेबे देर फ्राऊ दास बूख"
    ],
    [
      "Die Tasche gehört meiner Mutter.",
      "ती बॅग माझ्या आईची आहे.",
      "डी टाशे गेहोर्ट मायनर मुटर"
    ],
    [
      "Kannst du mir helfen?",
      "तू मला मदत करू शकतोस का?",
      "कान्स्ट डू मीर हेल्फेन"
    ]
  ],
  "quiz": [
    {
      "q": "Dativ मध्ये DEM कोणासाठी?",
      "options": [
        "Masculine आणि Neuter",
        "फक्त Feminine",
        "Plural"
      ],
      "a": 0,
      "why": "Masculine आणि Neuter मध्ये DEM वापरतात."
    },
    {
      "q": "Dativ मध्ये DIE चे रूप?",
      "options": [
        "den",
        "der",
        "dem"
      ],
      "a": 1,
      "why": "Feminine Dativ मध्ये DER येते."
    },
    {
      "q": "Wem hilft er?",
      "options": [
        "dem Mann",
        "den Mann",
        "der Mann"
      ],
      "a": 0,
      "why": "Helfen सोबत Dativ वापरतात."
    },
    {
      "q": "Plural Dativ article?",
      "options": [
        "den",
        "dem",
        "des"
      ],
      "a": 0,
      "why": "Plural Dativ मध्ये DEN वापरतात."
    },
    {
      "q": "Dativ कोणता प्रश्न दाखवतो?",
      "options": [
        "Wer?",
        "Wem?",
        "Wann?"
      ],
      "a": 1,
      "why": "Dativ साठी Wem? विचारतात."
    },
    {
      "q": "Ich helfe ___ Frau.",
      "options": [
        "die",
        "der",
        "den"
      ],
      "a": 1,
      "why": "Frau Feminine Dativ आहे."
    },
    {
      "q": "Danken सोबत कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Nominativ"
      ],
      "a": 0,
      "why": "Danken हा Dativ verb आहे."
    },
    {
      "q": "Das Buch gehört ___ Kind.",
      "options": [
        "dem",
        "den",
        "das"
      ],
      "a": 0,
      "why": "Kind Neuter आहे; Dativ मध्ये DEM."
    },
    {
      "q": "Dativ plural मध्ये कोणते ending अनेकदा येते?",
      "options": [
        "-s",
        "-n",
        "-e"
      ],
      "a": 1,
      "why": "अनेक plural nouns ला -n जोडतात."
    },
    {
      "q": "Ich gebe ___ Kindern Süßigkeiten.",
      "options": [
        "den",
        "die",
        "das"
      ],
      "a": 0,
      "why": "Kindern हे plural Dativ आहे."
    }
  ]
},
{
  "id": "a2-akk-dat",
  "title": "A2.2 – Akkusativ vs Dativ",
  "intro": "Akkusativ direct object दाखवतो आणि Dativ indirect object दाखवतो. दोन्ही एकाच वाक्यात येऊ शकतात.",
  "rules": [
    "Akkusativ साठी Wen? किंवा Was? विचारतात.",
    "Dativ साठी Wem? विचारतात.",
    "Ich gebe dem Kind den Ball: dem Kind = Dativ, den Ball = Akkusativ.",
    "काही verbs नेहमी Dativ घेतात: helfen, danken, gefallen.",
    "काही verbs Akkusativ घेतात: sehen, kaufen, haben.",
    "दोन objects असतील तर त्यांची भूमिका ओळखा."
  ],
  "examples": [
    [
      "Ich sehe den Mann.",
      "मी त्या पुरुषाला पाहतो.",
      "इख झेए डेन मान"
    ],
    [
      "Ich helfe dem Mann.",
      "मी त्या पुरुषाला मदत करतो.",
      "इख हेल्फे डेम मान"
    ],
    [
      "Sie gibt dem Kind einen Apfel.",
      "ती मुलाला एक सफरचंद देते.",
      "झी गिब्ट डेम किंट आयनन आप्फेल"
    ],
    [
      "Er kauft seiner Mutter Blumen.",
      "तो त्याच्या आईसाठी फुले खरेदी करतो.",
      "एअर काउफ्ट झायनर मुटर ब्लूमन"
    ],
    [
      "Wir schreiben dem Lehrer eine E-Mail.",
      "आम्ही शिक्षकांना ई-मेल लिहितो.",
      "वीअर श्रायबेन डेम लेअरर आयने ई-मेल"
    ],
    [
      "Ich frage den Lehrer.",
      "मी शिक्षकांना प्रश्न विचारतो.",
      "इख फ्रागे डेन लेअरर"
    ],
    [
      "Kannst du mir das Buch geben?",
      "तू मला ते पुस्तक देऊ शकतोस का?",
      "कान्स्ट डू मीर दास बूख गेबेन"
    ],
    [
      "Sie zeigt ihrem Bruder das Foto.",
      "ती तिच्या भावाला फोटो दाखवते.",
      "झी त्सायग्ट ईरम ब्रूडर दास फोटो"
    ]
  ],
  "quiz": [
    {
      "q": "Ich sehe ___ Hund.",
      "options": [
        "dem",
        "den",
        "der"
      ],
      "a": 1,
      "why": "Sehen सोबत Akkusativ येतो."
    },
    {
      "q": "Ich helfe ___ Kind.",
      "options": [
        "dem",
        "das",
        "den"
      ],
      "a": 0,
      "why": "Helfen सोबत Dativ येतो."
    },
    {
      "q": "Wen? कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Genitiv"
      ],
      "a": 1,
      "why": "Wen? हा Akkusativ प्रश्न आहे."
    },
    {
      "q": "Wem? कोणती case?",
      "options": [
        "Dativ",
        "Nominativ",
        "Akkusativ"
      ],
      "a": 0,
      "why": "Wem? हा Dativ प्रश्न आहे."
    },
    {
      "q": "Ich gebe ___ Frau den Schlüssel.",
      "options": [
        "der",
        "die",
        "den"
      ],
      "a": 0,
      "why": "Frau हा Dativ indirect object आहे."
    },
    {
      "q": "Den Schlüssel म्हणजे?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Nominativ"
      ],
      "a": 1,
      "why": "तो direct object आहे."
    },
    {
      "q": "Kaufen सोबत साधारण कोणती case?",
      "options": [
        "Akkusativ",
        "Dativ",
        "Genitiv"
      ],
      "a": 0,
      "why": "Kaufen हा Akkusativ verb आहे."
    },
    {
      "q": "Danken सोबत कोणती case?",
      "options": [
        "Akkusativ",
        "Dativ",
        "Genitiv"
      ],
      "a": 1,
      "why": "Danken सोबत Dativ येतो."
    },
    {
      "q": "Sie gibt ___ Mann ein Buch.",
      "options": [
        "dem",
        "den",
        "der"
      ],
      "a": 0,
      "why": "Mann हा Dativ receiver आहे."
    },
    {
      "q": "Ein Buch या वाक्यात काय आहे?",
      "options": [
        "Direct object",
        "Subject",
        "Time"
      ],
      "a": 0,
      "why": "पुस्तक ही दिली जाणारी वस्तू आहे."
    }
  ]
},
{
  "id": "a2-two-way-prepositions",
  "title": "A2.3 – Wechselpräpositionen",
  "intro": "काही German prepositions जागा आणि हालचाल या दोन्हींसाठी वापरतात. त्यांना two-way prepositions म्हणतात.",
  "rules": [
    "मुख्य शब्द: an, auf, hinter, in, neben, über, unter, vor, zwischen.",
    "Wo? म्हणजे कुठे स्थिर आहे? उत्तर Dativ मध्ये.",
    "Wohin? म्हणजे कुठे जात आहे? उत्तर Akkusativ मध्ये.",
    "Ich bin in der Schule = Dativ.",
    "Ich gehe in die Schule = Akkusativ.",
    "फक्त हालचाल आहे म्हणून Akkusativ होत नाही; दिशा/गंतव्य महत्त्वाचे आहे."
  ],
  "examples": [
    [
      "Das Buch liegt auf dem Tisch.",
      "पुस्तक टेबलावर ठेवलेले आहे.",
      "दास बूख लीग्ट आउफ डेम टिश"
    ],
    [
      "Ich lege das Buch auf den Tisch.",
      "मी पुस्तक टेबलावर ठेवतो.",
      "इख लेगे दास बूख आउफ डेन टिश"
    ],
    [
      "Die Katze ist unter dem Stuhl.",
      "मांजर खुर्चीखाली आहे.",
      "डी कात्से इस्त उन्टर डेम श्टूल"
    ],
    [
      "Die Katze läuft unter den Tisch.",
      "मांजर टेबलाखाली जाते.",
      "डी कात्से लॉइफ्ट उन्टर डेन टिश"
    ],
    [
      "Wir sind in der Küche.",
      "आम्ही स्वयंपाकघरात आहोत.",
      "वीअर झिंट इन देर क्यूशे"
    ],
    [
      "Wir gehen in die Küche.",
      "आम्ही स्वयंपाकघरात जातो.",
      "वीअर गेहेन इन डी क्यूशे"
    ],
    [
      "Das Bild hängt an der Wand.",
      "चित्र भिंतीवर लटकले आहे.",
      "दास बिल्ट हेंग्ट आन देर वांट"
    ],
    [
      "Ich hänge das Bild an die Wand.",
      "मी चित्र भिंतीवर लावतो.",
      "इख हेंग्गे दास बिल्ट आन डी वांट"
    ]
  ],
  "quiz": [
    {
      "q": "Wo? साठी कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Genitiv"
      ],
      "a": 0,
      "why": "स्थिर स्थानासाठी Dativ."
    },
    {
      "q": "Wohin? साठी कोणती case?",
      "options": [
        "Nominativ",
        "Akkusativ",
        "Dativ"
      ],
      "a": 1,
      "why": "दिशा/गंतव्य दाखवताना Akkusativ."
    },
    {
      "q": "Ich bin ___ Zimmer.",
      "options": [
        "im",
        "ins",
        "in den"
      ],
      "a": 0,
      "why": "Im = in dem, Dativ."
    },
    {
      "q": "Ich gehe ___ Zimmer.",
      "options": [
        "im",
        "ins",
        "in dem"
      ],
      "a": 1,
      "why": "Ins = in das, Akkusativ."
    },
    {
      "q": "Auf हा कोणत्या प्रकारचा preposition?",
      "options": [
        "Two-way",
        "फक्त Dativ",
        "फक्त Genitiv"
      ],
      "a": 0,
      "why": "Auf हा Wechselpräposition आहे."
    },
    {
      "q": "Das Bild hängt an ___ Wand.",
      "options": [
        "die",
        "der",
        "den"
      ],
      "a": 1,
      "why": "स्थिर जागा असल्याने Dativ."
    },
    {
      "q": "Ich stelle die Lampe auf ___ Tisch.",
      "options": [
        "dem",
        "den",
        "der"
      ],
      "a": 1,
      "why": "कुठे ठेवतो? दिशा असल्याने Akkusativ."
    },
    {
      "q": "Unter म्हणजे काय?",
      "options": [
        "खाली",
        "वर",
        "मागे"
      ],
      "a": 0,
      "why": "Unter म्हणजे खाली."
    },
    {
      "q": "Zwischen म्हणजे काय?",
      "options": [
        "मध्ये / दोघांच्या मध्ये",
        "समोर",
        "बाहेर"
      ],
      "a": 0,
      "why": "Zwischen म्हणजे between."
    },
    {
      "q": "स्थिर स्थान दाखवणारे वाक्य कोणते?",
      "options": [
        "Ich bin im Park.",
        "Ich gehe in den Park.",
        "Ich fahre in die Stadt."
      ],
      "a": 0,
      "why": "Ich bin im Park मध्ये स्थिर स्थान आहे."
    }
  ]
},
{
  "id": "a2-adjective-endings",
  "title": "A2.4 – Adjektivdeklination",
  "intro": "German मध्ये adjective noun च्या आधी आल्यास article आणि gender नुसार त्याचे ending बदलते.",
  "rules": [
    "Definite article नंतर adjective ending अनेकदा -e किंवा -en असते.",
    "der gute Mann, die nette Frau, das kleine Kind.",
    "Plural definite article नंतर adjective ला सामान्यतः -en लागते.",
    "Indefinite article नंतर: ein guter Mann, eine nette Frau.",
    "Adjective ending ठरवताना gender, number आणि case पाहा.",
    "Adjective predicate स्वरूपात असेल तर ending लागत नाही: Das Haus ist schön."
  ],
  "examples": [
    [
      "Der alte Mann ist freundlich.",
      "तो वृद्ध पुरुष मैत्रीपूर्ण आहे.",
      "डेर आल्टे मान इस्त फ्रॉइंटलिश"
    ],
    [
      "Die schöne Stadt ist groß.",
      "सुंदर शहर मोठे आहे.",
      "डी श्योनə श्टाट इस्त ग्रोस"
    ],
    [
      "Das kleine Kind spielt.",
      "लहान मूल खेळते.",
      "दास क्लायने किंट श्पील्ट"
    ],
    [
      "Ich sehe den alten Mann.",
      "मी त्या वृद्ध पुरुषाला पाहतो.",
      "इख झेए डेन आल्टन मान"
    ],
    [
      "Sie trägt eine rote Jacke.",
      "ती लाल जॅकेट घालते.",
      "झी ट्रेग्ट आयने रोते याके"
    ],
    [
      "Wir kaufen frisches Brot.",
      "आम्ही ताजी ब्रेड खरेदी करतो.",
      "वीअर काउफेन फ्रिशेस ब्रोट"
    ],
    [
      "Die netten Kinder lernen Deutsch.",
      "प्रेमळ मुले जर्मन शिकतात.",
      "डी नेटेन किंडर लेअरनेन डॉइच"
    ],
    [
      "Das ist ein guter Film.",
      "हा एक चांगला चित्रपट आहे.",
      "दास इस्त आइन गूटर फिल्म"
    ]
  ],
  "quiz": [
    {
      "q": "Der ___ Mann.",
      "options": [
        "gute",
        "guter",
        "guten"
      ],
      "a": 0,
      "why": "Nominativ masculine definite article नंतर -e."
    },
    {
      "q": "Die ___ Frau.",
      "options": [
        "netter",
        "nette",
        "netten"
      ],
      "a": 1,
      "why": "Feminine Nominativ मध्ये -e."
    },
    {
      "q": "Das ___ Kind.",
      "options": [
        "kleiner",
        "kleine",
        "kleines"
      ],
      "a": 1,
      "why": "Neuter definite article नंतर -e."
    },
    {
      "q": "Ich sehe den ___ Mann.",
      "options": [
        "alte",
        "alten",
        "alter"
      ],
      "a": 1,
      "why": "Akkusativ masculine मध्ये -en."
    },
    {
      "q": "Ein ___ Mann.",
      "options": [
        "guter",
        "gute",
        "guten"
      ],
      "a": 0,
      "why": "Ein guter Mann."
    },
    {
      "q": "Eine ___ Jacke.",
      "options": [
        "rote",
        "roter",
        "rotes"
      ],
      "a": 0,
      "why": "Feminine Nominativ मध्ये -e."
    },
    {
      "q": "Die ___ Kinder.",
      "options": [
        "netten",
        "nette",
        "netter"
      ],
      "a": 0,
      "why": "Plural definite article नंतर -en."
    },
    {
      "q": "Das Haus ist ___.",
      "options": [
        "schön",
        "schöne",
        "schöner"
      ],
      "a": 0,
      "why": "Predicate adjective ला ending लागत नाही."
    },
    {
      "q": "Ich kaufe einen ___ Mantel.",
      "options": [
        "schwarze",
        "schwarzen",
        "schwarzer"
      ],
      "a": 1,
      "why": "Akkusativ masculine indefinite article नंतर -en."
    },
    {
      "q": "Adjective ending ठरवताना काय पाहावे?",
      "options": [
        "Gender, number, case",
        "फक्त verb",
        "फक्त वेळ"
      ],
      "a": 0,
      "why": "तीनही गोष्टी महत्त्वाच्या आहेत."
    }
  ]
},
{
  "id": "a2-perfekt-advanced",
  "title": "A2.5 – Perfekt Advanced",
  "intro": "Perfekt हा बोलण्यात भूतकाळ सांगण्यासाठी खूप वापरला जाणारा tense आहे.",
  "rules": [
    "Perfekt = haben किंवा sein + Partizip II.",
    "बहुतेक verbs सोबत haben वापरतात.",
    "स्थान बदल किंवा अवस्था बदल दाखवणाऱ्या काही verbs सोबत sein वापरतात.",
    "Regular verb: machen → gemacht.",
    "काही irregular verbs: sehen → gesehen, schreiben → geschrieben.",
    "Partizip II वाक्याच्या शेवटी येतो.",
    "Separable verb: einkaufen → eingekauft.",
    "Unseparable prefix verbs मध्ये ge- येत नाही: besuchen → besucht."
  ],
  "examples": [
    [
      "Ich habe Deutsch gelernt.",
      "मी जर्मन शिकलो.",
      "इख हाबे डॉइच गेलेअर्न्ट"
    ],
    [
      "Sie hat einen Film gesehen.",
      "तिने चित्रपट पाहिला.",
      "झी हाट आयनन फिल्म गेझेएन"
    ],
    [
      "Wir sind nach Berlin gefahren.",
      "आम्ही बर्लिनला गेलो.",
      "वीअर झिंट नाख बेर्लीन गेफारन"
    ],
    [
      "Er ist spät aufgestanden.",
      "तो उशिरा उठला.",
      "एअर इस्त श्पेट आउफगेष्टांडन"
    ],
    [
      "Ich habe meine Mutter angerufen.",
      "मी माझ्या आईला फोन केला.",
      "इख हाबे मायने मुटर आंगेरूफन"
    ],
    [
      "Sie hat das Buch gelesen.",
      "तिने पुस्तक वाचले.",
      "झी हाट दास बूख गेलेझन"
    ],
    [
      "Wir haben zusammen gekocht.",
      "आम्ही एकत्र स्वयंपाक केला.",
      "वीअर हाबेन त्सुझामेन गेकोख्ट"
    ],
    [
      "Er hat seine Hausaufgaben gemacht.",
      "त्याने गृहपाठ केला.",
      "एअर हाट झायने हाउसआउफगाबेन गेमाख्ट"
    ]
  ],
  "quiz": [
    {
      "q": "Perfekt ची रचना काय?",
      "options": [
        "haben/sein + Partizip II",
        "केवळ infinitive",
        "werden + infinitive"
      ],
      "a": 0,
      "why": "Perfekt मध्ये auxiliary आणि Partizip II असतो."
    },
    {
      "q": "Ich ___ gelernt.",
      "options": [
        "bin",
        "habe",
        "werde"
      ],
      "a": 1,
      "why": "Lernen सोबत haben."
    },
    {
      "q": "Wir ___ gefahren.",
      "options": [
        "haben",
        "sind",
        "werden"
      ],
      "a": 1,
      "why": "Fahren मध्ये प्रवास/स्थानबदल; येथे sein."
    },
    {
      "q": "Machen चे Partizip II?",
      "options": [
        "gemacht",
        "gemachen",
        "gemachtet"
      ],
      "a": 0,
      "why": "Machen → gemacht."
    },
    {
      "q": "Sehen चे Partizip II?",
      "options": [
        "geseht",
        "gesehen",
        "gesieht"
      ],
      "a": 1,
      "why": "Sehen → gesehen."
    },
    {
      "q": "Partizip II साधारण कुठे येतो?",
      "options": [
        "वाक्याच्या शेवटी",
        "नेहमी सुरुवातीला",
        "subject च्या आधी"
      ],
      "a": 0,
      "why": "मुख्य वाक्यात Partizip II शेवटी येतो."
    },
    {
      "q": "Anrufen चे Partizip II?",
      "options": [
        "angeruft",
        "angerufen",
        "geanrufen"
      ],
      "a": 1,
      "why": "Anrufen → angerufen."
    },
    {
      "q": "Besuchen चे Partizip II?",
      "options": [
        "gebesucht",
        "besucht",
        "besuchen"
      ],
      "a": 1,
      "why": "Unseparable prefix मुळे ge- येत नाही."
    },
    {
      "q": "Aufstehen चे Partizip II?",
      "options": [
        "aufgestanden",
        "geaufstehen",
        "aufgestanden sein"
      ],
      "a": 0,
      "why": "Aufstehen → aufgestanden."
    },
    {
      "q": "Perfekt प्रामुख्याने कुठे वापरतात?",
      "options": [
        "बोलण्यात भूतकाळ",
        "फक्त भविष्य",
        "फक्त आज्ञा"
      ],
      "a": 0,
      "why": "Perfekt हा बोलण्यात भूतकाळासाठी सामान्य आहे."
    }
  ]
},
{
  "id": "a2-modal-past",
  "title": "A2.6 – Modal Verbs im Präteritum",
  "intro": "Modal verbs चा भूतकाळ सांगण्यासाठी Präteritum रूप वापरतात. बोलण्यात आणि लिखाणात ही रूपे महत्त्वाची आहेत.",
  "rules": [
    "können → konnte = शकत होतो",
    "müssen → musste = करणे आवश्यक होते",
    "wollen → wollte = इच्छा होती",
    "dürfen → durfte = परवानगी होती",
    "sollen → sollte = करायला हवे होते",
    "mögen → mochte = आवडत होते",
    "Modal verb conjugate होतो आणि मुख्य infinitive शेवटी येतो.",
    "ich konnte, du konntest, er konnte, wir konnten, ihr konntet, sie konnten."
  ],
  "examples": [
    [
      "Ich konnte gestern nicht kommen.",
      "मी काल येऊ शकलो नाही.",
      "इख कॉन्टे गेस्टर्न निश्ट कोमेन"
    ],
    [
      "Wir mussten früh aufstehen.",
      "आम्हाला लवकर उठावे लागले.",
      "वीअर मुस्तेन फ्र्यू आउफश्टेएन"
    ],
    [
      "Sie wollte Ärztin werden.",
      "तिला डॉक्टर व्हायचे होते.",
      "झी व्होल्टे एअर्ट्स्टिन वेअर्डन"
    ],
    [
      "Durftest du länger bleiben?",
      "तुला जास्त वेळ थांबण्याची परवानगी होती का?",
      "डूर्फ्टेस्ट डू लेंगर ब्लायबेन"
    ],
    [
      "Er sollte mehr Wasser trinken.",
      "त्याने जास्त पाणी प्यायला हवे होते.",
      "एअर झोल्टे मेअर वासर ट्रिंकेन"
    ],
    [
      "Ich mochte als Kind Schokolade.",
      "लहानपणी मला चॉकलेट आवडायचे.",
      "इख मॉक्टे आल्स किंट शोकलाडे"
    ],
    [
      "Konntet ihr die Aufgabe lösen?",
      "तुम्ही प्रश्न सोडवू शकलात का?",
      "कॉंटेट ईअर डी आउफगाबे लोझन"
    ],
    [
      "Meine Schwester musste arbeiten.",
      "माझ्या बहिणीला काम करावे लागले.",
      "मायने श्वेस्टर मुस्ते आर्बायटन"
    ]
  ],
  "quiz": [
    {
      "q": "Können चे Präteritum?",
      "options": [
        "konnte",
        "gekonnt",
        "könnte"
      ],
      "a": 0,
      "why": "Können → konnte."
    },
    {
      "q": "Müssen चे Präteritum?",
      "options": [
        "musste",
        "gemusst",
        "müsste"
      ],
      "a": 0,
      "why": "Müssen → musste."
    },
    {
      "q": "Ich ___ gestern lernen.",
      "options": [
        "musste",
        "müssen",
        "gemusst"
      ],
      "a": 0,
      "why": "Ich सोबत musste."
    },
    {
      "q": "Wollen चे रूप?",
      "options": [
        "wollte",
        "gewollt",
        "willte"
      ],
      "a": 0,
      "why": "Wollen → wollte."
    },
    {
      "q": "Durfte म्हणजे काय?",
      "options": [
        "परवानगी होती",
        "शक्य होते",
        "आवडले"
      ],
      "a": 0,
      "why": "Durfte म्हणजे was allowed."
    },
    {
      "q": "Modal verb सोबत मुख्य verb कुठे?",
      "options": [
        "शेवटी infinitive",
        "सुरुवातीला",
        "काढून टाकतात"
      ],
      "a": 0,
      "why": "मुख्य infinitive शेवटी येतो."
    },
    {
      "q": "Wir ___ früh gehen.",
      "options": [
        "konnten",
        "konnte",
        "könnt"
      ],
      "a": 0,
      "why": "Wir सोबत konnten."
    },
    {
      "q": "Sollte म्हणजे काय?",
      "options": [
        "करायला हवे होते",
        "केले आहे",
        "करणार आहे"
      ],
      "a": 0,
      "why": "Sollte हे sollen चे past रूप."
    },
    {
      "q": "Ich mochte Tee म्हणजे?",
      "options": [
        "मला चहा आवडायचा",
        "मला चहा हवा आहे",
        "मी चहा बनवला"
      ],
      "a": 0,
      "why": "Mochte = आवडत होते."
    },
    {
      "q": "Du ___ nicht rauchen.",
      "options": [
        "durftest",
        "durfte",
        "dürfen"
      ],
      "a": 0,
      "why": "Du सोबत durftest."
    }
  ]
},
{
  "id": "a2-reflexive-advanced",
  "title": "A2.7 – Reflexive Verben Advanced",
  "intro": "Reflexive verbs मध्ये कृती पुन्हा subject कडेच परत येते. दैनंदिन दिनक्रम, भावना आणि वैयक्तिक कृती सांगताना त्यांचा वापर होतो.",
  "rules": [
    "Reflexive pronouns: mich, dich, sich, uns, euch, sich.",
    "Ich wasche mich = मी स्वतःला धुतो.",
    "Du wäschst dich = तू स्वतःला धुतोस.",
    "Sie interessiert sich für Musik = तिला संगीतामध्ये रस आहे.",
    "काही verbs सोबत Akkusativ reflexive pronoun वापरतात.",
    "शरीराचा भाग object असेल तर Dativ pronoun वापरता येतो: Ich wasche mir die Hände.",
    "Reflexive pronoun साधारण conjugated verb नंतर येतो."
  ],
  "examples": [
    [
      "Ich interessiere mich für Deutsch.",
      "मला जर्मनमध्ये रस आहे.",
      "इख इंटरेसिरे मिष फ्युअर डॉइच"
    ],
    [
      "Du erinnerst dich an den Urlaub.",
      "तुला सुट्टीची आठवण येते.",
      "डू एरिनरस्ट डिष आन डेन ऊरलाउब"
    ],
    [
      "Er freut sich auf das Wochenende.",
      "तो weekend ची आतुरतेने वाट पाहतो.",
      "एअर फ्रॉइट ज़िष आउफ दास वोखनएंडे"
    ],
    [
      "Wir treffen uns um acht Uhr.",
      "आम्ही आठ वाजता भेटतो.",
      "वीअर ट्रेफेन उन्स उम आख्ट ऊअर"
    ],
    [
      "Sie fühlt sich heute müde.",
      "तिला आज थकल्यासारखे वाटते.",
      "झी फ्यूल्ट ज़िष हॉयटे म्यूडे"
    ],
    [
      "Ich wasche mir die Hände.",
      "मी माझे हात धुतो.",
      "इख वाशे मीर डी हेंडे"
    ],
    [
      "Ihr müsst euch beeilen.",
      "तुम्हाला घाई करावी लागेल.",
      "ईअर म्यूस्ट ओयख बेआयलेन"
    ],
    [
      "Er kann sich gut konzentrieren.",
      "तो चांगले लक्ष केंद्रित करू शकतो.",
      "एअर कान ज़िष गूट कॉन्सेंट्रिरेन"
    ]
  ],
  "quiz": [
    {
      "q": "Ich wasche ___.",
      "options": [
        "mich",
        "dich",
        "sich"
      ],
      "a": 0,
      "why": "Ich सोबत mich."
    },
    {
      "q": "Du erinnerst ___ .",
      "options": [
        "mich",
        "dich",
        "uns"
      ],
      "a": 1,
      "why": "Du सोबत dich."
    },
    {
      "q": "Wir treffen ___.",
      "options": [
        "euch",
        "uns",
        "sich"
      ],
      "a": 1,
      "why": "Wir सोबत uns."
    },
    {
      "q": "Er freut ___ .",
      "options": [
        "sich",
        "mich",
        "dich"
      ],
      "a": 0,
      "why": "Er सोबत sich."
    },
    {
      "q": "Ich wasche ___ die Hände.",
      "options": [
        "mir",
        "mich",
        "mein"
      ],
      "a": 0,
      "why": "शरीराचा भाग object असल्याने Dativ mir."
    },
    {
      "q": "Reflexive verb मध्ये काय असते?",
      "options": [
        "Reflexive pronoun",
        "फक्त adjective",
        "फक्त article"
      ],
      "a": 0,
      "why": "Reflexive pronoun वापरतात."
    },
    {
      "q": "Euch कोणासोबत वापरतात?",
      "options": [
        "ihr",
        "ich",
        "er"
      ],
      "a": 0,
      "why": "Ihr सोबत euch."
    },
    {
      "q": "Sie interessiert sich ___ Musik.",
      "options": [
        "für",
        "mit",
        "bei"
      ],
      "a": 0,
      "why": "Sich interessieren für."
    },
    {
      "q": "Mich कोणासोबत वापरतात?",
      "options": [
        "ich",
        "du",
        "wir"
      ],
      "a": 0,
      "why": "Ich सोबत mich."
    },
    {
      "q": "Beeilen म्हणजे काय?",
      "options": [
        "घाई करणे",
        "वाचणे",
        "झोपणे"
      ],
      "a": 0,
      "why": "Sich beeilen म्हणजे घाई करणे."
    }
  ]
},
{
  "id": "a2-relative-clauses",
  "title": "A2.8 – Relativsätze",
  "intro": "Relative clauses एखाद्या व्यक्ती किंवा वस्तूबद्दल अधिक माहिती देतात. Relative pronoun चा वापर करून दोन वाक्ये जोडता येतात.",
  "rules": [
    "Der Mann, der dort steht, ist mein Vater.",
    "Relative pronoun चे gender आणि number आधीच्या noun वर अवलंबून असतात.",
    "Relative clause मध्ये conjugated verb शेवटी जातो.",
    "Nominativ: der, die, das, die.",
    "Akkusativ: den, die, das, die.",
    "Dativ: dem, der, dem, denen.",
    "Comma वापरून relative clause वेगळा दाखवतात."
  ],
  "examples": [
    [
      "Das ist der Mann, der hier arbeitet.",
      "हा तो पुरुष आहे जो इथे काम करतो.",
      "दास इस्त डेर मान डेर हीअर आर्बायटेट"
    ],
    [
      "Die Frau, die Deutsch spricht, ist nett.",
      "जर्मन बोलणारी स्त्री प्रेमळ आहे.",
      "डी फ्राऊ डी डॉइच श्प्रिश्ट इस्त नेट"
    ],
    [
      "Das Kind, das dort spielt, ist mein Bruder.",
      "तिथे खेळणारे मूल माझा भाऊ आहे.",
      "दास किंट दास डॉर्ट श्पील्ट इस्त माइन ब्रूडर"
    ],
    [
      "Ich kenne den Mann, den du suchst.",
      "तू शोधत असलेल्या पुरुषाला मी ओळखतो.",
      "इख केने डेन मान डेन डू झूख्स्ट"
    ],
    [
      "Das ist die Lehrerin, der ich danke.",
      "ही ती शिक्षिका आहे जिचे मी आभार मानतो.",
      "दास इस्त डी लेअररीन देर इख डांके"
    ],
    [
      "Das Buch, das ich lese, ist interessant.",
      "मी वाचत असलेले पुस्तक मनोरंजक आहे.",
      "दास बूख दास इख लेझे इस्त इंटरेसांट"
    ],
    [
      "Die Leute, die hier wohnen, sind freundlich.",
      "इथे राहणारे लोक मैत्रीपूर्ण आहेत.",
      "डी लॉयटे डी हीअर वोनेन झिंट फ्रॉइंटलिश"
    ],
    [
      "Der Freund, mit dem ich lerne, ist fleißig.",
      "ज्या मित्रासोबत मी शिकतो तो मेहनती आहे.",
      "डेर फ्रॉइंट मिट डेम इख लेअर्ने इस्त फ्लायसिश"
    ]
  ],
  "quiz": [
    {
      "q": "Relative clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "पहिल्या स्थानी",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Relative clause मध्ये verb शेवटी येतो."
    },
    {
      "q": "Der Mann, ___ hier wohnt.",
      "options": [
        "der",
        "den",
        "dem"
      ],
      "a": 0,
      "why": "Der Mann हा Nominativ masculine आहे."
    },
    {
      "q": "Die Frau, ___ ich sehe.",
      "options": [
        "die",
        "der",
        "den"
      ],
      "a": 0,
      "why": "Akkusativ feminine मध्ये die."
    },
    {
      "q": "Das Kind, ___ dort spielt.",
      "options": [
        "das",
        "dem",
        "den"
      ],
      "a": 0,
      "why": "Neuter Nominativ मध्ये das."
    },
    {
      "q": "Relative clause आधी कोणते चिन्ह?",
      "options": [
        ",",
        "?",
        "!"
      ],
      "a": 0,
      "why": "Comma वापरतात."
    },
    {
      "q": "Akkusativ masculine relative pronoun?",
      "options": [
        "den",
        "dem",
        "der"
      ],
      "a": 0,
      "why": "Akkusativ masculine = den."
    },
    {
      "q": "Dativ masculine relative pronoun?",
      "options": [
        "dem",
        "den",
        "das"
      ],
      "a": 0,
      "why": "Dativ masculine = dem."
    },
    {
      "q": "Relative pronoun कशावर अवलंबून असतो?",
      "options": [
        "Gender, number आणि case",
        "फक्त वेळ",
        "फक्त व्यक्तीचे नाव"
      ],
      "a": 0,
      "why": "Noun आणि clause मधील grammatical role महत्त्वाचा."
    },
    {
      "q": "Das Buch, ___ ich lese.",
      "options": [
        "das",
        "dem",
        "der"
      ],
      "a": 0,
      "why": "Buch हे Akkusativ neuter आहे."
    },
    {
      "q": "Relative clause काय करतो?",
      "options": [
        "अधिक माहिती देतो",
        "भविष्य दाखवतो",
        "आज्ञा देतो"
      ],
      "a": 0,
      "why": "तो noun बद्दल माहिती वाढवतो."
    }
  ]
},
{
  "id": "a2-subordinate-clauses",
  "title": "A2.9 – Nebensätze",
  "intro": "Subordinate clause मुख्य वाक्यावर अवलंबून असतो. weil, dass, wenn सारख्या शब्दांनंतर verb शेवटी जातो.",
  "rules": [
    "Nebensatz मध्ये conjugated verb शेवटी येतो.",
    "weil = कारण / कारण की.",
    "dass = की.",
    "wenn = जेव्हा / जर.",
    "मुख्य वाक्य आधी किंवा subordinate clause आधी येऊ शकते.",
    "Subordinate clause आधी आल्यास मुख्य वाक्यात verb लगेच पुढे येतो.",
    "उदा. Weil ich krank bin, bleibe ich zu Hause."
  ],
  "examples": [
    [
      "Ich bleibe zu Hause, weil ich krank bin.",
      "मी घरी राहतो कारण मी आजारी आहे.",
      "इख ब्लायबे त्सू हाउझे वाइल इख क्रांक बिन"
    ],
    [
      "Ich weiß, dass du Deutsch lernst.",
      "मला माहीत आहे की तू जर्मन शिकतोस.",
      "इख वाइस दास डू डॉइच लेअर्न्स्ट"
    ],
    [
      "Wenn ich Zeit habe, lese ich.",
      "माझ्याकडे वेळ असेल तेव्हा मी वाचतो.",
      "वेन इख त्साइट हाबे लेझे इख"
    ],
    [
      "Sie sagt, dass sie müde ist.",
      "ती सांगते की ती थकली आहे.",
      "झी झाक्ट दास झी म्यूडे इस्त"
    ],
    [
      "Er lernt viel, weil er eine Prüfung hat.",
      "त्याची परीक्षा असल्यामुळे तो खूप अभ्यास करतो.",
      "एअर लेअर्न्ट फील वाइल एअर आयने प्र्यूफुंग हाट"
    ],
    [
      "Wenn es regnet, bleiben wir drinnen.",
      "पाऊस पडल्यास आम्ही आत राहतो.",
      "वेन एस रेग्नेट ब्लायबेन वीअर ड्रिनेन"
    ],
    [
      "Ich hoffe, dass du kommst.",
      "तू येशील अशी मला आशा आहे.",
      "इख होफे दास डू कोम्स्ट"
    ],
    [
      "Weil der Zug spät ist, warten wir.",
      "ट्रेन उशिरा असल्यामुळे आम्ही थांबतो.",
      "वाइल डेर त्सूक श्पेट इस्त वार्टेन वीअर"
    ]
  ],
  "quiz": [
    {
      "q": "Nebensatz मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Subordinate clause मध्ये verb शेवटी."
    },
    {
      "q": "Weil म्हणजे?",
      "options": [
        "कारण",
        "पण",
        "आणि"
      ],
      "a": 0,
      "why": "Weil = because."
    },
    {
      "q": "Dass म्हणजे?",
      "options": [
        "की",
        "कधी",
        "कुठे"
      ],
      "a": 0,
      "why": "Dass = that."
    },
    {
      "q": "Wenn म्हणजे?",
      "options": [
        "जेव्हा / जर",
        "म्हणून",
        "तरी"
      ],
      "a": 0,
      "why": "Wenn = when/if."
    },
    {
      "q": "Ich weiß, dass du ___ .",
      "options": [
        "kommst",
        "du kommst",
        "kommen"
      ],
      "a": 0,
      "why": "Conjugated verb clause च्या शेवटी."
    },
    {
      "q": "Weil ich krank ___ .",
      "options": [
        "bin",
        "ich bin",
        "sein"
      ],
      "a": 0,
      "why": "Bin शेवटी."
    },
    {
      "q": "Subordinate clause आधी आल्यास main clause मध्ये काय?",
      "options": [
        "Verb लगेच subject आधी",
        "Verb शेवटी",
        "Verb नाही"
      ],
      "a": 0,
      "why": "Weil ich krank bin, bleibe ich..."
    },
    {
      "q": "Ich bleibe hier, weil ich Zeit ___.",
      "options": [
        "habe",
        "ich habe",
        "haben"
      ],
      "a": 0,
      "why": "Habe clause च्या शेवटी."
    },
    {
      "q": "Dass clause कशासाठी?",
      "options": [
        "विचार/माहिती जोडण्यासाठी",
        "आज्ञा देण्यासाठी",
        "तुलना करण्यासाठी"
      ],
      "a": 0,
      "why": "Dass clause content सांगतो."
    },
    {
      "q": "Weil, dass, wenn हे काय आहेत?",
      "options": [
        "Subordinating conjunctions",
        "Articles",
        "Pronouns"
      ],
      "a": 0,
      "why": "हे subordinate clause सुरू करतात."
    }
  ]
},
{
  "id": "a2-weil-dass-wenn",
  "title": "A2.10 – Weil, Dass und Wenn",
  "intro": "हे तीन conjunctions जर्मन संभाषणात खूप महत्त्वाचे आहेत. त्यांचा अर्थ आणि verb position वेगळ्या उदाहरणांतून समजून घ्या.",
  "rules": [
    "WEIL कारण सांगतो: Ich lerne, weil ich eine Prüfung habe.",
    "DASS एखादा विचार किंवा माहिती जोडतो: Ich glaube, dass er kommt.",
    "WENN वेळ किंवा अट सांगतो: Wenn ich Zeit habe, komme ich.",
    "या तिन्ही शब्दांनंतरच्या clause मध्ये verb शेवटी जातो.",
    "Wenn clause सुरुवातीला आल्यास main clause मध्ये verb subject च्या आधी येतो.",
    "Weil आणि denn दोन्ही कारण दाखवतात; पण denn नंतर सामान्य word order राहतो.",
    "Dass आणि das वेगळे आहेत: dass conjunction, das article/pronoun."
  ],
  "examples": [
    [
      "Ich lerne Deutsch, weil ich in Deutschland studieren möchte.",
      "मी जर्मनीमध्ये शिकू इच्छितो म्हणून जर्मन शिकतो.",
      "इख लेअर्ने डॉइच वाइल इख इन डॉइचलांट श्टुडिरेन म्योक्टे"
    ],
    [
      "Ich denke, dass Deutsch interessant ist.",
      "मला वाटते की जर्मन मनोरंजक आहे.",
      "इख डेंके दास डॉइच इंटरेसांट इस्त"
    ],
    [
      "Wenn ich frei bin, besuche ich dich.",
      "मी मोकळा असेन तेव्हा तुला भेटेन.",
      "वेन इख फ्राय बिन बेझूखे इख डिष"
    ],
    [
      "Sie bleibt zu Hause, weil sie arbeitet.",
      "ती घरी राहते कारण ती काम करते.",
      "झी ब्लायप्ट त्सू हाउझे वाइल झी आर्बायटेट"
    ],
    [
      "Er sagt, dass er morgen kommt.",
      "तो सांगतो की तो उद्या येईल.",
      "एअर झाक्ट दास एअर मॉर्गन कॉम्ट"
    ],
    [
      "Wenn du übst, wirst du besser.",
      "तू सराव केलास तर अधिक चांगला होशील.",
      "वेन डू यूप्स्ट विर्स्ट डू बेसर"
    ],
    [
      "Ich bin froh, dass du hier bist.",
      "तू इथे आहेस याचा मला आनंद आहे.",
      "इख बिन फ्रॉ दास डू हीअर बिस्ट"
    ],
    [
      "Weil der Bus nicht kommt, nehme ich ein Taxi.",
      "बस येत नसल्यामुळे मी टॅक्सी घेतो.",
      "वाइल डेर बुस निश्ट कॉम्ट नेमे इख आइन टॅक्सी"
    ]
  ],
  "quiz": [
    {
      "q": "कारण दाखवणारा शब्द?",
      "options": [
        "weil",
        "dass",
        "wenn"
      ],
      "a": 0,
      "why": "Weil = because."
    },
    {
      "q": "माहिती/विचार जोडणारा शब्द?",
      "options": [
        "dass",
        "wenn",
        "weil"
      ],
      "a": 0,
      "why": "Dass = that."
    },
    {
      "q": "अट किंवा वेळ दाखवणारा शब्द?",
      "options": [
        "wenn",
        "dass",
        "weil"
      ],
      "a": 0,
      "why": "Wenn = if/when."
    },
    {
      "q": "Weil clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Subordinate clause verb शेवटी."
    },
    {
      "q": "Ich glaube, dass er ___ .",
      "options": [
        "kommt",
        "er kommt",
        "kommen"
      ],
      "a": 0,
      "why": "Kommt शेवटी."
    },
    {
      "q": "Wenn ich Zeit habe, ___ ich dich.",
      "options": [
        "besuche",
        "ich besuche",
        "besuchen"
      ],
      "a": 0,
      "why": "Main clause मध्ये verb आधी येतो."
    },
    {
      "q": "Dass आणि das यातील योग्य विधान?",
      "options": [
        "दोन्ही वेगळे आहेत",
        "दोन्ही नेहमी सारखे",
        "दोन्ही verbs आहेत"
      ],
      "a": 0,
      "why": "Dass conjunction; das article/pronoun."
    },
    {
      "q": "Denn नंतर word order कसा?",
      "options": [
        "सामान्य main clause",
        "verb शेवटी",
        "verb नाही"
      ],
      "a": 0,
      "why": "Denn subordinating conjunction नाही."
    },
    {
      "q": "Ich bleibe, weil ich müde ___.",
      "options": [
        "bin",
        "ich bin",
        "sein"
      ],
      "a": 0,
      "why": "Bin शेवटी."
    },
    {
      "q": "Wenn es kalt ist, ___ wir zu Hause.",
      "options": [
        "bleiben",
        "wir bleiben",
        "bleibt"
      ],
      "a": 0,
      "why": "Main clause मध्ये bleiben आधी."
    }
  ]
},
{
  "id": "a2-infinitiv-zu",
  "title": "A2.11 – Infinitiv mit zu",
  "intro": "German मध्ये एका verb नंतर दुसरी कृती सांगताना zu + infinitive वापरतात. इच्छा, प्रयत्न, योजना आणि निर्णय सांगताना हा प्रकार महत्त्वाचा आहे.",
  "rules": [
    "Infinitiv म्हणजे verb चे मूळ रूप: lernen, machen, gehen.",
    "सामान्य verbs सोबत zu infinitive च्या आधी येतो: Ich hoffe, Deutsch zu lernen.",
    "Separable verbs मध्ये zu prefix आणि verb यांच्या मध्ये येतो: einzukaufen → einzukaufen.",
    "Modal verbs नंतर zu वापरत नाहीत: Ich kann schwimmen.",
    "haben/sein + zu आणि um...zu यांचे वेगळे उपयोग आहेत.",
    "um...zu चा अर्थ 'करण्यासाठी' असा होतो.",
    "Ich habe vor, in Deutschland zu studieren = माझा जर्मनीमध्ये शिकण्याचा विचार आहे.",
    "काही verbs: versuchen, vergessen, hoffen, planen, beginnen."
  ],
  "examples": [
    [
      "Ich hoffe, Deutsch zu lernen.",
      "मला जर्मन शिकण्याची आशा आहे.",
      "इख होफे डॉइच त्सू लेअरनेन"
    ],
    [
      "Er versucht, pünktlich zu kommen.",
      "तो वेळेवर येण्याचा प्रयत्न करतो.",
      "एअर फेरझूख्ट प्यून्टलिश त्सू कोमेन"
    ],
    [
      "Ich habe vor, in Deutschland zu studieren.",
      "माझा जर्मनीमध्ये शिकण्याचा विचार आहे.",
      "इख हाबे फोर इन डॉइचलांट त्सू श्टुडिरेन"
    ],
    [
      "Sie vergisst, die Tür abzuschließen.",
      "ती दरवाजा लॉक करायला विसरते.",
      "झी फेरगीस्ट डी ट्युअर आपत्सुश्लीसेन"
    ],
    [
      "Wir planen, ein Haus zu kaufen.",
      "आम्ही घर खरेदी करण्याची योजना आखतो.",
      "वीअर प्लानेन आइन हाउस त्सू काउफेन"
    ],
    [
      "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
      "जर्मनीमध्ये काम करण्यासाठी मी जर्मन शिकतो.",
      "इख लेअर्ने डॉइच उम इन डॉइचलांट त्सू आर्बायटन"
    ],
    [
      "Er beginnt, ein Buch zu lesen.",
      "तो पुस्तक वाचायला सुरुवात करतो.",
      "एअर बेगिन्ट आइन बूख त्सू लेझन"
    ],
    [
      "Ich habe keine Zeit, fernzusehen.",
      "माझ्याकडे टीव्ही पाहण्यासाठी वेळ नाही.",
      "इख हाबे काइने त्साइट फेअरनत्सुजेएन"
    ]
  ],
  "quiz": [
    {
      "q": "Infinitiv mit zu मध्ये काय वापरतात?",
      "options": [
        "zu + infinitive",
        "nur Partizip II",
        "फक्त adjective"
      ],
      "a": 0,
      "why": "Zu infinitive च्या आधी येतो."
    },
    {
      "q": "Ich hoffe, Deutsch ___ lernen.",
      "options": [
        "zu",
        "bin",
        "habe"
      ],
      "a": 0,
      "why": "Hoffen नंतर zu lernen."
    },
    {
      "q": "Modal verbs नंतर zu वापरतात का?",
      "options": [
        "नाही",
        "नेहमी",
        "फक्त plural मध्ये"
      ],
      "a": 0,
      "why": "Ich kann schwimmen – zu नाही."
    },
    {
      "q": "um...zu चा अर्थ?",
      "options": [
        "करण्यासाठी",
        "कारण",
        "काल"
      ],
      "a": 0,
      "why": "Purpose सांगण्यासाठी um...zu."
    },
    {
      "q": "Einkaufen मध्ये zu कुठे?",
      "options": [
        "einzukaufen",
        "zu einkaufen",
        "einkaufenzu"
      ],
      "a": 0,
      "why": "Separable verb मध्ये prefix आणि verb मध्ये zu."
    },
    {
      "q": "Versuchen म्हणजे?",
      "options": [
        "प्रयत्न करणे",
        "विसरणे",
        "झोपणे"
      ],
      "a": 0,
      "why": "Versuchen = to try."
    },
    {
      "q": "Ich plane, Deutsch ___ lernen.",
      "options": [
        "zu",
        "bin",
        "habe"
      ],
      "a": 0,
      "why": "Planen नंतर zu lernen."
    },
    {
      "q": "Ich kann Deutsch sprechen या वाक्यात zu का नाही?",
      "options": [
        "Modal verb आहे",
        "भूतकाळ आहे",
        "प्रश्न आहे"
      ],
      "a": 0,
      "why": "Modal verb + infinitive, zu शिवाय."
    },
    {
      "q": "Vergessen म्हणजे?",
      "options": [
        "विसरणे",
        "शिकणे",
        "खरेदी करणे"
      ],
      "a": 0,
      "why": "Vergessen = to forget."
    },
    {
      "q": "Infinitiv चे उदाहरण कोणते?",
      "options": [
        "lernen",
        "gelernt",
        "lernte"
      ],
      "a": 0,
      "why": "Lernen हे infinitive आहे."
    }
  ]
},
{
  "id": "a2-konjunktiv-ii",
  "title": "A2.12 – Konjunktiv II Basics",
  "intro": "Konjunktiv II चा वापर नम्र विनंती, कल्पना, इच्छा आणि काल्पनिक परिस्थिती व्यक्त करण्यासाठी होतो.",
  "rules": [
    "würde + infinitive हा सामान्य pattern आहे.",
    "Ich würde reisen = मी प्रवास केला असता.",
    "könnte = करू शकलो असतो; müsste = करावे लागले असते.",
    "hätte = असते; wäre = असतो/असते.",
    "नम्र विनंती: Könnten Sie mir helfen?",
    "इच्छा: Ich hätte gern einen Kaffee.",
    "काल्पनिक परिस्थिती: Wenn ich reich wäre, würde ich reisen.",
    "würde वाक्यात conjugate होते; infinitive शेवटी येतो."
  ],
  "examples": [
    [
      "Ich würde gern nach Berlin reisen.",
      "मला बर्लिनला प्रवास करायला आवडेल.",
      "इख वुर्डे गेअरन नाख बेर्लीन रायझन"
    ],
    [
      "Könnten Sie mir bitte helfen?",
      "आपण कृपया मला मदत करू शकाल का?",
      "कॉन्टन झी मीर बिटे हेल्फेन"
    ],
    [
      "Ich hätte gern einen Kaffee.",
      "मला एक कॉफी हवी आहे.",
      "इख हेत्ते गेअरन आयनन काफे"
    ],
    [
      "Wenn ich Zeit hätte, würde ich Deutsch lernen.",
      "माझ्याकडे वेळ असता तर मी जर्मन शिकलो असतो.",
      "वेन इख त्साइट हेत्ते वुर्डे इख डॉइच लेअरनेन"
    ],
    [
      "Er wäre gern Arzt.",
      "त्याला डॉक्टर व्हायला आवडले असते.",
      "एअर वेअरे गेअरन आर्ट्स्ट"
    ],
    [
      "Wir könnten morgen kommen.",
      "आम्ही उद्या येऊ शकलो असतो.",
      "वीअर कॉन्टन मॉर्गन कोमेन"
    ],
    [
      "An deiner Stelle würde ich üben.",
      "तुझ्या जागी असतो तर मी सराव केला असता.",
      "आन डायनर श्टेले वुर्डे इख यूबेन"
    ],
    [
      "Dürfte ich hier sitzen?",
      "मी इथे बसू शकतो का?",
      "ड्यूर्फ्टे इख हीअर झित्सन"
    ]
  ],
  "quiz": [
    {
      "q": "Konjunktiv II कशासाठी वापरतात?",
      "options": [
        "नम्र विनंती व कल्पना",
        "फक्त वर्तमान",
        "फक्त आदेश"
      ],
      "a": 0,
      "why": "कल्पना, इच्छा आणि नम्र विनंतीसाठी."
    },
    {
      "q": "Würde नंतर काय येते?",
      "options": [
        "Infinitive",
        "Partizip II",
        "Article"
      ],
      "a": 0,
      "why": "Würde + infinitive."
    },
    {
      "q": "Könnte म्हणजे?",
      "options": [
        "शकले असते",
        "केले आहे",
        "करणार आहे"
      ],
      "a": 0,
      "why": "Könnte = could."
    },
    {
      "q": "Hätte म्हणजे?",
      "options": [
        "असते",
        "आहे",
        "होते"
      ],
      "a": 0,
      "why": "Hätte हे haben चे Konjunktiv II रूप."
    },
    {
      "q": "Wäre हे कोणत्या verb चे रूप?",
      "options": [
        "sein",
        "haben",
        "machen"
      ],
      "a": 0,
      "why": "Wäre हे sein चे रूप."
    },
    {
      "q": "नम्र विनंती कोणती?",
      "options": [
        "Könnten Sie helfen?",
        "Du hilfst.",
        "Ich half."
      ],
      "a": 0,
      "why": "Könnten Sie ही polite request आहे."
    },
    {
      "q": "Ich würde reisen मध्ये reisen कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "subject आधी"
      ],
      "a": 0,
      "why": "Infinitive शेवटी येतो."
    },
    {
      "q": "Ich hätte gern म्हणजे?",
      "options": [
        "मला हवे आहे",
        "मी गेलो",
        "मी झोपतो"
      ],
      "a": 0,
      "why": "विनम्र इच्छा व्यक्त होते."
    },
    {
      "q": "Wenn ich reich ___, würde ich reisen.",
      "options": [
        "wäre",
        "bin",
        "war"
      ],
      "a": 0,
      "why": "काल्पनिक परिस्थितीत wäre."
    },
    {
      "q": "Würde हा कोणत्या verb शी संबंधित आहे?",
      "options": [
        "werden",
        "sein",
        "haben"
      ],
      "a": 0,
      "why": "Würde हे werden चे Konjunktiv II रूप."
    }
  ]
},
{
  "id": "a2-passive",
  "title": "A2.13 – Passiv Voice Basics",
  "intro": "Passive Voice मध्ये कृती करणाऱ्यापेक्षा कृती किंवा तिचा परिणाम महत्त्वाचा असतो.",
  "rules": [
    "Present passive ची रचना: werden + Partizip II.",
    "Das Auto wird repariert = कार दुरुस्त केली जात आहे.",
    "Passive मध्ये मूळ object हे subject बनते.",
    "Partizip II वाक्याच्या शेवटी येतो.",
    "कृती करणारा व्यक्ती von + Dativ ने सांगता येतो.",
    "Die E-Mail wird vom Lehrer geschrieben.",
    "werden चे रूप: werde, wirst, wird, werden, werdet, werden.",
    "Passive आणि Active यातील फरक समजून घ्या."
  ],
  "examples": [
    [
      "Das Auto wird repariert.",
      "कार दुरुस्त केली जात आहे.",
      "दास आउटो विर्ट रेपरिएर्ट"
    ],
    [
      "Der Brief wird geschrieben.",
      "पत्र लिहिले जात आहे.",
      "डेर ब्रीफ विर्ट गेश्रीबेन"
    ],
    [
      "Das Essen wird gekocht.",
      "जेवण बनवले जात आहे.",
      "दास एसन विर्ट गेकोख्ट"
    ],
    [
      "Die Tür wird geöffnet.",
      "दरवाजा उघडला जात आहे.",
      "डी ट्युअर विर्ट गेओफनेट"
    ],
    [
      "Das Haus wird gebaut.",
      "घर बांधले जात आहे.",
      "दास हाउस विर्ट गेबाउट"
    ],
    [
      "Die E-Mail wird vom Lehrer geschrieben.",
      "ई-मेल शिक्षकांकडून लिहिला जात आहे.",
      "डी ई-मेल विर्ट फोम लेअरर गेश्रीबेन"
    ],
    [
      "Die Bücher werden verkauft.",
      "पुस्तके विकली जात आहेत.",
      "डी ब्युखर वेअर्डन फेरकाउफ्ट"
    ],
    [
      "Der Computer wird repariert.",
      "कॉम्प्युटर दुरुस्त केला जात आहे.",
      "डेर कॉम्प्युटर विर्ट रेपरिएर्ट"
    ]
  ],
  "quiz": [
    {
      "q": "Present passive ची रचना?",
      "options": [
        "werden + Partizip II",
        "haben + infinitive",
        "sein + adjective"
      ],
      "a": 0,
      "why": "werden + Partizip II."
    },
    {
      "q": "Das Auto ___ repariert.",
      "options": [
        "wird",
        "haben",
        "ist"
      ],
      "a": 0,
      "why": "Das Auto सोबत wird."
    },
    {
      "q": "Passive मध्ये काय महत्त्वाचे?",
      "options": [
        "कृती",
        "फक्त कर्ता",
        "फक्त वेळ"
      ],
      "a": 0,
      "why": "कृतीवर भर असतो."
    },
    {
      "q": "लिहिले जात आहे म्हणजे?",
      "options": [
        "wird geschrieben",
        "hat schreiben",
        "wird schreiben"
      ],
      "a": 0,
      "why": "Passive present = wird geschrieben."
    },
    {
      "q": "Plural subject सोबत werden चे रूप?",
      "options": [
        "werden",
        "wird",
        "werde"
      ],
      "a": 0,
      "why": "Plural subject सोबत werden."
    },
    {
      "q": "Von नंतर कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Nominativ"
      ],
      "a": 0,
      "why": "Von हा Dativ preposition आहे."
    },
    {
      "q": "Die Tür wird ___ .",
      "options": [
        "geöffnet",
        "öffnen",
        "öffnet"
      ],
      "a": 0,
      "why": "Partizip II = geöffnet."
    },
    {
      "q": "Passive मध्ये Partizip II कुठे?",
      "options": [
        "शेवटी",
        "नेहमी सुरुवातीला",
        "subject आधी"
      ],
      "a": 0,
      "why": "Partizip II शेवटी."
    },
    {
      "q": "Das Haus wird gebaut म्हणजे?",
      "options": [
        "घर बांधले जात आहे",
        "घर विकत घेतले",
        "घर पडले"
      ],
      "a": 0,
      "why": "Gebaut = बांधले जात आहे."
    },
    {
      "q": "werden चे तृतीय पुरुष एकवचन रूप?",
      "options": [
        "wird",
        "werde",
        "wirst"
      ],
      "a": 0,
      "why": "Er/sie/es wird."
    }
  ]
},
{
  "id": "a2-indirect-questions",
  "title": "A2.14 – Indirekte Fragen",
  "intro": "Indirect questions म्हणजे अप्रत्यक्ष प्रश्न. नम्रपणे माहिती विचारण्यासाठी आणि संभाषणात प्रश्न जोडण्यासाठी त्यांचा वापर होतो.",
  "rules": [
    "Direct: Wo ist der Bahnhof?",
    "Indirect: Können Sie mir sagen, wo der Bahnhof ist?",
    "W-question असताना तोच प्रश्नशब्द वापरतात.",
    "Yes/No question साठी ob वापरतात.",
    "Indirect question मध्ये conjugated verb शेवटी जातो.",
    "प्रश्न मुख्य वाक्याचा भाग असल्यास शेवटी प्रश्नचिन्ह येते.",
    "Ich weiß nicht, wann er kommt = तो कधी येतो हे मला माहीत नाही.",
    "कृपया, सांगू शकाल का? Können Sie mir sagen...?"
  ],
  "examples": [
    [
      "Können Sie mir sagen, wo der Bahnhof ist?",
      "रेल्वे स्टेशन कुठे आहे हे सांगू शकाल का?",
      "कॉनन झी मीर झागन वो डेर बानहोफ इस्त"
    ],
    [
      "Ich weiß nicht, wann der Zug kommt.",
      "ट्रेन कधी येते हे मला माहीत नाही.",
      "इख वाइस निश्ट वान डेर त्सूक कॉम्ट"
    ],
    [
      "Kannst du mir sagen, ob er heute arbeitet?",
      "तो आज काम करतो का हे सांगशील का?",
      "कान्स्ट डू मीर झागन ओब एअर हॉयटे आर्बायटेट"
    ],
    [
      "Weißt du, wo Maria wohnt?",
      "मारिया कुठे राहते हे तुला माहीत आहे का?",
      "वाइस्ट डू वो मारिया वोन्ट"
    ],
    [
      "Ich möchte wissen, warum du Deutsch lernst.",
      "तू जर्मन का शिकतोस हे मला जाणून घ्यायचे आहे.",
      "इख म्योक्टे विसन वारुम डू डॉइच लेअर्न्स्ट"
    ],
    [
      "Können Sie mir sagen, wie spät es ist?",
      "किती वाजले आहेत हे सांगू शकाल का?",
      "कॉनन झी मीर झागन वी श्पेट एस इस्त"
    ],
    [
      "Er fragt, ob wir morgen kommen.",
      "आम्ही उद्या येणार का असे तो विचारतो.",
      "एअर फ्राक्ट ओब वीअर मॉर्गन कोमेन"
    ],
    [
      "Ich weiß nicht, wo mein Schlüssel liegt.",
      "माझी चावी कुठे आहे हे मला माहीत नाही.",
      "इख वाइस निश्ट वो माइन श्ल्यूसल लीग्ट"
    ]
  ],
  "quiz": [
    {
      "q": "Yes/No indirect question साठी कोणता शब्द?",
      "options": [
        "ob",
        "weil",
        "denn"
      ],
      "a": 0,
      "why": "Ob = whether/if."
    },
    {
      "q": "Indirect question मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "दुसऱ्या स्थानी",
        "सुरुवातीला"
      ],
      "a": 0,
      "why": "Indirect clause मध्ये verb शेवटी."
    },
    {
      "q": "Wo ist er? याचे indirect रूप?",
      "options": [
        "Ich weiß, wo er ist.",
        "Ich weiß, wo ist er.",
        "Ich weiß er wo ist."
      ],
      "a": 0,
      "why": "Wo er ist – verb शेवटी."
    },
    {
      "q": "Wann म्हणजे?",
      "options": [
        "कधी",
        "कुठे",
        "का"
      ],
      "a": 0,
      "why": "Wann = when."
    },
    {
      "q": "Warum म्हणजे?",
      "options": [
        "का",
        "कधी",
        "कसा"
      ],
      "a": 0,
      "why": "Warum = why."
    },
    {
      "q": "Ob चा अर्थ?",
      "options": [
        "का/की नाही हे",
        "कारण",
        "जेव्हा"
      ],
      "a": 0,
      "why": "Ob = whether."
    },
    {
      "q": "Ich weiß nicht, wo er ___ .",
      "options": [
        "wohnt",
        "er wohnt",
        "wohnen"
      ],
      "a": 0,
      "why": "Wohnt शेवटी."
    },
    {
      "q": "नम्र प्रश्नाची सुरुवात?",
      "options": [
        "Können Sie mir sagen...",
        "Du musst...",
        "Geh weg..."
      ],
      "a": 0,
      "why": "Können Sie mir sagen ही polite phrase आहे."
    },
    {
      "q": "Wie spät ist es? म्हणजे?",
      "options": [
        "किती वाजले?",
        "कुठे आहे?",
        "किती पैसे?"
      ],
      "a": 0,
      "why": "Wie spät = किती वाजले."
    },
    {
      "q": "Indirect questions कशासाठी?",
      "options": [
        "नम्रपणे माहिती विचारण्यासाठी",
        "आज्ञा देण्यासाठी",
        "तुलना करण्यासाठी"
      ],
      "a": 0,
      "why": "Indirect questions अधिक नम्र असतात."
    }
  ]
},
{
  "id": "a2-comparison",
  "title": "A2.15 – Adjektive steigern",
  "intro": "Adjective comparison वापरून दोन किंवा अधिक व्यक्ती, वस्तू किंवा ठिकाणांची तुलना करता येते.",
  "rules": [
    "Positive: schnell = वेगवान.",
    "Comparative: schneller = अधिक वेगवान.",
    "Superlative: am schnellsten = सर्वात वेगवान.",
    "तुलना करताना als वापरतात: größer als.",
    "समानता दाखवताना so...wie वापरतात.",
    "काही irregular forms: gut → besser → am besten.",
    "viel → mehr → am meisten.",
    "gern → lieber → am liebsten.",
    "काही लहान adjectives मध्ये umlaut येतो: alt → älter, groß → größer."
  ],
  "examples": [
    [
      "Mein Bruder ist älter als ich.",
      "माझा भाऊ माझ्यापेक्षा मोठा आहे.",
      "माइन ब्रूडर इस्त एल्टर आल्स इख"
    ],
    [
      "Deutsch ist schwieriger als Englisch.",
      "जर्मन इंग्रजीपेक्षा कठीण आहे.",
      "डॉइच इस्त श्विरीगर आल्स इंग्लिश"
    ],
    [
      "Sie ist am schnellsten.",
      "ती सर्वात वेगवान आहे.",
      "झी इस्त आम श्नेल्स्टन"
    ],
    [
      "Dieses Buch ist besser.",
      "हे पुस्तक अधिक चांगले आहे.",
      "डीझेस बूख इस्त बेसर"
    ],
    [
      "Er arbeitet so fleißig wie sein Bruder.",
      "तो त्याच्या भावाइतकाच मेहनतीने काम करतो.",
      "एअर आर्बायटेट झो फ्लायसिश वी झाइन ब्रूडर"
    ],
    [
      "Ich trinke lieber Tee als Kaffee.",
      "मला कॉफीपेक्षा चहा अधिक आवडतो.",
      "इख ट्रिंके लीबर टे आल्स काफे"
    ],
    [
      "Das ist das teuerste Auto.",
      "ही सर्वात महाग कार आहे.",
      "दास इस्त दास टॉयअर्स्टे आउटो"
    ],
    [
      "Heute ist es kälter als gestern.",
      "आज कालपेक्षा थंडी जास्त आहे.",
      "हॉयटे इस्त एस केल्टर आल्स गेस्टर्न"
    ]
  ],
  "quiz": [
    {
      "q": "Schnell चे comparative?",
      "options": [
        "schneller",
        "schnellste",
        "schnell"
      ],
      "a": 0,
      "why": "Schnell → schneller."
    },
    {
      "q": "Gut चे comparative?",
      "options": [
        "besser",
        "guter",
        "gutest"
      ],
      "a": 0,
      "why": "Gut → besser."
    },
    {
      "q": "Superlative मध्ये schnell?",
      "options": [
        "am schnellsten",
        "schneller",
        "schnell"
      ],
      "a": 0,
      "why": "Am schnellsten."
    },
    {
      "q": "तुलना करताना कोणता शब्द?",
      "options": [
        "als",
        "weil",
        "dass"
      ],
      "a": 0,
      "why": "Comparative + als."
    },
    {
      "q": "समानता दाखवणारी रचना?",
      "options": [
        "so...wie",
        "größer als",
        "am besten"
      ],
      "a": 0,
      "why": "So...wie = as...as."
    },
    {
      "q": "Viel चे comparative?",
      "options": [
        "mehr",
        "viele",
        "am viel"
      ],
      "a": 0,
      "why": "Viel → mehr."
    },
    {
      "q": "Gern चे comparative?",
      "options": [
        "lieber",
        "gerner",
        "am gern"
      ],
      "a": 0,
      "why": "Gern → lieber."
    },
    {
      "q": "Alt चे comparative?",
      "options": [
        "älter",
        "alterer",
        "am alt"
      ],
      "a": 0,
      "why": "Alt → älter."
    },
    {
      "q": "Heute ist es ___ als gestern.",
      "options": [
        "kälter",
        "am kältesten",
        "kalt"
      ],
      "a": 0,
      "why": "Als सोबत comparative."
    },
    {
      "q": "Am besten कोणत्या adjective चे superlative?",
      "options": [
        "gut",
        "schnell",
        "alt"
      ],
      "a": 0,
      "why": "Gut → besser → am besten."
    }
  ]
},
{
  "id": "a2-verbs-prepositions",
  "title": "A2.16 – Verben mit Präpositionen",
  "intro": "काही German verbs ठरावीक prepositions सोबतच वापरले जातात. त्यांच्यानंतर कोणती case येते हे शिकणे महत्त्वाचे आहे.",
  "rules": [
    "काही verbs विशिष्ट preposition सोबत वापरतात: warten auf, denken an, sprechen über.",
    "warten auf + Akkusativ: Ich warte auf den Bus.",
    "denken an + Akkusativ: Ich denke an dich.",
    "sprechen mit + Dativ: Ich spreche mit meinem Lehrer.",
    "sich interessieren für + Akkusativ: Ich interessiere mich für Musik.",
    "teilnehmen an + Dativ: Ich nehme an dem Kurs teil.",
    "fragen nach + Dativ: Er fragt nach dem Weg.",
    "प्रत्येक verb आणि त्याची preposition एकत्र लक्षात ठेवा."
  ],
  "examples": [
    [
      "Ich warte auf den Bus.",
      "मी बसची वाट पाहतो.",
      "इख वार्टे आउफ डेन बुस"
    ],
    [
      "Sie denkt an ihre Familie.",
      "ती तिच्या कुटुंबाचा विचार करते.",
      "झी डेंक्ट आन इरे फामिलिए"
    ],
    [
      "Wir sprechen über das Wetter.",
      "आम्ही हवामानाबद्दल बोलतो.",
      "वीअर श्प्रेखेन यूबर दास वेटर"
    ],
    [
      "Ich interessiere mich für Musik.",
      "मला संगीतामध्ये रस आहे.",
      "इख इंटरेसिएरे मिश फ्युअर मुझीक"
    ],
    [
      "Er spricht mit seinem Vater.",
      "तो त्याच्या वडिलांशी बोलतो.",
      "एअर श्प्रिख्ट मिट झाइनम फाटर"
    ],
    [
      "Ich nehme an dem Deutschkurs teil.",
      "मी जर्मन कोर्समध्ये भाग घेतो.",
      "इख नेमे आन डेम डॉइचकुर्स टाइल"
    ],
    [
      "Sie fragt nach dem Bahnhof.",
      "ती रेल्वे स्टेशनचा रस्ता विचारते.",
      "झी फ्राक्ट नाख डेम बानहोफ"
    ],
    [
      "Wir freuen uns auf die Ferien.",
      "आम्ही सुट्ट्यांची आतुरतेने वाट पाहतो.",
      "वीअर फ्रॉएन उन्स आउफ डी फेरीन"
    ]
  ],
  "quiz": [
    {
      "q": "warten कोणत्या preposition सोबत?",
      "options": [
        "auf",
        "mit",
        "von"
      ],
      "a": 0,
      "why": "warten auf + Akkusativ."
    },
    {
      "q": "denken ___ dich.",
      "options": [
        "an",
        "mit",
        "bei"
      ],
      "a": 0,
      "why": "denken an + Akkusativ."
    },
    {
      "q": "sprechen mit नंतर कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Nominativ"
      ],
      "a": 0,
      "why": "mit नेहमी Dativ घेतो."
    },
    {
      "q": "sich interessieren ___ Musik.",
      "options": [
        "für",
        "von",
        "nach"
      ],
      "a": 0,
      "why": "sich interessieren für + Akkusativ."
    },
    {
      "q": "teilnehmen ___ dem Kurs.",
      "options": [
        "an",
        "auf",
        "über"
      ],
      "a": 0,
      "why": "teilnehmen an + Dativ."
    },
    {
      "q": "fragen nach नंतर कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Genitiv"
      ],
      "a": 0,
      "why": "nach + Dativ."
    },
    {
      "q": "Ich warte auf ___ Bus.",
      "options": [
        "den",
        "dem",
        "der"
      ],
      "a": 0,
      "why": "Bus masculine Akkusativ: den Bus."
    },
    {
      "q": "mit ___ Vater.",
      "options": [
        "meinem",
        "meinen",
        "mein"
      ],
      "a": 0,
      "why": "mit + Dativ: meinem Vater."
    },
    {
      "q": "über das Wetter म्हणजे?",
      "options": [
        "हवामानाबद्दल",
        "हवामानापासून",
        "हवामानासाठी"
      ],
      "a": 0,
      "why": "über das Wetter = about the weather."
    },
    {
      "q": "योग्य वाक्य कोणते?",
      "options": [
        "Ich denke an dich.",
        "Ich denke mit dich.",
        "Ich denke auf dich."
      ],
      "a": 0,
      "why": "denken an ही योग्य जोड आहे."
    }
  ]
},
{
  "id": "a2-genitiv-advanced",
  "title": "A2.17 – Genitiv Advanced",
  "intro": "Genitiv चा वापर मालकी किंवा संबंध दाखवण्यासाठी होतो. मराठीत याचा अर्थ 'चा, ची, चे' असा होतो.",
  "rules": [
    "Genitiv मालकी किंवा संबंध दाखवतो.",
    "Masculine आणि neuter noun सोबत article des वापरतात.",
    "Feminine आणि plural noun सोबत der वापरतात.",
    "Masculine/neuter noun च्या शेवटी अनेकदा -s किंवा -es येते: des Vaters, des Kindes.",
    "उदाहरण: Das Auto des Mannes = त्या माणसाची कार.",
    "wegen + Genitiv हा formal German मध्ये सामान्य वापर आहे.",
    "während + Genitiv म्हणजे 'दरम्यान'.",
    "Genitiv मध्ये noun आणि article दोन्ही योग्य बदलणे महत्त्वाचे आहे."
  ],
  "examples": [
    [
      "Das Auto des Mannes ist neu.",
      "त्या माणसाची कार नवीन आहे.",
      "दास आउटो डेस मानेस इस्त नॉय"
    ],
    [
      "Das Zimmer der Frau ist groß.",
      "त्या महिलेची खोली मोठी आहे.",
      "दास त्सिमर देर फ्राउ इस्त ग्रोस"
    ],
    [
      "Die Farbe des Hauses ist weiß.",
      "घराचा रंग पांढरा आहे.",
      "डी फार्बे डेस हाउसेस इस्त वाइस"
    ],
    [
      "Der Name des Kindes ist Paul.",
      "मुलाचे नाव पॉल आहे.",
      "डेर नामे डेस किंडेस इस्त पाउल"
    ],
    [
      "Die Bücher der Schüler sind hier.",
      "विद्यार्थ्यांची पुस्तके इथे आहेत.",
      "डी ब्युखर देर श्यूलर झिंट हीअर"
    ],
    [
      "Wegen des Regens bleiben wir zu Hause.",
      "पावसामुळे आम्ही घरी राहतो.",
      "वेगन डेस रेगन्स ब्लाइबेन वीअर त्सू हाउझे"
    ],
    [
      "Während des Unterrichts ist es ruhig.",
      "वर्गादरम्यान शांतता असते.",
      "वेअरेंड डेस उन्टररिख्ट्स इस्त एस रूइश"
    ],
    [
      "Die Tür des Hauses ist offen.",
      "घराचा दरवाजा उघडा आहे.",
      "डी ट्युअर डेस हाउसेस इस्त ओफेन"
    ]
  ],
  "quiz": [
    {
      "q": "Genitiv काय दाखवतो?",
      "options": [
        "मालकी किंवा संबंध",
        "फक्त वेळ",
        "फक्त दिशा"
      ],
      "a": 0,
      "why": "Genitiv possession/relationship दाखवतो."
    },
    {
      "q": "Masculine Genitiv article?",
      "options": [
        "des",
        "der",
        "dem"
      ],
      "a": 0,
      "why": "Masculine मध्ये des."
    },
    {
      "q": "Feminine Genitiv article?",
      "options": [
        "der",
        "des",
        "den"
      ],
      "a": 0,
      "why": "Feminine मध्ये der."
    },
    {
      "q": "Das Auto ___ Mannes.",
      "options": [
        "des",
        "dem",
        "den"
      ],
      "a": 0,
      "why": "Mann masculine Genitiv: des Mannes."
    },
    {
      "q": "Genitiv मध्ये अनेक masculine nouns च्या शेवटी काय येते?",
      "options": [
        "-s किंवा -es",
        "-en नेहमी",
        "-e नेहमी"
      ],
      "a": 0,
      "why": "उदा. des Vaters, des Kindes."
    },
    {
      "q": "wegen चा अर्थ?",
      "options": [
        "मुळे",
        "साठी",
        "पासून"
      ],
      "a": 0,
      "why": "wegen = because of."
    },
    {
      "q": "während चा अर्थ?",
      "options": [
        "दरम्यान",
        "नंतर",
        "आधी"
      ],
      "a": 0,
      "why": "während = during."
    },
    {
      "q": "Die Farbe ___ Hauses.",
      "options": [
        "des",
        "dem",
        "den"
      ],
      "a": 0,
      "why": "Haus neuter Genitiv: des Hauses."
    },
    {
      "q": "Plural Genitiv article?",
      "options": [
        "der",
        "des",
        "dem"
      ],
      "a": 0,
      "why": "Plural Genitiv मध्ये der."
    },
    {
      "q": "योग्य Genitiv कोणता?",
      "options": [
        "des Vaters",
        "dem Vater",
        "den Vater"
      ],
      "a": 0,
      "why": "des Vaters हा Genitiv आहे."
    }
  ]
},
{
  "id": "a2-plusquamperfekt",
  "title": "A2.18 – Plusquamperfekt",
  "intro": "Plusquamperfekt म्हणजे भूतकाळातील एका घटनेच्या आधी घडलेली घटना. इंग्रजीतील 'had done' सारखा याचा अर्थ होतो.",
  "rules": [
    "Plusquamperfekt ची रचना: hatte/war + Partizip II.",
    "बहुतेक verbs सोबत hatte वापरतात.",
    "हालचाल किंवा अवस्था बदल दाखवणाऱ्या काही verbs सोबत war वापरतात.",
    "Ich hatte gegessen = मी जेवून घेतले होते.",
    "Er war gegangen = तो गेला होता.",
    "Partizip II वाक्याच्या शेवटी येतो.",
    "दोन भूतकाळातील घटनांमध्ये आधी घडलेली घटना Plusquamperfekt मध्ये सांगतात.",
    "nachdem सोबत Plusquamperfekt चा वापर सामान्य आहे."
  ],
  "examples": [
    [
      "Ich hatte schon gegessen.",
      "मी आधीच जेवून घेतले होते.",
      "इख हाटे शोन गेएसन"
    ],
    [
      "Er war nach Hause gegangen.",
      "तो घरी गेला होता.",
      "एअर वार नाख हाउझे गेगांगन"
    ],
    [
      "Wir hatten den Film gesehen.",
      "आम्ही चित्रपट पाहिला होता.",
      "वीअर हाटेन डेन फिल्म गेझेन"
    ],
    [
      "Sie hatte ihre Hausaufgaben gemacht.",
      "तिने गृहपाठ केला होता.",
      "झी हाटे इरे हाउसआउफगाबेन गेमाख्ट"
    ],
    [
      "Nachdem ich gelernt hatte, schlief ich.",
      "अभ्यास केल्यानंतर मी झोपलो.",
      "नाखडेम इख गेलेअर्न्ट हाटे श्लीफ इख"
    ],
    [
      "Der Zug war schon abgefahren.",
      "ट्रेन आधीच निघून गेली होती.",
      "डेर त्सूक वार शोन आपगेफारेन"
    ],
    [
      "Meine Mutter hatte gekocht.",
      "माझ्या आईने स्वयंपाक केला होता.",
      "माइने मुटर हाटे गेकोख्ट"
    ],
    [
      "Wir waren früh angekommen.",
      "आम्ही लवकर पोहोचलो होतो.",
      "वीअर वारन फ्र्यू आन्गेकोमेन"
    ]
  ],
  "quiz": [
    {
      "q": "Plusquamperfekt ची रचना?",
      "options": [
        "hatte/war + Partizip II",
        "werden + infinitive",
        "sein + adjective"
      ],
      "a": 0,
      "why": "Plusquamperfekt = hatte/war + Partizip II."
    },
    {
      "q": "Ich ___ gegessen.",
      "options": [
        "hatte",
        "bin",
        "werde"
      ],
      "a": 0,
      "why": "Essen सोबत hatte."
    },
    {
      "q": "Er ___ gegangen.",
      "options": [
        "war",
        "hatte",
        "wird"
      ],
      "a": 0,
      "why": "Gehen सोबत war."
    },
    {
      "q": "Plusquamperfekt कधी वापरतात?",
      "options": [
        "भूतकाळातील आधीची घटना",
        "भविष्यकाळ",
        "आज्ञा"
      ],
      "a": 0,
      "why": "एका भूतकाळातील घटनेच्या आधी घडलेली घटना."
    },
    {
      "q": "Partizip II कुठे येतो?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "subject आधी"
      ],
      "a": 0,
      "why": "Partizip II शेवटी."
    },
    {
      "q": "Ich hatte den Film ___.",
      "options": [
        "gesehen",
        "sehen",
        "sieht"
      ],
      "a": 0,
      "why": "Sehen चे Partizip II = gesehen."
    },
    {
      "q": "Nachdem चा अर्थ?",
      "options": [
        "केल्यानंतर/जेव्हा",
        "कारण",
        "पण"
      ],
      "a": 0,
      "why": "Nachdem = after."
    },
    {
      "q": "Wir ___ angekommen.",
      "options": [
        "waren",
        "hatten",
        "sind"
      ],
      "a": 0,
      "why": "Ankommen सोबत Plusquamperfekt मध्ये waren."
    },
    {
      "q": "Sie hatte gekocht म्हणजे?",
      "options": [
        "तिने स्वयंपाक केला होता",
        "ती स्वयंपाक करते",
        "ती स्वयंपाक करेल"
      ],
      "a": 0,
      "why": "Hatte gekocht = had cooked."
    },
    {
      "q": "Plusquamperfekt मध्ये auxiliary कोणते?",
      "options": [
        "hatte किंवा war",
        "kann किंवा muss",
        "wird किंवा soll"
      ],
      "a": 0,
      "why": "Hatte/war ही auxiliary रूपे वापरतात."
    }
  ]
},
{
  "id": "a2-prateritum-common",
  "title": "A2.19 – Präteritum: Common Verbs",
  "intro": "Präteritum हा भूतकाळाचा प्रकार आहे. तो विशेषतः लिखित German मध्ये आणि sein, haben, modal verbs सारख्या सामान्य verbs सोबत बोलण्यातही वापरला जातो.",
  "rules": [
    "Präteritum हा simple past tense आहे.",
    "sein → war, haben → hatte.",
    "werden → wurde.",
    "Modal verbs: können → konnte, müssen → musste, wollen → wollte.",
    "नियमित verbs मध्ये अनेकदा verb stem + te वापरतात: machen → machte.",
    "काही verbs अनियमित असतात: gehen → ging, kommen → kam.",
    "Ich war müde = मी थकलो होतो.",
    "Modal verb Präteritum मध्ये वापरल्यास दुसरा infinitive शेवटी येऊ शकतो: Ich musste lernen."
  ],
  "examples": [
    [
      "Ich war gestern krank.",
      "मी काल आजारी होतो.",
      "इख वार गेस्टर्न क्रांक"
    ],
    [
      "Sie hatte keine Zeit.",
      "तिच्याकडे वेळ नव्हता.",
      "झी हाटे काइने त्साइट"
    ],
    [
      "Er ging nach Hause.",
      "तो घरी गेला.",
      "एअर गिंग नाख हाउझे"
    ],
    [
      "Wir kamen spät an.",
      "आम्ही उशिरा पोहोचलो.",
      "वीअर कामेन श्पेट आन"
    ],
    [
      "Ich machte meine Hausaufgaben.",
      "मी माझा गृहपाठ केला.",
      "इख माख्टे माइने हाउसआउफगाबेन"
    ],
    [
      "Sie konnte gut schwimmen.",
      "ती चांगले पोहू शकत होती.",
      "झी कॉन्टे गूट श्विमेन"
    ],
    [
      "Er musste früh aufstehen.",
      "त्याला लवकर उठावे लागले.",
      "एअर मुस्ते फ्र्यू आउफश्टेएन"
    ],
    [
      "Wir wollten Deutsch lernen.",
      "आम्हाला जर्मन शिकायचे होते.",
      "वीअर वोल्टेन डॉइच लेअरनेन"
    ]
  ],
  "quiz": [
    {
      "q": "sein चे Präteritum?",
      "options": [
        "war",
        "hatte",
        "wurde"
      ],
      "a": 0,
      "why": "Sein → war."
    },
    {
      "q": "haben चे Präteritum?",
      "options": [
        "hatte",
        "war",
        "ging"
      ],
      "a": 0,
      "why": "Haben → hatte."
    },
    {
      "q": "gehen चे Präteritum?",
      "options": [
        "ging",
        "gegeht",
        "ginge"
      ],
      "a": 0,
      "why": "Gehen → ging."
    },
    {
      "q": "machen चे Präteritum?",
      "options": [
        "machte",
        "macht",
        "gemacht"
      ],
      "a": 0,
      "why": "Machen → machte."
    },
    {
      "q": "können चे Präteritum?",
      "options": [
        "konnte",
        "könnte",
        "gekonnt"
      ],
      "a": 0,
      "why": "Können → konnte."
    },
    {
      "q": "müssen चे Präteritum?",
      "options": [
        "musste",
        "müsste",
        "gemusst"
      ],
      "a": 0,
      "why": "Müssen → musste."
    },
    {
      "q": "Ich ___ gestern krank.",
      "options": [
        "war",
        "bin",
        "hatte"
      ],
      "a": 0,
      "why": "कालच्या अवस्थेसाठी war."
    },
    {
      "q": "Er ___ nach Hause.",
      "options": [
        "ging",
        "geht",
        "gegangen"
      ],
      "a": 0,
      "why": "Gehen चे Präteritum ging."
    },
    {
      "q": "Modal verb नंतर दुसरा verb कुठे येतो?",
      "options": [
        "शेवटी infinitive",
        "सुरुवातीला",
        "article आधी"
      ],
      "a": 0,
      "why": "Ich musste lernen – lernen शेवटी."
    },
    {
      "q": "wollen चे Präteritum?",
      "options": [
        "wollte",
        "wollt",
        "gewollt"
      ],
      "a": 0,
      "why": "Wollen → wollte."
    }
  ]
},
{
  "id": "a2-conversation-building",
  "title": "A2.20 – Conversation & Sentence Building",
  "intro": "या lesson मध्ये A2 स्तरावरील रोजच्या संभाषणाचा सराव करू. प्रश्न विचारणे, उत्तर देणे, कारण सांगणे आणि दोन वाक्ये जोडणे शिकू.",
  "rules": [
    "साध्या वाक्यात conjugated verb दुसऱ्या स्थानी येतो.",
    "प्रश्नशब्द असलेल्या प्रश्नात प्रश्नशब्द प्रथम आणि verb दुसऱ्या स्थानी येतो.",
    "Yes/No प्रश्नात verb प्रथम येतो.",
    "weil वापरल्यावर subordinate clause मध्ये verb शेवटी जातो.",
    "aber, und, oder यांसारखे conjunctions वाक्य जोडतात.",
    "Perfekt मध्ये haben/sein + Partizip II वापरतात.",
    "विनम्र विनंतीसाठी Könnten Sie...? वापरा.",
    "उत्तर देताना पूर्ण वाक्य वापरण्याचा सराव करा."
  ],
  "examples": [
    [
      "Wie heißt du? – Ich heiße Adarsh.",
      "तुझे नाव काय? – माझे नाव आदर्श आहे.",
      "वी हायस्ट डू – इख हायसे आदर्श"
    ],
    [
      "Wo wohnst du? – Ich wohne in Indien.",
      "तू कुठे राहतोस? – मी भारतात राहतो.",
      "वो वोनस्ट डू – इख वोनें इन इंडियन"
    ],
    [
      "Was machst du am Wochenende? – Ich lerne Deutsch.",
      "वीकेंडला तू काय करतोस? – मी जर्मन शिकतो.",
      "वास माख्स्ट डू आम वोखनएंडे – इख लेअर्ने डॉइच"
    ],
    [
      "Warum lernst du Deutsch? – Weil ich in Deutschland studieren möchte.",
      "तू जर्मन का शिकतोस? – कारण मला जर्मनीमध्ये शिकायचे आहे.",
      "वारुम लेअर्न्स्ट डू डॉइच – वाइल इख इन डॉइचलांट श्टुडिरेन म्योक्टे"
    ],
    [
      "Was hast du gestern gemacht? – Ich habe gelernt.",
      "तू काल काय केलेस? – मी अभ्यास केला.",
      "वास हास्ट डू गेस्टर्न गेमाख्ट – इख हाबे गेलेअर्न्ट"
    ],
    [
      "Kannst du mir bitte helfen? – Ja, natürlich.",
      "तू मला मदत करू शकतोस का? – हो, नक्कीच.",
      "कान्स्ट डू मीर बिटे हेल्फेन – या, नाट्युरलिश"
    ],
    [
      "Was möchtest du essen? – Ich möchte eine Pizza essen.",
      "तुला काय खायचे आहे? – मला पिझ्झा खायचा आहे.",
      "वास म्योक्टेस्ट डू एसन – इख म्योक्टे आयने पित्सा एसन"
    ],
    [
      "Wie kommst du zur Universität? – Ich fahre mit dem Bus.",
      "तू विद्यापीठात कसा जातोस? – मी बसने जातो.",
      "वी कॉम्स्ट डू त्सुर उनिवेर्सिटेट – इख फारे मिट डेम बुस"
    ]
  ],
  "quiz": [
    {
      "q": "साध्या वाक्यात verb कुठे येतो?",
      "options": [
        "दुसऱ्या स्थानी",
        "शेवटी नेहमी",
        "सुरुवातीला नेहमी"
      ],
      "a": 0,
      "why": "German main clause मध्ये verb second position."
    },
    {
      "q": "W-Frage मध्ये पहिल्या स्थानी काय?",
      "options": [
        "प्रश्नशब्द",
        "Partizip II",
        "Article"
      ],
      "a": 0,
      "why": "Wie, Wo, Was असे प्रश्नशब्द प्रथम येतात."
    },
    {
      "q": "Yes/No प्रश्नात verb कुठे?",
      "options": [
        "पहिल्या स्थानी",
        "शेवटी",
        "तिसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Kommst du? – verb प्रथम."
    },
    {
      "q": "weil नंतर verb कुठे?",
      "options": [
        "शेवटी",
        "दुसऱ्या स्थानी",
        "सुरुवातीला"
      ],
      "a": 0,
      "why": "Weil subordinate clause मध्ये verb शेवटी."
    },
    {
      "q": "'काल' साठी German शब्द?",
      "options": [
        "gestern",
        "morgen",
        "heute"
      ],
      "a": 0,
      "why": "Gestern = yesterday."
    },
    {
      "q": "'वीकेंड' साठी शब्द?",
      "options": [
        "Wochenende",
        "Wochentag",
        "Monat"
      ],
      "a": 0,
      "why": "Wochenende = weekend."
    },
    {
      "q": "Perfekt ची रचना?",
      "options": [
        "haben/sein + Partizip II",
        "werden + adjective",
        "zu + noun"
      ],
      "a": 0,
      "why": "Perfekt मध्ये auxiliary आणि Partizip II."
    },
    {
      "q": "नम्र विनंती कोणती?",
      "options": [
        "Könnten Sie mir helfen?",
        "Du musst gehen!",
        "Ich gehe."
      ],
      "a": 0,
      "why": "Könnten Sie ही नम्र विनंती आहे."
    },
    {
      "q": "'कारण' सांगण्यासाठी कोणता शब्द?",
      "options": [
        "weil",
        "aber",
        "oder"
      ],
      "a": 0,
      "why": "Weil = because."
    },
    {
      "q": "'मी बसने जातो' याचे योग्य German?",
      "options": [
        "Ich fahre mit dem Bus.",
        "Ich Bus fahre mit.",
        "Ich fahre der Bus."
      ],
      "a": 0,
      "why": "Mit + Dativ: mit dem Bus."
    }
  ]
},
{
  "id": "b1-konjunktiv-advanced",
  "title": "B1.1 – Konjunktiv II Advanced",
  "intro": "Konjunktiv II चा वापर काल्पनिक परिस्थिती, इच्छा, सल्ला, पश्चात्ताप आणि नम्र विनंती सांगण्यासाठी होतो. B1 मध्ये त्याचे अधिक advanced patterns शिकू.",
  "rules": [
    "würde + infinitive वापरून काल्पनिक कृती सांगतात.",
    "Wenn ich mehr Zeit hätte, würde ich mehr lernen.",
    "भूतकाळातील अपूर्ण इच्छा: hätte/wäre + Partizip II.",
    "Wenn ich gelernt hätte, hätte ich die Prüfung bestanden.",
    "अनिश्चित परिस्थिती सांगण्यासाठी könnte, müsste, sollte वापरतात.",
    "सल्ला देण्यासाठी: An deiner Stelle würde ich...",
    "इच्छा व्यक्त करण्यासाठी: Ich wünschte, ich hätte mehr Zeit.",
    "wenn clause सुरुवातीला आल्यास मुख्य वाक्यात verb लगेच येतो."
  ],
  "examples": [
    [
      "Wenn ich reich wäre, würde ich die Welt bereisen.",
      "मी श्रीमंत असतो तर जग फिरलो असतो.",
      "वेन इख रायख वेअरे वुर्डे इख डी वेल्ट बेरायझन"
    ],
    [
      "An deiner Stelle würde ich mehr üben.",
      "तुझ्या जागी असतो तर मी जास्त सराव केला असता.",
      "आन डायनर श्टेले वुर्डे इख मेअर यूबेन"
    ],
    [
      "Du solltest früher schlafen.",
      "तू लवकर झोपायला हवे.",
      "डू झोल्टेस्ट फ्र्यूअर श्लाफेन"
    ],
    [
      "Ich könnte dir helfen.",
      "मी तुला मदत करू शकलो असतो.",
      "इख कॉन्टे दीअर हेल्फेन"
    ],
    [
      "Wenn ich Zeit hätte, würde ich reisen.",
      "माझ्याकडे वेळ असता तर मी प्रवास केला असता.",
      "वेन इख त्साइट हेत्ते वुर्डे इख रायझन"
    ],
    [
      "Wenn ich früher aufgestanden wäre, hätte ich den Bus erreicht.",
      "मी लवकर उठलो असतो तर बस पकडली असती.",
      "वेन इख फ्र्यूअर आउफगेश्टांडन वेअरे हेत्ते इख डेन बुस एरराइख्ट"
    ],
    [
      "Ich wünschte, ich hätte mehr Geld.",
      "माझ्याकडे जास्त पैसे असते अशी माझी इच्छा आहे.",
      "इख वुन्श्टे इख हेत्ते मेअर गेल्ट"
    ],
    [
      "Würdest du mir bitte helfen?",
      "तू कृपया मला मदत करशील का?",
      "वुर्डेस्ट डू मीर बिटे हेल्फेन"
    ]
  ],
  "quiz": [
    {
      "q": "काल्पनिक परिस्थितीसाठी कोणता प्रकार वापरतात?",
      "options": [
        "Konjunktiv II",
        "Perfekt",
        "Imperativ"
      ],
      "a": 0,
      "why": "Konjunktiv II कल्पना आणि काल्पनिक परिस्थितीसाठी."
    },
    {
      "q": "Wenn ich Zeit ___, würde ich lernen.",
      "options": [
        "hätte",
        "habe",
        "hatte"
      ],
      "a": 0,
      "why": "काल्पनिक परिस्थितीत hätte."
    },
    {
      "q": "सल्ला देण्यासाठी योग्य वाक्य?",
      "options": [
        "Du solltest lernen.",
        "Du lernst gestern.",
        "Du gelernt."
      ],
      "a": 0,
      "why": "Solltest हे सल्ला देण्यासाठी वापरतात."
    },
    {
      "q": "भूतकाळातील काल्पनिक कृतीची रचना?",
      "options": [
        "hätte/wäre + Partizip II",
        "würde + noun",
        "bin + infinitive"
      ],
      "a": 0,
      "why": "Past Konjunktiv II मध्ये hätte/wäre + Partizip II."
    },
    {
      "q": "An deiner Stelle म्हणजे?",
      "options": [
        "तुझ्या जागी",
        "माझ्या घरी",
        "उद्या"
      ],
      "a": 0,
      "why": "An deiner Stelle = in your position."
    },
    {
      "q": "Könnte चा अर्थ?",
      "options": [
        "करू शकलो असतो",
        "केले आहे",
        "करणार आहे"
      ],
      "a": 0,
      "why": "Könnte = could."
    },
    {
      "q": "Ich wünschte म्हणजे?",
      "options": [
        "माझी इच्छा आहे",
        "मी विचारतो",
        "मी विसरलो"
      ],
      "a": 0,
      "why": "Wünschen म्हणजे इच्छा करणे."
    },
    {
      "q": "Wenn clause सुरुवातीला आल्यास मुख्य वाक्यात काय होते?",
      "options": [
        "Verb लगेच येतो",
        "Verb शेवटीच राहतो",
        "Verb गायब होतो"
      ],
      "a": 0,
      "why": "Wenn clause नंतर main clause मध्ये verb प्रथम येतो."
    },
    {
      "q": "Würdest du helfen? हा कोणता प्रश्न?",
      "options": [
        "नम्र विनंती",
        "आज्ञा",
        "भूतकाळ"
      ],
      "a": 0,
      "why": "Würdest वापरून polite request करता येते."
    },
    {
      "q": "Ich hätte gelernt म्हणजे?",
      "options": [
        "मी शिकलो असतो",
        "मी शिकतो",
        "मी शिकणार"
      ],
      "a": 0,
      "why": "Hätte gelernt = would have learned."
    }
  ]
},
{
  "id": "b1-passive-past",
  "title": "B1.2 – Passiv in Past Tenses",
  "intro": "Passive Voice मध्ये कृतीवर भर असतो. B1 मध्ये वर्तमानकाळाबरोबर Präteritum आणि Perfekt Passive देखील शिकू.",
  "rules": [
    "Präsens Passiv: werden + Partizip II.",
    "Präteritum Passiv: wurde/wurden + Partizip II.",
    "Perfekt Passiv: ist/sind + Partizip II + worden.",
    "Das Haus wurde gebaut = घर बांधले गेले.",
    "Der Brief ist geschrieben worden = पत्र लिहिले गेले आहे.",
    "कृती करणारा सांगण्यासाठी von + Dativ वापरतात.",
    "werden चे योग्य रूप subject नुसार बदलते.",
    "Passive मध्ये Partizip II वाक्याच्या शेवटी येतो; Perfekt Passive मध्ये worden शेवटी येते."
  ],
  "examples": [
    [
      "Das Haus wurde 1990 gebaut.",
      "घर 1990 मध्ये बांधले गेले.",
      "दास हाउस वुर्डे नॉयनत्सेनहंडर्ट नॉयनत्सिश गेबाउट"
    ],
    [
      "Der Brief wurde gestern geschrieben.",
      "पत्र काल लिहिले गेले.",
      "डेर ब्रीफ वुर्डे गेस्टर्न गेश्रीबेन"
    ],
    [
      "Die Straße wurde repariert.",
      "रस्ता दुरुस्त केला गेला.",
      "डी श्ट्रासे वुर्डे रेपरिएर्ट"
    ],
    [
      "Die Bücher wurden verkauft.",
      "पुस्तके विकली गेली.",
      "डी ब्युखर वुर्डेन फेरकाउफ्ट"
    ],
    [
      "Das Essen ist vorbereitet worden.",
      "जेवण तयार केले गेले आहे.",
      "दास एसन इस्त फोरबेरायटेट वोरडेन"
    ],
    [
      "Der Computer ist repariert worden.",
      "कॉम्प्युटर दुरुस्त केला गेला आहे.",
      "डेर कॉम्प्युटर इस्त रेपरिएर्ट वोरडेन"
    ],
    [
      "Die E-Mail wurde vom Chef geschrieben.",
      "ई-मेल बॉसने लिहिला होता.",
      "डी ई-मेल वुर्डे फोम शेफ गेश्रीबेन"
    ],
    [
      "Die Fenster sind geöffnet worden.",
      "खिडक्या उघडल्या गेल्या आहेत.",
      "डी फेनस्टर झिंट गेओफनेट वोरडेन"
    ]
  ],
  "quiz": [
    {
      "q": "Präteritum Passive ची रचना?",
      "options": [
        "wurde + Partizip II",
        "hatte + infinitive",
        "ist + adjective"
      ],
      "a": 0,
      "why": "Wurde/wurden + Partizip II."
    },
    {
      "q": "Perfekt Passive ची रचना?",
      "options": [
        "ist + Partizip II + worden",
        "hat + infinitive",
        "wird + noun"
      ],
      "a": 0,
      "why": "Perfekt Passive मध्ये worden शेवटी येते."
    },
    {
      "q": "Das Haus ___ gebaut.",
      "options": [
        "wurde",
        "hat",
        "war"
      ],
      "a": 0,
      "why": "Das Haus singular आहे: wurde."
    },
    {
      "q": "Plural subject सोबत Präteritum Passive?",
      "options": [
        "wurden",
        "wurde",
        "werde"
      ],
      "a": 0,
      "why": "Plural मध्ये wurden."
    },
    {
      "q": "Von नंतर कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Nominativ"
      ],
      "a": 0,
      "why": "Von + Dativ."
    },
    {
      "q": "Die Bücher ___ verkauft.",
      "options": [
        "wurden",
        "wurde",
        "war"
      ],
      "a": 0,
      "why": "Bücher plural असल्याने wurden."
    },
    {
      "q": "Der Brief ist geschrieben ___.",
      "options": [
        "worden",
        "werden",
        "wurde"
      ],
      "a": 0,
      "why": "Perfekt Passive मध्ये worden."
    },
    {
      "q": "Passive मध्ये कशावर भर असतो?",
      "options": [
        "कृतीवर",
        "फक्त कर्त्यावर",
        "फक्त वेळेवर"
      ],
      "a": 0,
      "why": "Passive कृती किंवा परिणामावर भर देतो."
    },
    {
      "q": "दुरुस्त केला गेला यासाठी योग्य शब्द?",
      "options": [
        "wurde repariert",
        "hat reparieren",
        "wird reparieren"
      ],
      "a": 0,
      "why": "Präteritum Passive = wurde repariert."
    },
    {
      "q": "Perfekt Passive मध्ये शेवटी काय येते?",
      "options": [
        "worden",
        "werden",
        "hatte"
      ],
      "a": 0,
      "why": "Partizip II + worden."
    }
  ]
},
{
  "id": "b1-relative-advanced",
  "title": "B1.3 – Relativsätze Advanced",
  "intro": "Relativsätze म्हणजे relative clauses. एखाद्या व्यक्ती किंवा वस्तूबद्दल अधिक माहिती देण्यासाठी त्यांचा वापर होतो.",
  "rules": [
    "Relative pronoun चे लिंग आणि वचन आधीच्या noun वर अवलंबून असते.",
    "त्याची case मात्र relative clause मधील कामावर अवलंबून असते.",
    "Nominativ: der, die, das, die.",
    "Akkusativ: den, die, das, die.",
    "Dativ: dem, der, dem, denen.",
    "Genitiv: dessen, deren, dessen, deren.",
    "Relative clause मध्ये conjugated verb शेवटी येतो.",
    "Relative clause आधी comma लावणे आवश्यक आहे.",
    "पूर्वीच्या noun ला स्पष्ट करणारी माहिती relative clause देते."
  ],
  "examples": [
    [
      "Das ist der Mann, der hier arbeitet.",
      "हा तो माणूस आहे जो इथे काम करतो.",
      "दास इस्त डेर मान डेर हीअर आर्बायटेट"
    ],
    [
      "Ich kenne die Frau, die dort wohnt.",
      "तिथे राहणाऱ्या महिलेला मी ओळखतो.",
      "इख केने डी फ्राउ डी डोर्ट वोन्ट"
    ],
    [
      "Das ist der Film, den ich gesehen habe.",
      "हा तो चित्रपट आहे जो मी पाहिला आहे.",
      "दास इस्त डेर फिल्म डेन इख गेझेन हाबे"
    ],
    [
      "Der Lehrer, dem ich danke, ist nett.",
      "ज्या शिक्षकांचे मी आभार मानतो ते चांगले आहेत.",
      "डेर लेअरर डेम इख डांके इस्त नेट"
    ],
    [
      "Die Frau, deren Sohn Arzt ist, wohnt hier.",
      "ज्या महिलेचा मुलगा डॉक्टर आहे ती इथे राहते.",
      "डी फ्राउ डेरेन झोन आर्ट्स्ट इस्त वोन्ट हीअर"
    ],
    [
      "Das Kind, dessen Vater Arzt ist, spielt hier.",
      "ज्या मुलाचे वडील डॉक्टर आहेत ते मूल इथे खेळते.",
      "दास किंट डेसेन फाटर आर्ट्स्ट इस्त श्पील्ट हीअर"
    ],
    [
      "Die Studenten, denen ich helfe, lernen Deutsch.",
      "ज्या विद्यार्थ्यांना मी मदत करतो ते जर्मन शिकतात.",
      "डी श्टुडेंटन डेनेन इख हेल्फे लेअर्नेन डॉइच"
    ],
    [
      "Das Buch, das auf dem Tisch liegt, gehört mir.",
      "टेबलावर असलेले पुस्तक माझे आहे.",
      "दास बूख दास आउफ डेम टिश लीग्ट गेह्योअर्ट मीर"
    ]
  ],
  "quiz": [
    {
      "q": "Relative clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "दुसऱ्या स्थानी",
        "सुरुवातीला"
      ],
      "a": 0,
      "why": "Relative clause मध्ये verb शेवटी."
    },
    {
      "q": "Masculine Nominativ relative pronoun?",
      "options": [
        "der",
        "den",
        "dem"
      ],
      "a": 0,
      "why": "Nominativ masculine = der."
    },
    {
      "q": "Masculine Akkusativ relative pronoun?",
      "options": [
        "den",
        "der",
        "dem"
      ],
      "a": 0,
      "why": "Akkusativ masculine = den."
    },
    {
      "q": "Masculine Dativ relative pronoun?",
      "options": [
        "dem",
        "den",
        "der"
      ],
      "a": 0,
      "why": "Dativ masculine = dem."
    },
    {
      "q": "Feminine Dativ relative pronoun?",
      "options": [
        "der",
        "die",
        "den"
      ],
      "a": 0,
      "why": "Dativ feminine = der."
    },
    {
      "q": "Genitiv masculine/neuter relative pronoun?",
      "options": [
        "dessen",
        "dem",
        "den"
      ],
      "a": 0,
      "why": "Dessen मालकी दाखवतो."
    },
    {
      "q": "Relative clause आधी काय लावतात?",
      "options": [
        "Comma",
        "Semicolon नेहमी",
        "काहीच नाही"
      ],
      "a": 0,
      "why": "German मध्ये relative clause आधी comma आवश्यक आहे."
    },
    {
      "q": "Plural Dativ relative pronoun?",
      "options": [
        "denen",
        "deren",
        "die"
      ],
      "a": 0,
      "why": "Dativ plural = denen."
    },
    {
      "q": "Das ist der Mann, ___ ich sehe.",
      "options": [
        "den",
        "dem",
        "der"
      ],
      "a": 0,
      "why": "Sehen ला Akkusativ लागतो: den."
    },
    {
      "q": "Die Frau, ___ Sohn hier wohnt.",
      "options": [
        "deren",
        "der",
        "die"
      ],
      "a": 0,
      "why": "Feminine Genitiv = deren."
    }
  ]
},
{
  "id": "b1-adjective-declension",
  "title": "B1.4 – Adjektivdeklination Advanced",
  "intro": "German adjective endings हे article, gender, number आणि case यानुसार बदलतात. B1 मध्ये definite, indefinite आणि no-article patterns समजून घेऊ.",
  "rules": [
    "Definite article नंतर adjective ending बदलते: der gute Mann.",
    "Masculine Nominativ: der gute Mann.",
    "Feminine Nominativ: die schöne Frau.",
    "Neuter Nominativ: das kleine Kind.",
    "Indefinite article नंतर: ein guter Mann, eine schöne Frau, ein kleines Kind.",
    "Plural definite article: die guten Bücher.",
    "Article नसताना adjective स्वतः gender/case ची माहिती दाखवतो: guter Kaffee.",
    "Akkusativ masculine: den guten Mann; Dativ masculine: dem guten Mann.",
    "Adjective ending लक्षात ठेवताना article + case + gender एकत्र तपासा."
  ],
  "examples": [
    [
      "Der nette Lehrer hilft mir.",
      "तो चांगला शिक्षक मला मदत करतो.",
      "डेर नेटे लेअरर हिल्फ्ट मीर"
    ],
    [
      "Ich sehe den alten Mann.",
      "मी त्या वृद्ध माणसाला पाहतो.",
      "इख झेए डेन आल्टन मान"
    ],
    [
      "Die schöne Stadt gefällt mir.",
      "ते सुंदर शहर मला आवडते.",
      "डी श्योने श्टाट गेफेल्ट मीर"
    ],
    [
      "Ein guter Freund hilft immer.",
      "एक चांगला मित्र नेहमी मदत करतो.",
      "आइन गूटर फ्रॉइंट हिल्फ्ट इमर"
    ],
    [
      "Ich trinke kalten Kaffee.",
      "मी थंड कॉफी पितो.",
      "इख ट्रिंके काल्टन काफे"
    ],
    [
      "Mit einem kleinen Kind spiele ich.",
      "मी एका लहान मुलासोबत खेळतो.",
      "मिट आयनम क्लायनेन किंट श्पीले इख"
    ],
    [
      "Die neuen Bücher sind interessant.",
      "ती नवीन पुस्तके मनोरंजक आहेत.",
      "डी नॉयन ब्युखर झिंट इंटरेसांट"
    ],
    [
      "Wir wohnen in einer großen Wohnung.",
      "आम्ही एका मोठ्या घरात राहतो.",
      "वीअर वोनन इन आयनर ग्रोसेन वोनुंग"
    ]
  ],
  "quiz": [
    {
      "q": "Definite article नंतर adjective ending कशावर अवलंबून?",
      "options": [
        "Gender, number आणि case",
        "फक्त रंग",
        "फक्त verb"
      ],
      "a": 0,
      "why": "तीनही गोष्टी महत्त्वाच्या आहेत."
    },
    {
      "q": "Der ___ Mann.",
      "options": [
        "gute",
        "guter",
        "guten"
      ],
      "a": 0,
      "why": "Masculine Nominativ: der gute Mann."
    },
    {
      "q": "Ich sehe den ___ Mann.",
      "options": [
        "alten",
        "alter",
        "alte"
      ],
      "a": 0,
      "why": "Akkusativ masculine: den alten Mann."
    },
    {
      "q": "Ein ___ Freund.",
      "options": [
        "guter",
        "gute",
        "guten"
      ],
      "a": 0,
      "why": "Indefinite masculine Nominativ: ein guter Freund."
    },
    {
      "q": "Eine ___ Frau.",
      "options": [
        "schöne",
        "schöner",
        "schönen"
      ],
      "a": 0,
      "why": "Feminine Nominativ: eine schöne Frau."
    },
    {
      "q": "Mit einem ___ Kind.",
      "options": [
        "kleinen",
        "kleine",
        "kleines"
      ],
      "a": 0,
      "why": "Dativ neuter: einem kleinen Kind."
    },
    {
      "q": "Die ___ Bücher.",
      "options": [
        "neuen",
        "neue",
        "neuer"
      ],
      "a": 0,
      "why": "Plural definite article: die neuen Bücher."
    },
    {
      "q": "Article नसताना adjective काय दाखवतो?",
      "options": [
        "Gender आणि case ची माहिती",
        "फक्त tense",
        "फक्त person"
      ],
      "a": 0,
      "why": "Strong adjective ending ही माहिती दाखवते."
    },
    {
      "q": "Dativ masculine मध्ये dem ___ Mann.",
      "options": [
        "guten",
        "guter",
        "gute"
      ],
      "a": 0,
      "why": "Dativ masculine ending -en."
    },
    {
      "q": "Ich trinke ___ Kaffee. (kalter)",
      "options": [
        "kalten",
        "kalte",
        "kaltes"
      ],
      "a": 0,
      "why": "Kaffee masculine Akkusativ आहे: kalten Kaffee."
    }
  ]
},
{
  "id": "b1-indirect-speech",
  "title": "B1.5 – Indirekte Rede Basics",
  "intro": "Indirekte Rede म्हणजे एखाद्या व्यक्तीने सांगितलेली गोष्ट स्वतःच्या शब्दांत सांगणे. बातम्या, रिपोर्ट आणि औपचारिक भाषेत याचा वापर होतो.",
  "rules": [
    "Direct speech: Er sagt: 'Ich bin müde.'",
    "Indirect speech मध्ये Konjunktiv I वापरला जाऊ शकतो.",
    "sein चे Konjunktiv I रूप: sei.",
    "haben चे Konjunktiv I रूप: habe.",
    "er komme, sie gehe, er habe ही सामान्य रूपे आहेत.",
    "Konjunktiv I आणि Indikativ एकसारखे दिसल्यास स्पष्टतेसाठी Konjunktiv II वापरला जाऊ शकतो.",
    "Indirect speech मध्ये quotation marks आवश्यक नसतात.",
    "रोजच्या बोलण्यात dass clause देखील वापरतात: Er sagt, dass er müde ist."
  ],
  "examples": [
    [
      "Er sagt, er sei müde.",
      "तो म्हणतो की तो थकलेला आहे.",
      "एअर झाक्ट एअर झाय म्यूडे"
    ],
    [
      "Sie sagt, sie habe keine Zeit.",
      "ती म्हणते की तिच्याकडे वेळ नाही.",
      "झी झाक्ट झी हाबे काइने त्साइट"
    ],
    [
      "Der Lehrer sagt, die Prüfung sei leicht.",
      "शिक्षक म्हणतात की परीक्षा सोपी आहे.",
      "डेर लेअरर झाक्ट डी प्र्यूफुंग झाय लायख्ट"
    ],
    [
      "Er sagt, er komme morgen.",
      "तो म्हणतो की तो उद्या येईल.",
      "एअर झाक्ट एअर कॉमे मॉर्गन"
    ],
    [
      "Maria sagt, sie wohne in Berlin.",
      "मारिया म्हणते की ती बर्लिनमध्ये राहते.",
      "मारिया झाक्ट झी वोनें इन बेर्लीन"
    ],
    [
      "Der Arzt sagt, ich solle mehr schlafen.",
      "डॉक्टर म्हणतात की मी जास्त झोपावे.",
      "डेर आर्ट्स्ट झाक्ट इख झोले मेअर श्लाफेन"
    ],
    [
      "Sie berichtet, sie habe den Zug verpasst.",
      "ती सांगते की तिची ट्रेन चुकली.",
      "झी बेरिख्टेट झी हाबे डेन त्सूक फेरपास्ट"
    ],
    [
      "Er erklärt, das Wetter werde besser.",
      "तो स्पष्ट करतो की हवामान चांगले होईल.",
      "एअर एर्क्लेअर्ट दास वेटर वेअर्डे बेसर"
    ]
  ],
  "quiz": [
    {
      "q": "Indirekte Rede म्हणजे?",
      "options": [
        "दुसऱ्याने सांगितलेली गोष्ट सांगणे",
        "आज्ञा देणे",
        "तुलना करणे"
      ],
      "a": 0,
      "why": "Indirect speech मध्ये दुसऱ्याचे म्हणणे सांगतात."
    },
    {
      "q": "Formal indirect speech मध्ये कोणता mood वापरतात?",
      "options": [
        "Konjunktiv I",
        "Imperativ",
        "Infinitiv"
      ],
      "a": 0,
      "why": "Konjunktiv I हा reported speech साठी वापरतात."
    },
    {
      "q": "sein चे Konjunktiv I रूप?",
      "options": [
        "sei",
        "war",
        "wäre"
      ],
      "a": 0,
      "why": "Konjunktiv I: sei."
    },
    {
      "q": "haben चे Konjunktiv I रूप?",
      "options": [
        "habe",
        "hatte",
        "hätte"
      ],
      "a": 0,
      "why": "Konjunktiv I: habe."
    },
    {
      "q": "Er sagt, er ___ müde.",
      "options": [
        "sei",
        "war",
        "ist"
      ],
      "a": 0,
      "why": "Reported speech मध्ये sei."
    },
    {
      "q": "Er sagt, er ___ morgen.",
      "options": [
        "komme",
        "kam",
        "kommt"
      ],
      "a": 0,
      "why": "Kommen चे Konjunktiv I: komme."
    },
    {
      "q": "रोजच्या भाषेत कोणती रचना वापरता येते?",
      "options": [
        "dass clause",
        "फक्त Genitiv",
        "फक्त Imperativ"
      ],
      "a": 0,
      "why": "Er sagt, dass er müde ist."
    },
    {
      "q": "Indirect speech मध्ये quotation marks आवश्यक आहेत का?",
      "options": [
        "नाही",
        "हो, नेहमी",
        "फक्त प्रश्नात"
      ],
      "a": 0,
      "why": "Reported speech मध्ये quotation marks आवश्यक नाहीत."
    },
    {
      "q": "sie habe म्हणजे कोणत्या verb चे रूप?",
      "options": [
        "haben",
        "sein",
        "werden"
      ],
      "a": 0,
      "why": "Habe हे haben चे Konjunktiv I रूप."
    },
    {
      "q": "Konjunktiv I आणि Indikativ एकसारखे दिसल्यास काय वापरू शकतो?",
      "options": [
        "Konjunktiv II",
        "Imperativ",
        "Perfekt"
      ],
      "a": 0,
      "why": "स्पष्टतेसाठी Konjunktiv II वापरतात."
    }
  ]
},
{
  "id": "b1-n-declension",
  "title": "B1.6 – N-Deklination",
  "intro": "German मधील काही masculine nouns वेगळ्या पद्धतीने बदलतात. Nominativ सोडून इतर cases मध्ये त्यांच्या शेवटी -n किंवा -en येते. याला N-Deklination म्हणतात.",
  "rules": [
    "N-Deklination प्रामुख्याने masculine nouns मध्ये आढळते.",
    "Nominativ singular मध्ये noun चे मूळ रूप राहते: der Student.",
    "Akkusativ, Dativ आणि Genitiv singular मध्ये -n किंवा -en येते: den Studenten, dem Studenten, des Studenten.",
    "Plural मध्येही अनेकदा -en वापरतात: die Studenten.",
    "सामान्य उदाहरणे: der Junge, der Kollege, der Kunde, der Mensch.",
    "der Herr चे रूप: den Herrn, dem Herrn, des Herrn.",
    "der Name चे Genitiv रूप: des Namens.",
    "Article आणि noun ending दोन्ही एकत्र लक्षात ठेवा."
  ],
  "examples": [
    [
      "Der Student lernt Deutsch.",
      "तो विद्यार्थी जर्मन शिकतो.",
      "डेर श्टुडेंट लेअर्न्ट डॉइच"
    ],
    [
      "Ich sehe den Studenten.",
      "मी त्या विद्यार्थ्याला पाहतो.",
      "इख झेए डेन श्टुडेंटन"
    ],
    [
      "Ich helfe dem Studenten.",
      "मी त्या विद्यार्थ्याला मदत करतो.",
      "इख हेल्फे डेम श्टुडेंटन"
    ],
    [
      "Das Buch des Studenten ist interessant.",
      "त्या विद्यार्थ्याचे पुस्तक मनोरंजक आहे.",
      "दास बूख डेस श्टुडेंटन इस्त इंटरेसांट"
    ],
    [
      "Der Junge spielt Fußball.",
      "तो मुलगा फुटबॉल खेळतो.",
      "डेर युंगे श्पील्ट फूसबॉल"
    ],
    [
      "Ich kenne den Jungen.",
      "मी त्या मुलाला ओळखतो.",
      "इख केने डेन युंगन"
    ],
    [
      "Die Frau spricht mit dem Kollegen.",
      "ती त्या सहकाऱ्याशी बोलते.",
      "डी फ्राउ श्प्रिख्ट मिट डेम कोलेगन"
    ],
    [
      "Der Name des Herrn ist Müller.",
      "त्या गृहस्थांचे नाव म्युलर आहे.",
      "डेर नामे डेस हेर्न इस्त म्युलर"
    ]
  ],
  "quiz": [
    {
      "q": "N-Deklination प्रामुख्याने कोणत्या nouns मध्ये?",
      "options": [
        "Masculine",
        "Feminine",
        "Neuter"
      ],
      "a": 0,
      "why": "N-Deklination प्रामुख्याने masculine nouns मध्ये असते."
    },
    {
      "q": "Nominativ मध्ये योग्य रूप?",
      "options": [
        "der Student",
        "der Studenten",
        "dem Student"
      ],
      "a": 0,
      "why": "Nominativ मध्ये मूळ रूप Student."
    },
    {
      "q": "Akkusativ: Ich sehe ___ Studenten.",
      "options": [
        "den",
        "dem",
        "der"
      ],
      "a": 0,
      "why": "Akkusativ masculine article den."
    },
    {
      "q": "Dativ: Ich helfe ___ Studenten.",
      "options": [
        "dem",
        "den",
        "der"
      ],
      "a": 0,
      "why": "Helfen + Dativ: dem Studenten."
    },
    {
      "q": "Genitiv: das Buch ___ Studenten.",
      "options": [
        "des",
        "dem",
        "den"
      ],
      "a": 0,
      "why": "Genitiv masculine: des Studenten."
    },
    {
      "q": "N-Deklination मधील योग्य plural?",
      "options": [
        "die Studenten",
        "die Student",
        "die Studentens"
      ],
      "a": 0,
      "why": "Plural: die Studenten."
    },
    {
      "q": "der Herr चे Akkusativ रूप?",
      "options": [
        "den Herrn",
        "den Herr",
        "dem Herr"
      ],
      "a": 0,
      "why": "Herr चे रूप den Herrn."
    },
    {
      "q": "N-Deklination मधील कोणता noun?",
      "options": [
        "der Junge",
        "das Auto",
        "die Lampe"
      ],
      "a": 0,
      "why": "Junge हा N-Deklination noun आहे."
    },
    {
      "q": "der Name चे Genitiv रूप?",
      "options": [
        "des Namens",
        "des Namen",
        "dem Name"
      ],
      "a": 0,
      "why": "Name चे Genitiv रूप des Namens."
    },
    {
      "q": "Ich spreche mit ___ Kollegen.",
      "options": [
        "dem",
        "den",
        "der"
      ],
      "a": 0,
      "why": "Mit + Dativ: dem Kollegen."
    }
  ]
},
{
  "id": "b1-partizip-adjectives",
  "title": "B1.7 – Partizip I & II als Adjektive",
  "intro": "Partizip I आणि Partizip II यांचा adjective म्हणून वापर करून व्यक्ती किंवा वस्तूचे वर्णन करता येते. त्यामुळे वाक्य अधिक माहितीपूर्ण बनते.",
  "rules": [
    "Partizip I ची रचना: Infinitiv + d. उदाहरण: lachen → lachend.",
    "Partizip I चालू असलेली कृती किंवा active meaning दाखवते.",
    "Der lachende Mann = हसणारा माणूस.",
    "Partizip II पूर्ण झालेली कृती किंवा passive meaning दाखवू शकते.",
    "Das geschriebene Wort = लिहिलेला शब्द.",
    "Adjective म्हणून वापरल्यास Partizip ला adjective endings लागतात.",
    "Definite article नंतर: der lesende Student, die geschriebene Nachricht.",
    "Partizip I आणि II चा अर्थ संदर्भानुसार समजून घ्यावा."
  ],
  "examples": [
    [
      "Der lachende Mann ist mein Vater.",
      "हसणारा माणूस माझे वडील आहेत.",
      "डेर लाखेंडे मान इस्त माइन फाटर"
    ],
    [
      "Das spielende Kind ist glücklich.",
      "खेळणारे मूल आनंदी आहे.",
      "दास श्पीलेंडे किंट इस्त ग्ल्यूक्लिश"
    ],
    [
      "Die wartenden Menschen sind müde.",
      "वाट पाहणारे लोक थकले आहेत.",
      "डी वार्टेंडन मेंशन झिंट म्यूडे"
    ],
    [
      "Der lesende Student sitzt hier.",
      "वाचणारा विद्यार्थी इथे बसला आहे.",
      "डेर लेझेंडे श्टुडेंट झित्स्ट हीअर"
    ],
    [
      "Das geschriebene Wort ist richtig.",
      "लिहिलेला शब्द बरोबर आहे.",
      "दास गेश्रीबेने वॉर्ट इस्त रिख्टिश"
    ],
    [
      "Die geöffnete Tür ist alt.",
      "उघडलेला दरवाजा जुना आहे.",
      "डी गेओफनेटे ट्युअर इस्त आल्ट"
    ],
    [
      "Der gekaufte Computer ist teuer.",
      "खरेदी केलेला कॉम्प्युटर महाग आहे.",
      "डेर गेकाउफ्टे कॉम्प्युटर इस्त टॉयअर"
    ],
    [
      "Die singenden Kinder sind laut.",
      "गाणारी मुले मोठ्याने आवाज करतात.",
      "डी झिंगेंडन किंडर झिंट लाउट"
    ]
  ],
  "quiz": [
    {
      "q": "Partizip I ची रचना?",
      "options": [
        "Infinitiv + d",
        "ge + t नेहमी",
        "haben + infinitive"
      ],
      "a": 0,
      "why": "Lachen → lachend."
    },
    {
      "q": "Partizip I सामान्यतः काय दाखवते?",
      "options": [
        "चालू कृती",
        "पूर्ण झालेली कृतीच",
        "भविष्यकाळ"
      ],
      "a": 0,
      "why": "Partizip I active किंवा चालू कृती दाखवते."
    },
    {
      "q": "Lachen चे Partizip I?",
      "options": [
        "lachend",
        "gelacht",
        "lacht"
      ],
      "a": 0,
      "why": "Lachen + d = lachend."
    },
    {
      "q": "Partizip II कशासाठी वापरतात?",
      "options": [
        "पूर्ण झालेली कृती किंवा passive अर्थ",
        "फक्त प्रश्न",
        "फक्त भविष्य"
      ],
      "a": 0,
      "why": "Partizip II पूर्ण कृती किंवा passive meaning दाखवू शकते."
    },
    {
      "q": "Geschrieben कोणत्या verb चे Partizip II?",
      "options": [
        "schreiben",
        "schwimmen",
        "schlafen"
      ],
      "a": 0,
      "why": "Schreiben → geschrieben."
    },
    {
      "q": "Der ___ Mann. (lachen)",
      "options": [
        "lachende",
        "lachender",
        "gelacht"
      ],
      "a": 0,
      "why": "Definite article नंतर lachende."
    },
    {
      "q": "Die ___ Tür. (öffnen)",
      "options": [
        "geöffnete",
        "öffnende",
        "geöffnet"
      ],
      "a": 0,
      "why": "Partizip II adjective: die geöffnete Tür."
    },
    {
      "q": "Spielend कोणत्या प्रकारचे Partizip?",
      "options": [
        "Partizip I",
        "Partizip II",
        "Perfekt"
      ],
      "a": 0,
      "why": "Spielen → spielend."
    },
    {
      "q": "Gekauft कोणत्या प्रकारचे Partizip?",
      "options": [
        "Partizip II",
        "Partizip I",
        "Infinitiv"
      ],
      "a": 0,
      "why": "Kaufen → gekauft."
    },
    {
      "q": "Adjective म्हणून वापरल्यास Partizip ला काय लागू होते?",
      "options": [
        "Adjective endings",
        "फक्त plural",
        "काहीच नाही"
      ],
      "a": 0,
      "why": "Article, gender आणि case नुसार ending बदलते."
    }
  ]
},
{
  "id": "b1-futur-tenses",
  "title": "B1.8 – Futur I & Futur II",
  "intro": "Futur I भविष्यातील कृती, अंदाज किंवा हेतू दाखवते. Futur II भविष्यातील एखाद्या वेळेपर्यंत कृती पूर्ण झालेली असेल हे सांगते.",
  "rules": [
    "Futur I ची रचना: werden + Infinitiv.",
    "Ich werde lernen = मी शिकेन.",
    "Futur I अंदाजासाठीही वापरतात: Er wird zu Hause sein.",
    "Futur II ची रचना: werden + Partizip II + haben/sein.",
    "Bis morgen werde ich die Arbeit beendet haben = उद्यापर्यंत मी काम पूर्ण केलेले असेल.",
    "Perfekt प्रमाणे haben किंवा sein योग्य निवडावे.",
    "Futur II भविष्यातील पूर्ण झालेली कृती किंवा भूतकाळाबद्दल अंदाज व्यक्त करू शकते.",
    "werden चे रूप subject नुसार बदलते."
  ],
  "examples": [
    [
      "Ich werde morgen lernen.",
      "मी उद्या अभ्यास करेन.",
      "इख वेअर्डे मॉर्गन लेअर्नेन"
    ],
    [
      "Sie wird bald kommen.",
      "ती लवकरच येईल.",
      "झी विर्ट बाल्ट कोमेन"
    ],
    [
      "Wir werden in Deutschland studieren.",
      "आम्ही जर्मनीमध्ये शिकू.",
      "वीअर वेअर्डेन इन डॉइचलांट श्टुडिरेन"
    ],
    [
      "Er wird jetzt zu Hause sein.",
      "तो आता घरी असावा.",
      "एअर विर्ट येट्स्ट त्सू हाउझे झाइन"
    ],
    [
      "Bis Freitag werde ich das Buch gelesen haben.",
      "शुक्रवारपर्यंत मी पुस्तक वाचून पूर्ण केलेले असेल.",
      "बिस फ्रायटाक वेअर्डे इख दास बूख गेलेझन हाबेन"
    ],
    [
      "Sie wird die Prüfung bestanden haben.",
      "तिने परीक्षा पास केलेली असेल.",
      "झी विर्ट डी प्र्यूफुंग बेश्टांडन हाबेन"
    ],
    [
      "Wir werden angekommen sein.",
      "आम्ही पोहोचलेलो असू.",
      "वीअर वेअर्डेन आन्गेकोमेन झाइन"
    ],
    [
      "Bis morgen wirst du die Aufgabe erledigt haben.",
      "उद्यापर्यंत तू काम पूर्ण केलेले असेल.",
      "बिस मॉर्गन विर्स्ट डू डी आउफगाबे एरलेडिग्ट हाबेन"
    ]
  ],
  "quiz": [
    {
      "q": "Futur I ची रचना?",
      "options": [
        "werden + Infinitiv",
        "haben + Partizip II",
        "sein + adjective"
      ],
      "a": 0,
      "why": "Futur I = werden + Infinitiv."
    },
    {
      "q": "Futur II ची रचना?",
      "options": [
        "werden + Partizip II + haben/sein",
        "werden + noun",
        "hatte + infinitive"
      ],
      "a": 0,
      "why": "Futur II मध्ये Partizip II आणि haben/sein येते."
    },
    {
      "q": "Ich ___ morgen lernen.",
      "options": [
        "werde",
        "wird",
        "werden"
      ],
      "a": 0,
      "why": "Ich सोबत werde."
    },
    {
      "q": "Er ___ bald kommen.",
      "options": [
        "wird",
        "werde",
        "werden"
      ],
      "a": 0,
      "why": "Er सोबत wird."
    },
    {
      "q": "Futur I कशासाठी वापरतात?",
      "options": [
        "भविष्य आणि अंदाज",
        "फक्त भूतकाळ",
        "फक्त आज्ञा"
      ],
      "a": 0,
      "why": "भविष्यातील कृती किंवा अंदाज."
    },
    {
      "q": "Futur II मध्ये Partizip II कुठे?",
      "options": [
        "haben/sein च्या आधी",
        "सुरुवातीला",
        "subject आधी"
      ],
      "a": 0,
      "why": "Partizip II नंतर haben/sein येते."
    },
    {
      "q": "Ich werde das Buch gelesen ___.",
      "options": [
        "haben",
        "werden",
        "bin"
      ],
      "a": 0,
      "why": "Lesen सोबत Futur II मध्ये haben."
    },
    {
      "q": "Wir werden angekommen ___.",
      "options": [
        "sein",
        "haben",
        "werden"
      ],
      "a": 0,
      "why": "Ankommen सोबत sein."
    },
    {
      "q": "Bis morgen म्हणजे?",
      "options": [
        "उद्यापर्यंत",
        "कालपर्यंत",
        "आत्ताच"
      ],
      "a": 0,
      "why": "Bis morgen = by tomorrow."
    },
    {
      "q": "Futur II कोणती कल्पना दाखवते?",
      "options": [
        "भविष्यात पूर्ण झालेली कृती",
        "सध्या सुरू कृती",
        "आज्ञा"
      ],
      "a": 0,
      "why": "Future deadline पर्यंत पूर्ण झालेली कृती."
    }
  ]
},
{
  "id": "b1-obwohl-trotzdem-waehrend",
  "title": "B1.9 – Obwohl, Trotzdem & Während",
  "intro": "हे शब्द दोन कल्पनांमधील विरोध किंवा एकाच वेळी घडणाऱ्या घटना दाखवतात. योग्य शब्द आणि word order समजणे महत्त्वाचे आहे.",
  "rules": [
    "obwohl म्हणजे जरी/असे असूनही. हे subordinate clause तयार करते.",
    "obwohl clause मध्ये conjugated verb शेवटी येतो.",
    "trotzdem म्हणजे तरीसुद्धा. हे adverb आहे; यानंतर verb लगेच येतो.",
    "Obwohl es regnet, gehe ich spazieren.",
    "Es regnet. Trotzdem gehe ich spazieren.",
    "während म्हणजे दरम्यान किंवा जेव्हा; temporal subordinate clause मध्ये verb शेवटी येतो.",
    "Während ich lerne, hört mein Bruder Musik.",
    "obwohl आणि trotzdem यांचा अर्थ जवळचा असला तरी sentence structure वेगळा आहे."
  ],
  "examples": [
    [
      "Obwohl ich müde bin, lerne ich Deutsch.",
      "मी थकलो असलो तरी जर्मन शिकतो.",
      "ओबवोल इख म्यूडे बिन लेअर्ने इख डॉइच"
    ],
    [
      "Es regnet. Trotzdem gehen wir spazieren.",
      "पाऊस पडतोय. तरीही आम्ही फिरायला जातो.",
      "एस रेग्नेट ट्रोट्सडेम गेहेन वीअर श्पात्सीरेन"
    ],
    [
      "Obwohl er krank ist, arbeitet er.",
      "तो आजारी असूनही काम करतो.",
      "ओबवोल एअर क्रांक इस्त आर्बायटेट एअर"
    ],
    [
      "Sie hat wenig Zeit. Trotzdem hilft sie mir.",
      "तिच्याकडे कमी वेळ आहे. तरीही ती मला मदत करते.",
      "झी हाट वेनिश त्साइट ट्रोट्सडेम हिल्फ्ट झी मीर"
    ],
    [
      "Während ich koche, hört er Musik.",
      "मी स्वयंपाक करत असताना तो संगीत ऐकतो.",
      "वेअरेंड इख कोखे ह्योअर्ट एअर मुझीक"
    ],
    [
      "Während die Kinder spielen, liest die Mutter.",
      "मुले खेळत असताना आई वाचते.",
      "वेअरेंड डी किंडर श्पीलेन लीस्ट डी मुटर"
    ],
    [
      "Obwohl das Auto alt ist, funktioniert es gut.",
      "कार जुनी असूनही ती चांगली चालते.",
      "ओबवोल दास आउटो आल्ट इस्त फुंकत्सियोनिएर्ट एस गूट"
    ],
    [
      "Ich bin müde. Trotzdem mache ich meine Hausaufgaben.",
      "मी थकलो आहे. तरीही गृहपाठ करतो.",
      "इख बिन म्यूडे ट्रोट्सडेम माखे इख माइने हाउसआउफगाबेन"
    ]
  ],
  "quiz": [
    {
      "q": "Obwohl चा अर्थ?",
      "options": [
        "जरी",
        "म्हणून",
        "आधी"
      ],
      "a": 0,
      "why": "Obwohl = although."
    },
    {
      "q": "Obwohl clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "दुसऱ्या स्थानी",
        "सुरुवातीला"
      ],
      "a": 0,
      "why": "Obwohl subordinate clause मध्ये verb शेवटी."
    },
    {
      "q": "Trotzdem चा अर्थ?",
      "options": [
        "तरीसुद्धा",
        "कारण",
        "जेव्हा"
      ],
      "a": 0,
      "why": "Trotzdem = nevertheless."
    },
    {
      "q": "Trotzdem नंतर सामान्यतः काय येते?",
      "options": [
        "Verb",
        "Article",
        "Partizip II नेहमी"
      ],
      "a": 0,
      "why": "Trotzdem नंतर verb second position मध्ये येतो."
    },
    {
      "q": "Während चा अर्थ?",
      "options": [
        "दरम्यान/जेव्हा",
        "मुळे",
        "पण"
      ],
      "a": 0,
      "why": "Während = while/during."
    },
    {
      "q": "योग्य वाक्य कोणते?",
      "options": [
        "Obwohl ich müde bin, lerne ich.",
        "Obwohl ich bin müde, lerne ich.",
        "Obwohl müde ich bin, lerne ich."
      ],
      "a": 0,
      "why": "Obwohl clause मध्ये bin शेवटी."
    },
    {
      "q": "Es regnet. ___ gehe ich raus.",
      "options": [
        "Trotzdem",
        "Obwohl",
        "Weil"
      ],
      "a": 0,
      "why": "Trotzdem स्वतंत्र main clause मध्ये वापरतात."
    },
    {
      "q": "Während ich lerne, ___ mein Bruder Musik.",
      "options": [
        "hört",
        "hören",
        "hörst"
      ],
      "a": 0,
      "why": "Main clause मध्ये hört दुसऱ्या स्थानी."
    },
    {
      "q": "Obwohl आणि trotzdem यांच्यात फरक?",
      "options": [
        "Sentence structure वेगळी",
        "दोन्ही नेहमी verb शेवटी ठेवतात",
        "दोन्ही फक्त प्रश्न आहेत"
      ],
      "a": 0,
      "why": "Obwohl subordinate clause, trotzdem main clause."
    },
    {
      "q": "Although साठी German शब्द?",
      "options": [
        "obwohl",
        "trotzdem",
        "während"
      ],
      "a": 0,
      "why": "Although = obwohl."
    }
  ]
},
{
  "id": "b1-damit-um-zu",
  "title": "B1.10 – Damit & Um...zu",
  "intro": "एखादी कृती कोणत्या उद्देशाने केली जाते हे सांगण्यासाठी damit आणि um...zu वापरतात. दोन्हीचा अर्थ 'करण्यासाठी' असा होऊ शकतो.",
  "rules": [
    "um...zu चा वापर सामान्यतः दोन्ही clauses मध्ये subject समान असताना करतात.",
    "Ich lerne Deutsch, um in Deutschland zu studieren.",
    "dass/um...zu मध्ये infinitive clause च्या शेवटी zu + infinitive येते.",
    "damit वापरून वेगळा subject असला तरी उद्देश सांगता येतो.",
    "Ich helfe dir, damit du die Aufgabe verstehst.",
    "damit clause मध्ये conjugated verb शेवटी येतो.",
    "Separable verbs मध्ये zu मधे येते: aufzuräumen, einzukaufen.",
    "damit आणि um...zu वापरताना कोण कृती करतो हे तपासा."
  ],
  "examples": [
    [
      "Ich lerne Deutsch, um in Deutschland zu studieren.",
      "जर्मनीमध्ये शिकण्यासाठी मी जर्मन शिकतो.",
      "इख लेअर्ने डॉइच उम इन डॉइचलांट त्सू श्टुडिरेन"
    ],
    [
      "Sie spart Geld, um ein Auto zu kaufen.",
      "कार खरेदी करण्यासाठी ती पैसे वाचवते.",
      "झी श्पार्ट गेल्ट उम आइन आउटो त्सू काउफेन"
    ],
    [
      "Ich gehe früh schlafen, um morgen fit zu sein.",
      "उद्या ताजेतवाने राहण्यासाठी मी लवकर झोपतो.",
      "इख गेहे फ्र्यू श्लाफेन उम मॉर्गन फिट त्सू झाइन"
    ],
    [
      "Ich helfe dir, damit du die Aufgabe verstehst.",
      "तुला काम समजावे म्हणून मी मदत करतो.",
      "इख हेल्फे दीअर दामिट डू डी आउफगाबे फेरश्टेस्ट"
    ],
    [
      "Die Mutter spricht langsam, damit das Kind sie versteht.",
      "मुलाला समजावे म्हणून आई हळू बोलते.",
      "डी मुटर श्प्रिख्ट लांगझाम दामिट दास किंट झी फेरश्टेट"
    ],
    [
      "Er arbeitet viel, um Geld zu verdienen.",
      "पैसे कमावण्यासाठी तो खूप काम करतो.",
      "एअर आर्बायटेट फील उम गेल्ट त्सू फेरडीनन"
    ],
    [
      "Ich schreibe es auf, damit ich es nicht vergesse.",
      "मी ते लिहून ठेवतो, जेणेकरून विसरणार नाही.",
      "इख श्रायबे एस आउफ दामिट इख एस निश्ट फेरगेसे"
    ],
    [
      "Wir fahren früh los, damit wir pünktlich ankommen.",
      "वेळेवर पोहोचण्यासाठी आम्ही लवकर निघतो.",
      "वीअर फारन फ्र्यू लोस दामिट वीअर प्यून्टलिश आन्कोमेन"
    ]
  ],
  "quiz": [
    {
      "q": "um...zu चा उपयोग कशासाठी?",
      "options": [
        "उद्देश सांगण्यासाठी",
        "भूतकाळ सांगण्यासाठी",
        "तुलना करण्यासाठी"
      ],
      "a": 0,
      "why": "um...zu purpose दाखवते."
    },
    {
      "q": "um...zu सामान्यतः कधी वापरतात?",
      "options": [
        "दोन्ही clauses चा subject समान असताना",
        "दोन्ही subject वेगळे असताना नेहमी",
        "फक्त प्रश्नात"
      ],
      "a": 0,
      "why": "Same subject असल्यास um...zu योग्य."
    },
    {
      "q": "damit कधी वापरू शकतो?",
      "options": [
        "Subject वेगळे असतानाही",
        "फक्त subject समान असेल तेव्हा",
        "फक्त भूतकाळात"
      ],
      "a": 0,
      "why": "damit वेगळ्या subject सोबत वापरता येते."
    },
    {
      "q": "damit clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "दुसऱ्या स्थानी",
        "सुरुवातीला"
      ],
      "a": 0,
      "why": "damit subordinate clause तयार करते."
    },
    {
      "q": "Ich lerne, um Deutsch ___ sprechen.",
      "options": [
        "zu",
        "bin",
        "habe"
      ],
      "a": 0,
      "why": "um + zu + infinitive."
    },
    {
      "q": "'जेणेकरून' यासाठी कोणता शब्द?",
      "options": [
        "damit",
        "aber",
        "denn"
      ],
      "a": 0,
      "why": "damit = so that."
    },
    {
      "q": "Ich helfe dir, damit du ___ .",
      "options": [
        "lernst",
        "du lernst",
        "lernen"
      ],
      "a": 0,
      "why": "damit clause मध्ये lernst शेवटी."
    },
    {
      "q": "Einkaufen मध्ये zu कुठे येते?",
      "options": [
        "einzukaufen",
        "zu einkaufen",
        "einkaufen zu"
      ],
      "a": 0,
      "why": "Separable verb मध्ये zu prefix आणि verb मध्ये."
    },
    {
      "q": "उद्देश दाखवणारे वाक्य कोणते?",
      "options": [
        "Ich spare, um ein Auto zu kaufen.",
        "Ich bin gestern müde.",
        "Das Auto ist rot."
      ],
      "a": 0,
      "why": "um ein Auto zu kaufen उद्देश दाखवते."
    },
    {
      "q": "damit आणि um...zu दोन्ही काय दाखवतात?",
      "options": [
        "उद्देश",
        "फक्त वेळ",
        "फक्त कारण"
      ],
      "a": 0,
      "why": "दोन्ही purpose व्यक्त करतात."
    }
  ]
},
{
  "id": "b1-genitiv-prepositions",
  "title": "B1.11 – Genitiv Präpositionen",
  "intro": "काही German prepositions नंतर Genitiv case वापरतात. या lesson मध्ये कारण, विरोध, वेळ आणि मालकी दाखवणाऱ्या prepositions शिकू.",
  "rules": [
    "wegen = मुळे. Formal German मध्ये wegen + Genitiv वापरतात.",
    "trotz = असूनही. उदाहरण: trotz des Regens.",
    "während = दरम्यान. उदाहरण: während des Unterrichts.",
    "innerhalb = आतल्या कालावधीत किंवा मर्यादेत.",
    "außerhalb = बाहेर किंवा मर्यादेबाहेर.",
    "Masculine आणि neuter Genitiv मध्ये des + noun ending -s/-es येते.",
    "Feminine आणि plural Genitiv मध्ये der वापरतात.",
    "रोजच्या बोलण्यात काही ठिकाणी Dativ ऐकायला मिळतो; परीक्षेसाठी standard Genitiv लक्षात ठेवा."
  ],
  "examples": [
    [
      "Wegen des Regens bleiben wir zu Hause.",
      "पावसामुळे आम्ही घरी राहतो.",
      "वेगन डेस रेगन्स ब्लाइबेन वीअर त्सू हाउझे"
    ],
    [
      "Trotz des schlechten Wetters gehen wir spazieren.",
      "खराब हवामान असूनही आम्ही फिरायला जातो.",
      "ट्रोट्स डेस श्लेख्टन वेटर्स गेहेन वीअर श्पात्सीरेन"
    ],
    [
      "Während des Unterrichts ist das Handy aus.",
      "वर्गादरम्यान मोबाईल बंद असतो.",
      "वेअरेंड डेस उन्टररिख्ट्स इस्त दास हेंडी आउस"
    ],
    [
      "Innerhalb eines Monats muss ich die Arbeit beenden.",
      "एका महिन्याच्या आत मला काम पूर्ण करावे लागेल.",
      "इनरहाल्ब आयनेस मोनाट्स मुस इख डी आर्बाइट बेएंडन"
    ],
    [
      "Außerhalb der Stadt ist es ruhig.",
      "शहराबाहेर शांतता आहे.",
      "आउस्सरहाल्ब देर श्टाट इस्त एस रूइश"
    ],
    [
      "Wegen meiner Prüfung kann ich nicht kommen.",
      "माझ्या परीक्षेमुळे मी येऊ शकत नाही.",
      "वेगन माइनर प्र्यूफुंग कान इख निश्ट कोमेन"
    ],
    [
      "Trotz seiner Krankheit arbeitet er.",
      "त्याच्या आजारपणानंतरही तो काम करतो.",
      "ट्रोट्स झाइनर क्रांकहाइट आर्बायटेट एअर"
    ],
    [
      "Während der Ferien besuchen wir unsere Familie.",
      "सुट्ट्यांदरम्यान आम्ही आमच्या कुटुंबाला भेटतो.",
      "वेअरेंड देर फेरीन बेझूखन वीअर उनझरे फामिलिए"
    ]
  ],
  "quiz": [
    {
      "q": "wegen चा अर्थ?",
      "options": [
        "मुळे",
        "दरम्यान",
        "बाहेर"
      ],
      "a": 0,
      "why": "wegen = because of."
    },
    {
      "q": "trotz चा अर्थ?",
      "options": [
        "असूनही",
        "आधी",
        "साठी"
      ],
      "a": 0,
      "why": "trotz = despite."
    },
    {
      "q": "während चा अर्थ?",
      "options": [
        "दरम्यान",
        "मुळे",
        "नंतर"
      ],
      "a": 0,
      "why": "während = during."
    },
    {
      "q": "wegen ___ Regens.",
      "options": [
        "des",
        "dem",
        "den"
      ],
      "a": 0,
      "why": "Regen masculine Genitiv: des Regens."
    },
    {
      "q": "während ___ Ferien.",
      "options": [
        "der",
        "des",
        "dem"
      ],
      "a": 0,
      "why": "Ferien plural Genitiv: der Ferien."
    },
    {
      "q": "innerhalb म्हणजे?",
      "options": [
        "आतल्या मर्यादेत",
        "बाहेर",
        "असूनही"
      ],
      "a": 0,
      "why": "innerhalb = within."
    },
    {
      "q": "außerhalb म्हणजे?",
      "options": [
        "बाहेर",
        "दरम्यान",
        "मुळे"
      ],
      "a": 0,
      "why": "außerhalb = outside."
    },
    {
      "q": "trotz ___ Krankheit.",
      "options": [
        "der",
        "des",
        "dem"
      ],
      "a": 0,
      "why": "Krankheit feminine Genitiv: der Krankheit."
    },
    {
      "q": "Genitiv masculine/neuter मध्ये कोणता article?",
      "options": [
        "des",
        "der",
        "dem"
      ],
      "a": 0,
      "why": "Masculine आणि neuter Genitiv: des."
    },
    {
      "q": "योग्य वाक्य कोणते?",
      "options": [
        "Wegen des Wetters bleibe ich hier.",
        "Wegen dem Wetter bleibe ich hier.",
        "Wegen den Wetter bleibe ich hier."
      ],
      "a": 0,
      "why": "Standard written German मध्ये wegen + Genitiv."
    }
  ]
},
{
  "id": "b1-prepositional-adverbs",
  "title": "B1.12 – Präpositionaladverbien",
  "intro": "darauf, damit, daran, worauf आणि womit हे शब्द preposition आणि da/wo यांच्या मदतीने तयार होतात. वस्तू किंवा कल्पनांबद्दल बोलताना ते खूप उपयोगी आहेत.",
  "rules": [
    "da + preposition वापरून आधी उल्लेख केलेल्या वस्तू किंवा गोष्टीचा संदर्भ देतात.",
    "darauf = त्यावर किंवा त्याची वाट पाहणे; daran = त्याबद्दल/त्याची आठवण.",
    "वस्तूंसाठी preposition आधी da- वापरतात; व्यक्तींसाठी सामान्यतः preposition + pronoun वापरतात.",
    "दोन स्वर एकत्र आल्यास मध्ये r येतो: darauf, daran, darüber.",
    "प्रश्न विचारताना wo + preposition वापरतात: worauf, woran, womit.",
    "व्यक्तीबद्दल विचारताना: Auf wen? Mit wem? An wen?",
    "Ich freue mich darauf = मी त्यासाठी उत्सुक आहे.",
    "प्रत्येक verb सोबत कोणती preposition येते हे शिकणे आवश्यक आहे."
  ],
  "examples": [
    [
      "Ich freue mich darauf.",
      "मी त्यासाठी उत्सुक आहे.",
      "इख फ्रॉए मिख दाराउफ"
    ],
    [
      "Worauf wartest du?",
      "तू कशाची वाट पाहतोस?",
      "वोराउफ वार्टेस्ट डू"
    ],
    [
      "Ich denke daran.",
      "मी त्याबद्दल विचार करतो.",
      "इख डेंके दारान"
    ],
    [
      "Woran denkst du?",
      "तू कशाबद्दल विचार करतोस?",
      "वोरान डेंक्स्ट डू"
    ],
    [
      "Er interessiert sich dafür.",
      "त्याला त्यात रस आहे.",
      "एअर इंटरेसिएर्ट झिश दाफ्युअर"
    ],
    [
      "Wofür interessierst du dich?",
      "तुला कशात रस आहे?",
      "वोफ्युअर इंटरेसिएर्स्ट डू डिश"
    ],
    [
      "Ich spreche darüber.",
      "मी त्याबद्दल बोलतो.",
      "इख श्प्रेखे डार्यूबर"
    ],
    [
      "Womit schreibst du?",
      "तू कशाने लिहितोस?",
      "वोमिट श्रायब्स्ट डू"
    ]
  ],
  "quiz": [
    {
      "q": "Worauf हा कोणत्या प्रकारचा शब्द?",
      "options": [
        "प्रश्नार्थक Präpositionaladverb",
        "Article",
        "Verb"
      ],
      "a": 0,
      "why": "Wo + auf = worauf."
    },
    {
      "q": "darauf म्हणजे?",
      "options": [
        "त्यावर/त्यासाठी",
        "त्याच्यासोबत",
        "काल"
      ],
      "a": 0,
      "why": "darauf = on it / about it, संदर्भानुसार."
    },
    {
      "q": "Woran denkst du? म्हणजे?",
      "options": [
        "तू कशाबद्दल विचार करतोस?",
        "तू कुठे जातोस?",
        "तू कोणाला पाहतोस?"
      ],
      "a": 0,
      "why": "woran = about what."
    },
    {
      "q": "da + auf याचे रूप?",
      "options": [
        "darauf",
        "daauf",
        "dauf"
      ],
      "a": 0,
      "why": "स्वरांमध्ये r येतो."
    },
    {
      "q": "व्यक्तीबद्दल 'कोणाची वाट पाहतोस?' कसे विचाराल?",
      "options": [
        "Auf wen wartest du?",
        "Worauf wartest du?",
        "Damit wartest du?"
      ],
      "a": 0,
      "why": "व्यक्तीसाठी auf wen."
    },
    {
      "q": "Womit म्हणजे?",
      "options": [
        "कशाने/कशासोबत",
        "कुठे",
        "कधी"
      ],
      "a": 0,
      "why": "womit = with what."
    },
    {
      "q": "Ich denke ___ . (an die Prüfung)",
      "options": [
        "daran",
        "darauf",
        "damit"
      ],
      "a": 0,
      "why": "denken an → daran."
    },
    {
      "q": "Wofür चा अर्थ?",
      "options": [
        "कशासाठी",
        "कुठे",
        "कशामुळे"
      ],
      "a": 0,
      "why": "wofür = for what."
    },
    {
      "q": "Mit wem spricht er? हा प्रश्न कोणाबद्दल आहे?",
      "options": [
        "व्यक्ती",
        "वस्तू",
        "वेळ"
      ],
      "a": 0,
      "why": "Mit wem व्यक्तीसाठी वापरतात."
    },
    {
      "q": "Ich freue mich ___ .",
      "options": [
        "darauf",
        "worauf",
        "woran"
      ],
      "a": 0,
      "why": "sich freuen auf → darauf."
    }
  ]
},
{
  "id": "b1-nomen-verb",
  "title": "B1.13 – Nomen-Verb-Verbindungen",
  "intro": "German मध्ये काही nouns आणि verbs एकत्र ठरावीक अर्थ देतात. अशा जोड्यांना Nomen-Verb-Verbindungen म्हणतात. Formal writing आणि परीक्षांमध्ये त्यांचा उपयोग होतो.",
  "rules": [
    "eine Entscheidung treffen = निर्णय घेणे.",
    "einen Antrag stellen = अर्ज सादर करणे.",
    "Angst haben vor + Dativ = कशाची भीती वाटणे.",
    "Interesse haben an + Dativ = कशात रस असणे.",
    "eine Frage stellen = प्रश्न विचारणे.",
    "Rücksicht nehmen auf + Akkusativ = विचार/काळजी घेणे.",
    "zur Verfügung stehen = उपलब्ध असणे.",
    "शब्दशः भाषांतर करण्याऐवजी पूर्ण phrase एकत्र लक्षात ठेवा."
  ],
  "examples": [
    [
      "Ich muss eine Entscheidung treffen.",
      "मला एक निर्णय घ्यावा लागेल.",
      "इख मुस आयने एंटशायडुंग ट्रेफेन"
    ],
    [
      "Sie stellt einen Antrag.",
      "ती अर्ज सादर करते.",
      "झी श्टेल्ट आयनन आन्ट्राक"
    ],
    [
      "Ich habe Angst vor Hunden.",
      "मला कुत्र्यांची भीती वाटते.",
      "इख हाबे आंग्स्ट फोर हुंडन"
    ],
    [
      "Er hat Interesse an Musik.",
      "त्याला संगीतामध्ये रस आहे.",
      "एअर हाट इंटरेसे आन मुझीक"
    ],
    [
      "Der Student stellt eine Frage.",
      "विद्यार्थी एक प्रश्न विचारतो.",
      "डेर श्टुडेंट श्टेल्ट आयने फ्रागे"
    ],
    [
      "Bitte nehmen Sie Rücksicht auf andere.",
      "कृपया इतरांचा विचार करा.",
      "बिटे नेमेन झी र्यूकझिख्ट आउफ आंडरे"
    ],
    [
      "Der Raum steht uns zur Verfügung.",
      "ती खोली आमच्यासाठी उपलब्ध आहे.",
      "डेर राउम श्टेट उन्स त्सुर फेरफ्यूगुंग"
    ],
    [
      "Wir nehmen an einem Kurs teil.",
      "आम्ही एका कोर्समध्ये भाग घेतो.",
      "वीअर नेमेन आन आयनेम कुर्स टाइल"
    ]
  ],
  "quiz": [
    {
      "q": "eine Entscheidung ___ म्हणजे निर्णय घेणे.",
      "options": [
        "treffen",
        "machen",
        "geben"
      ],
      "a": 0,
      "why": "योग्य phrase: eine Entscheidung treffen."
    },
    {
      "q": "अर्ज सादर करणे?",
      "options": [
        "einen Antrag stellen",
        "Angst haben",
        "Frage nehmen"
      ],
      "a": 0,
      "why": "einen Antrag stellen."
    },
    {
      "q": "Angst haben vor नंतर कोणती case?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Genitiv"
      ],
      "a": 0,
      "why": "vor + Dativ येथे वापरले आहे."
    },
    {
      "q": "Interesse haben ___ Musik.",
      "options": [
        "an",
        "auf",
        "für"
      ],
      "a": 0,
      "why": "Interesse haben an."
    },
    {
      "q": "प्रश्न विचारणे म्हणजे?",
      "options": [
        "eine Frage stellen",
        "eine Frage treffen",
        "eine Frage nehmen"
      ],
      "a": 0,
      "why": "eine Frage stellen."
    },
    {
      "q": "Rücksicht nehmen ___ andere.",
      "options": [
        "auf",
        "mit",
        "von"
      ],
      "a": 0,
      "why": "Rücksicht nehmen auf + Akkusativ."
    },
    {
      "q": "zur Verfügung stehen म्हणजे?",
      "options": [
        "उपलब्ध असणे",
        "निर्णय घेणे",
        "भीती वाटणे"
      ],
      "a": 0,
      "why": "zur Verfügung stehen = be available."
    },
    {
      "q": "योग्य phrase कोणती?",
      "options": [
        "Interesse an Musik haben",
        "Interesse auf Musik haben",
        "Interesse mit Musik haben"
      ],
      "a": 0,
      "why": "Interesse an ही योग्य जोड आहे."
    },
    {
      "q": "eine Entscheidung treffen चा अर्थ?",
      "options": [
        "निर्णय घेणे",
        "प्रश्न विचारणे",
        "अर्ज भरणे"
      ],
      "a": 0,
      "why": "Entscheidung treffen = make a decision."
    },
    {
      "q": "Nomen-Verb-Verbindungen कशा शिकाव्यात?",
      "options": [
        "पूर्ण phrase म्हणून",
        "फक्त noun म्हणून",
        "फक्त article म्हणून"
      ],
      "a": 0,
      "why": "Verb आणि noun एकत्र लक्षात ठेवणे उपयोगी."
    }
  ]
},
{
  "id": "b1-two-part-conjunctions",
  "title": "B1.14 – Zweiteilige Konnektoren",
  "intro": "दोन भाग असलेले conjunctions दोन कल्पना किंवा पर्याय जोडतात. ते वाक्य अधिक स्पष्ट आणि प्रभावी बनवतात.",
  "rules": [
    "sowohl ... als auch = दोन्ही ... आणि.",
    "entweder ... oder = एकतर ... किंवा.",
    "weder ... noch = ना ... ना.",
    "nicht nur ... sondern auch = केवळ ... नाही तर ... सुद्धा.",
    "zwar ... aber = जरी ... पण.",
    "je ... desto/umso = जितके ... तितके.",
    "या जोड्यांमधील दोन्ही भाग योग्य ठिकाणी वापरणे महत्त्वाचे आहे.",
    "je ... desto मध्ये तुलनेचा अर्थ व्यक्त होतो."
  ],
  "examples": [
    [
      "Ich spreche sowohl Deutsch als auch Englisch.",
      "मी जर्मन आणि इंग्रजी दोन्ही बोलतो.",
      "इख श्प्रेखे झोवोल डॉइच आल्स आउख इंग्लिश"
    ],
    [
      "Entweder fahren wir mit dem Bus oder mit dem Zug.",
      "आम्ही एकतर बसने किंवा ट्रेनने जाऊ.",
      "एंटवेडर फारन वीअर मिट डेम बुस ओडर मिट डेम त्सूक"
    ],
    [
      "Er trinkt weder Kaffee noch Tee.",
      "तो ना कॉफी पितो ना चहा.",
      "एअर ट्रिंक्ट वेडर काफे नोख टे"
    ],
    [
      "Sie ist nicht nur klug, sondern auch freundlich.",
      "ती केवळ हुशार नाही तर मैत्रीपूर्णही आहे.",
      "झी इस्त निश्ट नूर क्लूक झोनडर्न आउख फ्रॉइंटलिश"
    ],
    [
      "Das Hotel ist zwar teuer, aber sehr schön.",
      "हॉटेल महाग आहे, पण खूप सुंदर आहे.",
      "दास होटेल इस्त त्वार टॉयअर आबेर झेअर श्योन"
    ],
    [
      "Je mehr du übst, desto besser wirst du.",
      "तू जितका जास्त सराव करशील तितका चांगला होशील.",
      "ये मेअर डू यूब्स्ट डेस्टो बेसर विर्स्ट डू"
    ],
    [
      "Sowohl meine Mutter als auch mein Vater arbeiten.",
      "माझी आई आणि वडील दोघेही काम करतात.",
      "झोवोल माइने मुटर आल्स आउख माइन फाटर आर्बायटन"
    ],
    [
      "Ich möchte entweder Wasser oder Saft trinken.",
      "मला एकतर पाणी किंवा ज्यूस प्यायचा आहे.",
      "इख म्योक्टे एंटवेडर वासर ओडर झाफ्ट ट्रिंकेन"
    ]
  ],
  "quiz": [
    {
      "q": "sowohl ... als auch चा अर्थ?",
      "options": [
        "दोन्ही ... आणि",
        "ना ... ना",
        "एकतर ... किंवा"
      ],
      "a": 0,
      "why": "दोन्ही गोष्टी सांगण्यासाठी."
    },
    {
      "q": "entweder ... oder म्हणजे?",
      "options": [
        "एकतर ... किंवा",
        "जरी ... पण",
        "दोन्ही ... आणि"
      ],
      "a": 0,
      "why": "दोन पर्यायांपैकी एक."
    },
    {
      "q": "weder ... noch म्हणजे?",
      "options": [
        "ना ... ना",
        "दोन्ही ... आणि",
        "म्हणून"
      ],
      "a": 0,
      "why": "दोन्ही गोष्टी नाकारणे."
    },
    {
      "q": "nicht nur ... sondern auch म्हणजे?",
      "options": [
        "केवळ नाही तर ... सुद्धा",
        "एकतर किंवा",
        "कारण"
      ],
      "a": 0,
      "why": "दुसरी गोष्टही जोडते."
    },
    {
      "q": "zwar ... aber चा अर्थ?",
      "options": [
        "जरी ... पण",
        "ना ... ना",
        "जितके ... तितके"
      ],
      "a": 0,
      "why": "विरोध दाखवते."
    },
    {
      "q": "je ... desto म्हणजे?",
      "options": [
        "जितके ... तितके",
        "कारण",
        "आधी ... नंतर"
      ],
      "a": 0,
      "why": "प्रमाणानुसार तुलना."
    },
    {
      "q": "योग्य जोड कोणती?",
      "options": [
        "weder Kaffee noch Tee",
        "weder Kaffee aber Tee",
        "sowohl Kaffee noch Tee"
      ],
      "a": 0,
      "why": "weder ... noch ही योग्य जोडी."
    },
    {
      "q": "Sowohl Deutsch ___ Englisch.",
      "options": [
        "als auch",
        "oder",
        "noch"
      ],
      "a": 0,
      "why": "sowohl ... als auch."
    },
    {
      "q": "Entweder Bus ___ Zug.",
      "options": [
        "oder",
        "als auch",
        "noch"
      ],
      "a": 0,
      "why": "entweder ... oder."
    },
    {
      "q": "Je mehr du lernst, ___ besser wirst du.",
      "options": [
        "desto",
        "aber",
        "weder"
      ],
      "a": 0,
      "why": "je ... desto ही योग्य जोडी."
    }
  ]
},
{
  "id": "b1-sentence-connectors",
  "title": "B1.15 – Satzverbindungen: Deshalb, Deswegen, Daher & Sonst",
  "intro": "हे शब्द कारण, परिणाम किंवा पर्याय जोडण्यासाठी वापरतात. बोलताना आणि लिहिताना वाक्यांचा flow चांगला होतो.",
  "rules": [
    "deshalb = त्यामुळे. परिणाम दाखवतो.",
    "deswegen = त्या कारणामुळे. Deshalb प्रमाणेच वापर.",
    "daher = म्हणून/त्यामुळे; थोडे formal.",
    "sonst = नाहीतर; एखाद्या परिणामाची सूचना देतो.",
    "या adverbs नंतर main clause मध्ये verb लगेच येतो.",
    "Es regnet. Deshalb bleibe ich zu Hause.",
    "Ich bin krank. Daher kann ich nicht kommen.",
    "Beeil dich, sonst verpasst du den Bus."
  ],
  "examples": [
    [
      "Ich bin krank. Deshalb bleibe ich zu Hause.",
      "मी आजारी आहे. त्यामुळे घरी राहतो.",
      "इख बिन क्रांक डेशहाल्ब ब्लाइबे इख त्सू हाउझे"
    ],
    [
      "Es regnet. Deswegen nehmen wir ein Taxi.",
      "पाऊस पडतोय. त्यामुळे आम्ही टॅक्सी घेतो.",
      "एस रेग्नेट डेसवेगन नेमेन वीअर आइन टॅक्सी"
    ],
    [
      "Der Zug hat Verspätung. Daher warten wir.",
      "ट्रेन उशिरा आहे. म्हणून आम्ही वाट पाहतो.",
      "डेर त्सूक हाट फेरश्पेटुंग दाहेर वार्टेन वीअर"
    ],
    [
      "Lerne regelmäßig, sonst vergisst du alles.",
      "नियमित अभ्यास कर, नाहीतर तू सर्व विसरशील.",
      "लेअर्ने रेगेलमेसिश झोन्स्ट फेरगिस्ट डू आलेस"
    ],
    [
      "Ich habe morgen eine Prüfung. Deshalb lerne ich heute.",
      "उद्या माझी परीक्षा आहे. त्यामुळे आज अभ्यास करतो.",
      "इख हाबे मॉर्गन आयने प्र्यूफुंग डेशहाल्ब लेअर्ने इख हॉयटे"
    ],
    [
      "Sie hatte keine Zeit. Deswegen kam sie nicht.",
      "तिच्याकडे वेळ नव्हता. त्यामुळे ती आली नाही.",
      "झी हाटे काइने त्साइट डेसवेगन काम झी निश्ट"
    ],
    [
      "Es ist schon spät. Daher gehen wir jetzt.",
      "आता खूप उशीर झाला आहे. म्हणून आपण आता जातो.",
      "एस इस्त शोन श्पेट दाहेर गेहेन वीअर येट्स्ट"
    ],
    [
      "Beeil dich, sonst wird der Bus wegfahren.",
      "घाई कर, नाहीतर बस निघून जाईल.",
      "बायआइल डिश झोन्स्ट विर्ट डेर बुस वेगफारेन"
    ]
  ],
  "quiz": [
    {
      "q": "deshalb चा अर्थ?",
      "options": [
        "त्यामुळे",
        "तरीसुद्धा",
        "दरम्यान"
      ],
      "a": 0,
      "why": "deshalb = therefore."
    },
    {
      "q": "deswegen चा अर्थ?",
      "options": [
        "त्या कारणामुळे",
        "जरी",
        "आधी"
      ],
      "a": 0,
      "why": "deswegen = for that reason."
    },
    {
      "q": "daher चा अर्थ?",
      "options": [
        "म्हणून/त्यामुळे",
        "पण",
        "कधी"
      ],
      "a": 0,
      "why": "daher = therefore."
    },
    {
      "q": "sonst चा अर्थ?",
      "options": [
        "नाहीतर",
        "कारण",
        "दोन्ही"
      ],
      "a": 0,
      "why": "sonst = otherwise."
    },
    {
      "q": "Deshalb नंतर verb कुठे?",
      "options": [
        "लगेच पुढे",
        "शेवटी",
        "कधीच नाही"
      ],
      "a": 0,
      "why": "Deshalb नंतर main clause मध्ये verb दुसऱ्या स्थानी येतो."
    },
    {
      "q": "योग्य वाक्य कोणते?",
      "options": [
        "Ich bin müde. Deshalb schlafe ich.",
        "Ich bin müde. Deshalb ich schlafe.",
        "Ich bin müde. Deshalb schlafe ich bin."
      ],
      "a": 0,
      "why": "Deshalb + verb + subject."
    },
    {
      "q": "Beeil dich, ___ verpasst du den Bus.",
      "options": [
        "sonst",
        "deshalb",
        "daher"
      ],
      "a": 0,
      "why": "Sonst = नाहीतर."
    },
    {
      "q": "Deswegen आणि deshalb यांचा अर्थ?",
      "options": [
        "जवळजवळ समान",
        "पूर्णपणे विरुद्ध",
        "एक प्रश्नशब्द"
      ],
      "a": 0,
      "why": "दोन्ही परिणाम किंवा कारणाचा संदर्भ देतात."
    },
    {
      "q": "Es ist spät. ___ gehen wir.",
      "options": [
        "Deshalb",
        "Obwohl",
        "Während"
      ],
      "a": 0,
      "why": "परिणाम दाखवण्यासाठी deshalb."
    },
    {
      "q": "Daher हा कोणत्या प्रकारचा connector?",
      "options": [
        "Adverb",
        "Article",
        "Modal verb"
      ],
      "a": 0,
      "why": "Daher हा sentence adverb आहे."
    }
  ]
},
{
  "id": "b1-plusquamperfekt-clauses",
  "title": "B1.16 – Plusquamperfekt with Nachdem & Bevor",
  "intro": "भूतकाळातील दोन घटनांपैकी कोणती घटना आधी घडली हे सांगण्यासाठी Plusquamperfekt वापरतात.",
  "rules": [
    "Plusquamperfekt = hatte किंवा war + Partizip II.",
    "बहुतेक verbs सोबत hatte वापरतात.",
    "Movement किंवा state change दाखवणाऱ्या अनेक verbs सोबत war वापरतात.",
    "Nachdem नंतर आधी घडलेली घटना Plusquamperfekt मध्ये येते.",
    "Bevor म्हणजे आधी. दोन घटनांचा क्रम स्पष्ट करण्यासाठी वापरतात.",
    "Subordinate clause मध्ये conjugated verb शेवटी जातो.",
    "Nachdem ich gegessen hatte, ging ich spazieren.",
    "Past perfect आणि Präteritum/Perfekt एकत्र वापरून घटनांचा क्रम दाखवता येतो."
  ],
  "examples": [
    [
      "Nachdem ich gegessen hatte, ging ich spazieren.",
      "जेवण झाल्यानंतर मी फिरायला गेलो.",
      "नाखडेम इख गेगेसन हाटे गिंग इख श्पात्सीरेन"
    ],
    [
      "Nachdem sie angekommen war, rief sie mich an.",
      "ती पोहोचल्यानंतर तिने मला फोन केला.",
      "नाखडेम झी आनगेकोमेन वार रीफ झी मिख आन"
    ],
    [
      "Ich hatte meine Hausaufgaben gemacht.",
      "मी माझा गृहपाठ केला होता.",
      "इख हाटे माइने हाउसआउफगाबेन गेमाख्ट"
    ],
    [
      "Er war schon eingeschlafen, bevor ich kam.",
      "मी येण्यापूर्वी तो झोपला होता.",
      "एअर वार शोन आइन्गेश्लाफेन बेफोर इख काम"
    ],
    [
      "Nachdem wir gelernt hatten, machten wir eine Pause.",
      "आम्ही अभ्यास केल्यानंतर विश्रांती घेतली.",
      "नाखडेम वीअर गेलेर्न्ट हाटेन माख्टेन वीअर आयने पॉझे"
    ],
    [
      "Bevor der Film begann, hatten wir Popcorn gekauft.",
      "चित्रपट सुरू होण्यापूर्वी आम्ही पॉपकॉर्न घेतले होते.",
      "बेफोर डेर फिल्म बेगान हाटेन वीअर पॉपकॉर्न गे kauf्ट"
    ],
    [
      "Sie hatte den Zug verpasst, weil sie zu spät aufgestanden war.",
      "ती उशिरा उठली होती म्हणून तिची ट्रेन चुकली होती.",
      "झी हाटे डेन त्सूक फेरपास्ट वाइल झी त्सू श्पेट आउफगेष्टांडन वार"
    ],
    [
      "Nachdem der Unterricht geendet hatte, gingen alle nach Hause.",
      "वर्ग संपल्यानंतर सर्वजण घरी गेले.",
      "नाखडेम डेर उन्टररिख्ट गेएंडेट हाटे गिंगेन आले नाख हाउझे"
    ]
  ],
  "quiz": [
    {
      "q": "Plusquamperfekt कशाने तयार होतो?",
      "options": [
        "hatte/war + Partizip II",
        "sein + Infinitiv",
        "werden + Infinitiv"
      ],
      "a": 0,
      "why": "Plusquamperfekt = hatte किंवा war + Partizip II."
    },
    {
      "q": "खाणे या अर्थाच्या essen चे Plusquamperfekt?",
      "options": [
        "hatte gegessen",
        "war gegessen",
        "ist essen"
      ],
      "a": 0,
      "why": "Ich hatte gegessen."
    },
    {
      "q": "ankommen सोबत सामान्यतः कोणते auxiliary?",
      "options": [
        "war",
        "hatte",
        "wird"
      ],
      "a": 0,
      "why": "ankommen हा movement verb आहे; येथे war angekommen."
    },
    {
      "q": "nachdem चा अर्थ?",
      "options": [
        "केल्यानंतर",
        "करण्यापूर्वी",
        "जरी"
      ],
      "a": 0,
      "why": "nachdem = after."
    },
    {
      "q": "bevor चा अर्थ?",
      "options": [
        "करण्यापूर्वी",
        "केल्यानंतर",
        "म्हणून"
      ],
      "a": 0,
      "why": "bevor = before."
    },
    {
      "q": "Nachdem ich gegessen ___, ging ich.",
      "options": [
        "hatte",
        "habe",
        "bin"
      ],
      "a": 0,
      "why": "Past sequence मध्ये Plusquamperfekt: hatte gegessen."
    },
    {
      "q": "Subordinate clause मध्ये verb कुठे जातो?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "nachdem/bevor clause मध्ये conjugated verb शेवटी येतो."
    },
    {
      "q": "Ich ___ schon geschlafen.",
      "options": [
        "hatte",
        "bin",
        "werde"
      ],
      "a": 0,
      "why": "schlafen चे येथे Plusquamperfekt: hatte geschlafen."
    },
    {
      "q": "Plusquamperfekt काय दाखवतो?",
      "options": [
        "भूतकाळातील आधी घडलेली घटना",
        "भविष्यातील योजना",
        "आज्ञा"
      ],
      "a": 0,
      "why": "Past मधील दुसऱ्या घटनेच्या आधीची घटना."
    },
    {
      "q": "Nachdem sie ___, rief sie mich an.",
      "options": [
        "angekommen war",
        "ankommen ist",
        "ankommt war"
      ],
      "a": 0,
      "why": "ankommen → war angekommen."
    }
  ]
},
{
  "id": "b1-passive-modal",
  "title": "B1.17 – Passiv with Modal Verbs",
  "intro": "Modal verbs सोबत Passive वापरल्यास एखादी गोष्ट करणे आवश्यक, शक्य किंवा परवानगीचे आहे असे सांगता येते.",
  "rules": [
    "रचना: Modalverb + Partizip II + werden (Infinitiv).",
    "Das Auto muss repariert werden = गाडी दुरुस्त केली पाहिजे.",
    "Modal verb वाक्यात दुसऱ्या स्थानी येतो.",
    "Partizip II आणि werden हे शेवटी येतात.",
    "können = शक्यता किंवा क्षमता.",
    "müssen = गरज किंवा बंधन.",
    "dürfen = परवानगी.",
    "sollen = अपेक्षा किंवा सूचना.",
    "Präteritum modal + Partizip II + werden वापरून भूतकाळातील गरज दाखवता येते."
  ],
  "examples": [
    [
      "Das Auto muss repariert werden.",
      "गाडी दुरुस्त केली पाहिजे.",
      "दास आउटो मुस रेपारीर्ट वेर्डन"
    ],
    [
      "Die Aufgabe kann heute erledigt werden.",
      "काम आज पूर्ण केले जाऊ शकते.",
      "डी आउफगाबे कान हॉयटे एर्लेडिग्ट वेर्डन"
    ],
    [
      "Hier darf nicht geraucht werden.",
      "येथे धूम्रपान करण्याची परवानगी नाही.",
      "हीअर डार्फ निश्ट गेऱाउख्ट वेर्डन"
    ],
    [
      "Der Bericht soll morgen geschrieben werden.",
      "अहवाल उद्या लिहिला पाहिजे.",
      "डेर बेरिख्ट झोल मॉर्गन गेश्रिबेन वेर्डन"
    ],
    [
      "Die Fenster müssen geschlossen werden.",
      "खिडक्या बंद केल्या पाहिजेत.",
      "डी फेन्स्टर म्युसन गे श्लोसन वेर्डन"
    ],
    [
      "Das Problem konnte schnell gelöst werden.",
      "समस्या लवकर सोडवता आली.",
      "दास प्रोब्लेम कोन्टे श्नेल गेल्योस्ट वेर्डन"
    ],
    [
      "Die Prüfung musste verschoben werden.",
      "परीक्षा पुढे ढकलावी लागली.",
      "डी प्र्यूफुंग मुस्टे फेरशोबेन वेर्डन"
    ],
    [
      "Der Termin kann online vereinbart werden.",
      "वेळ ऑनलाइन ठरवता येऊ शकते.",
      "डेर टेर्मीन कान ऑनलाइन फेरआइनबार्ट वेर्डन"
    ]
  ],
  "quiz": [
    {
      "q": "Modalverb + Passiv ची योग्य रचना?",
      "options": [
        "Modal + Partizip II + werden",
        "werden + Modal + Infinitiv",
        "Partizip II + sein"
      ],
      "a": 0,
      "why": "उदा. muss repariert werden."
    },
    {
      "q": "Das Auto muss ___ werden.",
      "options": [
        "repariert",
        "reparieren",
        "repariere"
      ],
      "a": 0,
      "why": "Partizip II = repariert."
    },
    {
      "q": "dürfen चा अर्थ?",
      "options": [
        "परवानगी असणे",
        "करावे लागणे",
        "इच्छा असणे"
      ],
      "a": 0,
      "why": "dürfen = may/be allowed to."
    },
    {
      "q": "müssen चा अर्थ?",
      "options": [
        "करणे आवश्यक असणे",
        "शक्यता",
        "आवडणे"
      ],
      "a": 0,
      "why": "müssen = must."
    },
    {
      "q": "Hier darf nicht ___ werden.",
      "options": [
        "geraucht",
        "rauchen",
        "raucht"
      ],
      "a": 0,
      "why": "Passiv मध्ये Partizip II वापरतात."
    },
    {
      "q": "Modal verb वाक्यात कुठे येतो?",
      "options": [
        "दुसऱ्या स्थानी",
        "शेवटी",
        "पहिल्या स्थानी नेहमी"
      ],
      "a": 0,
      "why": "Main clause मध्ये conjugated modal verb दुसऱ्या स्थानी."
    },
    {
      "q": "Die Aufgabe kann erledigt ___.",
      "options": [
        "werden",
        "wird",
        "worden"
      ],
      "a": 0,
      "why": "Passive infinitive मध्ये werden शेवटी."
    },
    {
      "q": "sollen चा अर्थ?",
      "options": [
        "करायला हवे/सूचना",
        "परवानगी",
        "भूतकाळ"
      ],
      "a": 0,
      "why": "sollen = should/be supposed to."
    },
    {
      "q": "भूतकाळातील modal passive मध्ये कोणते रूप?",
      "options": [
        "konnte gelöst werden",
        "kann gelöst worden",
        "können lösen"
      ],
      "a": 0,
      "why": "konnte + Partizip II + werden."
    },
    {
      "q": "योग्य वाक्य कोणते?",
      "options": [
        "Die Fenster müssen geschlossen werden.",
        "Die Fenster müssen werden geschlossen.",
        "Die Fenster geschlossen müssen werden."
      ],
      "a": 0,
      "why": "Modal + Partizip II + werden."
    }
  ]
},
{
  "id": "b1-konjunktiv-requests-advice",
  "title": "B1.18 – Konjunktiv II: Requests & Advice",
  "intro": "Konjunktiv II चा वापर नम्र विनंती, सल्ला, इच्छा आणि काल्पनिक परिस्थिती सांगण्यासाठी होतो.",
  "rules": [
    "könnte = करू शकेन का? नम्र विनंतीसाठी.",
    "würde + Infinitiv = केले असते/करायला आवडेल.",
    "sollte = करायला हवे; सल्ला देण्यासाठी.",
    "hätte = असते; haben चे Konjunktiv II.",
    "wäre = असतो/असते; sein चे Konjunktiv II.",
    "Ich würde gern Deutsch lernen = मला जर्मन शिकायला आवडेल.",
    "Könnten Sie mir helfen? = तुम्ही मला मदत करू शकाल का?",
    "विनंती करताना könnten आणि würden हे अधिक नम्र वाटतात."
  ],
  "examples": [
    [
      "Könnten Sie mir bitte helfen?",
      "तुम्ही कृपया मला मदत करू शकाल का?",
      "क्योन्टन झी मीर बिटे हेल्फेन"
    ],
    [
      "Ich würde gern einen Kaffee trinken.",
      "मला एक कॉफी प्यायला आवडेल.",
      "इख वुर्डे गेर्न आयनन काफे ट्रिंकेन"
    ],
    [
      "Du solltest mehr Wasser trinken.",
      "तू जास्त पाणी प्यायला हवे.",
      "डू झोल्टेस्ट मेअर वासर ट्रिंकेन"
    ],
    [
      "Wenn ich Zeit hätte, würde ich reisen.",
      "माझ्याकडे वेळ असता तर मी प्रवास केला असता.",
      "वेन इख त्साइट हेटे वुर्डे इख रायझेन"
    ],
    [
      "An deiner Stelle würde ich früher anfangen.",
      "तुझ्या जागी असतो तर मी लवकर सुरुवात केली असती.",
      "आन डाइनर श्टेले वुर्डे इख फ्र्यूअर आनफांगन"
    ],
    [
      "Wäre es möglich, morgen zu kommen?",
      "उद्या येणे शक्य असेल का?",
      "वेअरे एस म्योक्लिश मॉर्गन त्सू कोमेन"
    ],
    [
      "Ich hätte gern mehr Informationen.",
      "मला अधिक माहिती हवी आहे.",
      "इख हेटे गेर्न मेअर इन्फॉर्मात्सियोनन"
    ],
    [
      "Könntest du das bitte wiederholen?",
      "तू कृपया ते पुन्हा सांगू शकशील का?",
      "क्योन्टेस्ट डू दास बिटे वीडरहोलन"
    ]
  ],
  "quiz": [
    {
      "q": "नम्र विनंतीसाठी कोणता शब्द योग्य?",
      "options": [
        "könnten",
        "müssen",
        "sind"
      ],
      "a": 0,
      "why": "Könnten Sie... ही नम्र विनंती आहे."
    },
    {
      "q": "würde नंतर काय येते?",
      "options": [
        "Infinitiv",
        "Partizip II",
        "Article"
      ],
      "a": 0,
      "why": "würde + Infinitiv."
    },
    {
      "q": "सल्ला देण्यासाठी कोणते रूप?",
      "options": [
        "sollte",
        "wurde",
        "war"
      ],
      "a": 0,
      "why": "sollte = should."
    },
    {
      "q": "sein चे Konjunktiv II?",
      "options": [
        "wäre",
        "war",
        "ist"
      ],
      "a": 0,
      "why": "sein → wäre."
    },
    {
      "q": "haben चे Konjunktiv II?",
      "options": [
        "hätte",
        "hatte",
        "habe"
      ],
      "a": 0,
      "why": "haben → hätte."
    },
    {
      "q": "Ich ___ gern reisen.",
      "options": [
        "würde",
        "werde",
        "bin"
      ],
      "a": 0,
      "why": "इच्छा व्यक्त करण्यासाठी würde gern."
    },
    {
      "q": "Du solltest mehr lernen म्हणजे?",
      "options": [
        "तू अधिक अभ्यास करायला हवा",
        "तू अभ्यास केला",
        "तू अभ्यास करणार"
      ],
      "a": 0,
      "why": "solltest = सल्ला."
    },
    {
      "q": "Wenn ich Zeit ___, würde ich kommen.",
      "options": [
        "hätte",
        "habe",
        "hat"
      ],
      "a": 0,
      "why": "काल्पनिक परिस्थितीत hätte."
    },
    {
      "q": "अधिक नम्र वाक्य कोणते?",
      "options": [
        "Könnten Sie mir helfen?",
        "Sie helfen mir!",
        "Du musst helfen!"
      ],
      "a": 0,
      "why": "Könnten वापरल्याने विनंती नम्र होते."
    },
    {
      "q": "An deiner Stelle würde ich... म्हणजे?",
      "options": [
        "तुझ्या जागी असतो तर मी...",
        "मी तुझ्याकडे जातो",
        "तू माझ्या जागी आहेस"
      ],
      "a": 0,
      "why": "सल्ला देण्याचा सामान्य phrase."
    }
  ]
},
{
  "id": "b1-adverbial-clauses-advanced",
  "title": "B1.19 – Advanced Adverbial Clauses",
  "intro": "संबंध, वेळ, अट आणि विरोध दाखवण्यासाठी sobald, solange, obwohl, während आणि falls यांसारखे शब्द वापरतात.",
  "rules": [
    "sobald = जसेच; घटना घडताच दुसरी घटना.",
    "solange = जोपर्यंत; कालावधी दाखवतो.",
    "obwohl = जरी; विरोध दाखवतो.",
    "während = जेव्हा/दरम्यान किंवा तर; संदर्भानुसार.",
    "falls = जर असेल तर; शक्यता किंवा अट.",
    "Subordinate clause मध्ये conjugated verb शेवटी येतो.",
    "Clause सुरुवातीला आल्यास main clause मध्ये verb लगेच subject च्या आधी येतो.",
    "Falls du Fragen hast, kannst du mich anrufen."
  ],
  "examples": [
    [
      "Sobald ich zu Hause bin, rufe ich dich an.",
      "मी घरी पोहोचताच तुला फोन करतो.",
      "झोबाल्ड इख त्सू हाउझे बिन रूफे इख डिश आन"
    ],
    [
      "Solange du lernst, helfe ich dir.",
      "जोपर्यंत तू अभ्यास करतोस, तोपर्यंत मी तुला मदत करतो.",
      "झोलांगे डू लेर्न्स्ट हेल्फे इख दीर"
    ],
    [
      "Obwohl er müde ist, arbeitet er weiter.",
      "तो थकलेला असूनही काम सुरू ठेवतो.",
      "ओबवोल एअर म्यूडे इस्त आर्बायटेट एअर वायटर"
    ],
    [
      "Während ich koche, hört meine Schwester Musik.",
      "मी स्वयंपाक करत असताना माझी बहीण संगीत ऐकते.",
      "वेअरेंड इख कोखे ह्योर्ट माइने श्वेस्टर मुझीक"
    ],
    [
      "Falls es regnet, bleiben wir zu Hause.",
      "जर पाऊस पडला तर आम्ही घरी राहू.",
      "फाल्स एस रेग्नेट ब्लाइबेन वीअर त्सू हाउझे"
    ],
    [
      "Sobald der Unterricht endet, gehen wir nach Hause.",
      "वर्ग संपताच आम्ही घरी जातो.",
      "झोबाल्ड डेर उन्टररिख्ट एन्डेट गेहेन वीअर नाख हाउझे"
    ],
    [
      "Solange ich gesund bin, kann ich arbeiten.",
      "जोपर्यंत मी निरोगी आहे, तोपर्यंत काम करू शकतो.",
      "झोलांगे इख गेझुंट बिन कान इख आर्बायटन"
    ],
    [
      "Obwohl das Wetter schlecht war, machten wir einen Ausflug.",
      "हवामान खराब असूनही आम्ही सहलीला गेलो.",
      "ओबवोल दास वेटर श्लेख्ट वार माख्टेन वीअर आयनन आउसफ्लूक"
    ]
  ],
  "quiz": [
    {
      "q": "sobald चा अर्थ?",
      "options": [
        "जसेच",
        "जरी",
        "जोपर्यंत"
      ],
      "a": 0,
      "why": "sobald = as soon as."
    },
    {
      "q": "solange चा अर्थ?",
      "options": [
        "जोपर्यंत",
        "जसेच",
        "नाहीतर"
      ],
      "a": 0,
      "why": "solange = as long as."
    },
    {
      "q": "obwohl चा अर्थ?",
      "options": [
        "जरी",
        "जर",
        "नंतर"
      ],
      "a": 0,
      "why": "obwohl = although."
    },
    {
      "q": "falls चा अर्थ?",
      "options": [
        "जर असेल तर",
        "दरम्यान",
        "म्हणून"
      ],
      "a": 0,
      "why": "falls = in case/if."
    },
    {
      "q": "Subordinate clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Conjugated verb शेवटी जातो."
    },
    {
      "q": "___ es regnet, bleiben wir zu Hause.",
      "options": [
        "Falls",
        "Obwohl",
        "Sobald"
      ],
      "a": 0,
      "why": "Falls = जर पाऊस पडला तर."
    },
    {
      "q": "___ er müde ist, arbeitet er.",
      "options": [
        "Obwohl",
        "Falls",
        "Solange"
      ],
      "a": 0,
      "why": "विरोध दाखवण्यासाठी obwohl."
    },
    {
      "q": "Sobald ich ankomme, ___ ich dich an.",
      "options": [
        "rufe",
        "ich rufe",
        "angerufen"
      ],
      "a": 0,
      "why": "Subordinate clause नंतर main clause मध्ये verb आधी येतो."
    },
    {
      "q": "Während चा एक अर्थ कोणता?",
      "options": [
        "दरम्यान",
        "नाहीतर",
        "म्हणून"
      ],
      "a": 0,
      "why": "während = during/while."
    },
    {
      "q": "Solange du hier ___, bin ich glücklich.",
      "options": [
        "bist",
        "sein",
        "war"
      ],
      "a": 0,
      "why": "Solange clause मध्ये conjugated verb शेवटी: bist."
    }
  ]
},
{
  "id": "b1-conversation-argumentation",
  "title": "B1.20 – Conversation, Opinions & Argumentation",
  "intro": "B1 स्तरावर स्वतःचे मत सांगणे, कारण देणे, सहमती-असहमती व्यक्त करणे आणि चर्चेत भाग घेणे महत्त्वाचे आहे.",
  "rules": [
    "Meiner Meinung nach = माझ्या मते.",
    "Ich bin der Meinung, dass... = माझे मत आहे की...",
    "Ich stimme dir zu = मी तुझ्याशी सहमत आहे.",
    "Ich bin anderer Meinung = माझे मत वेगळे आहे.",
    "Ein Vorteil ist, dass... = एक फायदा असा आहे की...",
    "Ein Nachteil ist, dass... = एक तोटा असा आहे की...",
    "Zum Beispiel = उदाहरणार्थ; außerdem = याशिवाय; deshalb = त्यामुळे.",
    "Argument देताना मत + कारण + उदाहरण + निष्कर्ष अशी रचना वापरा."
  ],
  "examples": [
    [
      "Meiner Meinung nach ist Deutschlernen wichtig.",
      "माझ्या मते जर्मन शिकणे महत्त्वाचे आहे.",
      "माइनर माइनुंग नाख इस्त डॉइचलेर्नन विख्टिश"
    ],
    [
      "Ich bin der Meinung, dass Sport gesund ist.",
      "माझे मत आहे की खेळ आरोग्यासाठी चांगले आहेत.",
      "इख बिन देर माइनुंग दास श्पोर्ट गेझुंट इस्त"
    ],
    [
      "Ich stimme dir vollkommen zu.",
      "मी तुझ्याशी पूर्णपणे सहमत आहे.",
      "इख श्टिमे दीर फोलकोमेन त्सू"
    ],
    [
      "Ich bin anderer Meinung, weil es teuer ist.",
      "माझे मत वेगळे आहे कारण ते महाग आहे.",
      "इख बिन आंडरर माइनुंग वाइल एस टॉयअर इस्त"
    ],
    [
      "Ein Vorteil ist, dass man online lernen kann.",
      "एक फायदा असा आहे की ऑनलाइन शिकता येते.",
      "आइन फोर्टाइल इस्त दास मान ऑनलाइन लेर्नन कान"
    ],
    [
      "Ein Nachteil ist, dass man viel Zeit braucht.",
      "एक तोटा असा आहे की खूप वेळ लागतो.",
      "आइन नाखटाइल इस्त दास मान फील त्साइट ब्राउख्ट"
    ],
    [
      "Außerdem kann man neue Menschen kennenlernen.",
      "याशिवाय नवीन लोकांना ओळखता येते.",
      "आउस्सरडेम कान मान नॉयए मेंशन केननलेर्नन"
    ],
    [
      "Zusammenfassend kann ich sagen, dass Bildung sehr wichtig ist.",
      "थोडक्यात, शिक्षण खूप महत्त्वाचे आहे असे मी म्हणू शकतो.",
      "त्सुझामेनफासेंड कान इख झागेन दास बिल्डुंग झेअर विख्टिश इस्त"
    ]
  ],
  "quiz": [
    {
      "q": "Meiner Meinung nach म्हणजे?",
      "options": [
        "माझ्या मते",
        "माझ्या घरात",
        "माझ्या आधी"
      ],
      "a": 0,
      "why": "मत व्यक्त करण्यासाठी phrase."
    },
    {
      "q": "Ich stimme dir zu म्हणजे?",
      "options": [
        "मी तुझ्याशी सहमत आहे",
        "मी तुझ्याशी बोलतो",
        "मी तुला पाहतो"
      ],
      "a": 0,
      "why": "zustimmen = सहमत असणे."
    },
    {
      "q": "Ich bin anderer Meinung म्हणजे?",
      "options": [
        "माझे मत वेगळे आहे",
        "मी सहमत आहे",
        "मला माहिती नाही"
      ],
      "a": 0,
      "why": "वेगळे मत व्यक्त करण्यासाठी."
    },
    {
      "q": "Ein Vorteil म्हणजे?",
      "options": [
        "एक फायदा",
        "एक तोटा",
        "एक प्रश्न"
      ],
      "a": 0,
      "why": "Vorteil = advantage."
    },
    {
      "q": "Ein Nachteil म्हणजे?",
      "options": [
        "एक तोटा",
        "एक फायदा",
        "एक उदाहरण"
      ],
      "a": 0,
      "why": "Nachteil = disadvantage."
    },
    {
      "q": "Zum Beispiel चा अर्थ?",
      "options": [
        "उदाहरणार्थ",
        "शेवटी",
        "त्यामुळे"
      ],
      "a": 0,
      "why": "उदाहरण देण्यासाठी."
    },
    {
      "q": "Außerdem म्हणजे?",
      "options": [
        "याशिवाय",
        "कारण",
        "जरी"
      ],
      "a": 0,
      "why": "Außerdem = furthermore."
    },
    {
      "q": "मत + कारण + उदाहरण यांचा उपयोग कशासाठी?",
      "options": [
        "Argumentation",
        "फक्त प्रश्न विचारणे",
        "आज्ञा देणे"
      ],
      "a": 0,
      "why": "चर्चेत व्यवस्थित argument मांडण्यासाठी."
    },
    {
      "q": "Zusammenfassend म्हणजे?",
      "options": [
        "थोडक्यात/सारांशात",
        "सुरुवातीला",
        "उद्या"
      ],
      "a": 0,
      "why": "निष्कर्ष किंवा सारांश सुरू करण्यासाठी."
    },
    {
      "q": "Ich bin der Meinung, ___ Sport wichtig ist.",
      "options": [
        "dass",
        "weil",
        "obwohl"
      ],
      "a": 0,
      "why": "Ich bin der Meinung, dass... ही योग्य रचना."
    }
  ]
},
{
  "id": "b2-passiv-ersatzformen",
  "title": "B2.1 – Passiv Ersatzformen",
  "intro": "German मध्ये Passive चा अर्थ देण्यासाठी काही वेगळ्या रचना वापरतात. त्यामुळे formal writing आणि बोलणे अधिक natural होते.",
  "rules": [
    "sein + zu + Infinitiv = एखादी गोष्ट करणे आवश्यक किंवा शक्य आहे.",
    "Das Problem ist zu lösen = समस्या सोडवायची आहे.",
    "sich lassen + Infinitiv = एखादी गोष्ट करता येणे.",
    "Das Buch lässt sich leicht lesen = हे पुस्तक सहज वाचता येते.",
    "-bar आणि -lich endings असलेली adjectives क्षमता किंवा शक्यता दाखवू शकतात.",
    "Die Aufgabe ist machbar = हे काम करता येण्यासारखे आहे.",
    "bekommen/kriegen + Partizip II काही वाक्यांत प्राप्तकर्त्याला केंद्रस्थानी ठेवतात.",
    "योग्य रचना निवडताना वाक्याचा अर्थ आणि context लक्षात घ्या."
  ],
  "examples": [
    [
      "Die Aufgabe ist leicht zu lösen.",
      "हे काम सहज सोडवता येण्यासारखे आहे.",
      "डी आउफगाबे इस्त लाइख्ट त्सू ल्योजेन"
    ],
    [
      "Das Problem lässt sich nicht vermeiden.",
      "ही समस्या टाळता येत नाही.",
      "दास प्रोब्लेम लेस्ट झिश निश्ट फेरमायडन"
    ],
    [
      "Der Text ist gut zu verstehen.",
      "हा मजकूर चांगल्या प्रकारे समजण्यासारखा आहे.",
      "डेर टेक्स्ट इस्त गूट त्सू फेरश्टेएन"
    ],
    [
      "Die Tür lässt sich nicht öffnen.",
      "हा दरवाजा उघडता येत नाही.",
      "डी ट्यूअर लेस्ट झिश निश्ट ऑफनेन"
    ],
    [
      "Diese Maschine ist einfach zu bedienen.",
      "हे मशीन वापरण्यास सोपे आहे.",
      "डीझे मशिने इस्त आइन्फाख त्सू बेडीनन"
    ],
    [
      "Die Entscheidung ist noch zu treffen.",
      "निर्णय अजून घ्यायचा आहे.",
      "डी एंटशायडुंग इस्त नोख त्सू ट्रेफेन"
    ],
    [
      "Der Bericht lässt sich online herunterladen.",
      "हा अहवाल ऑनलाइन डाउनलोड करता येतो.",
      "डेर बेरिख्ट लेस्ट झिश ऑनलाइन हेरउन्टरलाडन"
    ],
    [
      "Die Lösung ist machbar.",
      "हा उपाय शक्य आहे.",
      "डी ल्योजुंग इस्त माखबार"
    ]
  ],
  "quiz": [
    {
      "q": "sein + zu + Infinitiv कशासाठी वापरतात?",
      "options": [
        "Passive अर्थासाठी",
        "फक्त भविष्यकाळासाठी",
        "प्रश्न विचारण्यासाठी"
      ],
      "a": 0,
      "why": "sein + zu + Infinitiv गरज किंवा शक्यता दाखवतो."
    },
    {
      "q": "Das Problem ist ___ lösen.",
      "options": [
        "zu",
        "mit",
        "bei"
      ],
      "a": 0,
      "why": "sein + zu + Infinitiv."
    },
    {
      "q": "sich lassen + Infinitiv चा अर्थ?",
      "options": [
        "करता येणे",
        "करणे आवश्यक नसणे",
        "भूतकाळ"
      ],
      "a": 0,
      "why": "ही रचना शक्यता दाखवते."
    },
    {
      "q": "Die Tür lässt sich öffnen म्हणजे?",
      "options": [
        "दरवाजा उघडता येतो",
        "दरवाजा बंद आहे",
        "दरवाजा उघडला होता"
      ],
      "a": 0,
      "why": "lässt sich öffnen = can be opened."
    },
    {
      "q": "machbar चा अर्थ?",
      "options": [
        "करता येण्यासारखे",
        "अशक्य",
        "महाग"
      ],
      "a": 0,
      "why": "machbar = doable."
    },
    {
      "q": "योग्य वाक्य कोणते?",
      "options": [
        "Der Text ist zu verstehen.",
        "Der Text ist verstehen zu.",
        "Der Text zu ist verstehen."
      ],
      "a": 0,
      "why": "ist + zu + Infinitiv."
    },
    {
      "q": "Die Aufgabe lässt sich ___ lösen.",
      "options": [
        "leicht",
        "leichte",
        "leichter"
      ],
      "a": 0,
      "why": "leicht हे adverb म्हणून वापरले आहे."
    },
    {
      "q": "sein + zu + Infinitiv कोणता अर्थ देऊ शकतो?",
      "options": [
        "आवश्यकता किंवा शक्यता",
        "फक्त इच्छा",
        "फक्त तुलना"
      ],
      "a": 0,
      "why": "context नुसार must be किंवा can be."
    },
    {
      "q": "herunterladen म्हणजे?",
      "options": [
        "डाउनलोड करणे",
        "अपलोड करणे",
        "मिटवणे"
      ],
      "a": 0,
      "why": "herunterladen = download."
    },
    {
      "q": "योग्य अर्थ निवडा: Diese Maschine ist zu bedienen.",
      "options": [
        "हे मशीन वापरायचे आहे/वापरता येते",
        "हे मशीन विकायचे आहे",
        "हे मशीन बंद आहे"
      ],
      "a": 0,
      "why": "sein + zu + Infinitiv संदर्भानुसार गरज किंवा शक्यता दाखवतो."
    }
  ]
},
{
  "id": "b2-konjunktiv1-indirekte-rede",
  "title": "B2.2 – Konjunktiv I: Indirekte Rede",
  "intro": "एखाद्या व्यक्तीने सांगितलेली गोष्ट स्वतःच्या शब्दांत सांगताना Indirekte Rede वापरतात. News reports आणि formal German मध्ये याचा उपयोग होतो.",
  "rules": [
    "Konjunktiv I हा दुसऱ्याचे बोलणे थेट quote न करता सांगण्यासाठी वापरतात.",
    "er sagt, er sei krank = तो म्हणतो की तो आजारी आहे.",
    "sein चे Konjunktiv I: ich sei, du seiest, er sei, wir seien, ihr seiet, sie seien.",
    "haben चे Konjunktiv I: ich habe, du habest, er habe, wir haben, ihr habet, sie haben.",
    "Regular verbs मध्ये अनेकदा Konjunktiv I आणि Indicative सारखे दिसतात.",
    "रूप स्पष्ट नसेल तर ambiguity टाळण्यासाठी Konjunktiv II वापरला जाऊ शकतो.",
    "Indirect speech मध्ये dass वापरल्यास subordinate clause मध्ये verb शेवटी येतो.",
    "Reported speech मध्ये pronouns आणि वेळ/ठिकाणाचे शब्द context नुसार बदलू शकतात."
  ],
  "examples": [
    [
      "Er sagt, er sei krank.",
      "तो म्हणतो की तो आजारी आहे.",
      "एअर झाक्ट एअर झाय क्रांक"
    ],
    [
      "Sie erklärt, sie habe keine Zeit.",
      "ती सांगते की तिच्याकडे वेळ नाही.",
      "झी एरक्लेअर्ट झी हाबे काइने त्साइट"
    ],
    [
      "Der Lehrer sagt, die Prüfung beginne morgen.",
      "शिक्षक सांगतात की परीक्षा उद्या सुरू होईल.",
      "डेर लेअरर झाक्ट डी प्र्यूफुंग बेगिने मॉर्गन"
    ],
    [
      "Der Sprecher berichtet, die Lage sei schwierig.",
      "वक्ते सांगतात की परिस्थिती कठीण आहे.",
      "डेर श्प्रेखर बेरिख्टेट डी लागे झाय श्वीयरिश"
    ],
    [
      "Er behauptet, er habe nichts gesehen.",
      "तो दावा करतो की त्याने काहीही पाहिले नाही.",
      "एअर बेहाउप्टेट एअर हाबे निख्ट्स गेझेन"
    ],
    [
      "Maria sagt, sie könne morgen kommen.",
      "मारिया सांगते की ती उद्या येऊ शकते.",
      "मारिया झाक्ट झी क्योनने मॉर्गन कोमेन"
    ],
    [
      "Der Minister erklärt, die Regierung arbeite daran.",
      "मंत्री सांगतात की सरकार त्यावर काम करत आहे.",
      "डेर मिनिस्टर एरक्लेअर्ट डी रेगिरुंग आर्बाइते दारान"
    ],
    [
      "Er sagt, dass er müde sei.",
      "तो सांगतो की तो थकलेला आहे.",
      "एअर झाक्ट दास एअर म्यूडे झाय"
    ]
  ],
  "quiz": [
    {
      "q": "Konjunktiv I चा मुख्य उपयोग?",
      "options": [
        "Indirect speech",
        "फक्त आज्ञा",
        "फक्त भविष्य"
      ],
      "a": 0,
      "why": "दुसऱ्याचे बोलणे report करण्यासाठी."
    },
    {
      "q": "sein चे er रूप?",
      "options": [
        "sei",
        "ist",
        "war"
      ],
      "a": 0,
      "why": "Konjunktiv I: er sei."
    },
    {
      "q": "haben चे er रूप?",
      "options": [
        "habe",
        "hat",
        "hatte"
      ],
      "a": 0,
      "why": "Konjunktiv I: er habe."
    },
    {
      "q": "Er sagt, er ___ krank.",
      "options": [
        "sei",
        "ist",
        "war"
      ],
      "a": 0,
      "why": "Indirect speech मध्ये sei."
    },
    {
      "q": "Sie erklärt, sie ___ keine Zeit.",
      "options": [
        "habe",
        "hat",
        "hatte"
      ],
      "a": 0,
      "why": "habe हे Konjunktiv I रूप आहे."
    },
    {
      "q": "dass वापरल्यावर subordinate clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "dass clause मध्ये conjugated verb शेवटी."
    },
    {
      "q": "Indirekte Rede म्हणजे?",
      "options": [
        "दुसऱ्याचे बोलणे अप्रत्यक्षपणे सांगणे",
        "थेट प्रश्न",
        "आज्ञा"
      ],
      "a": 0,
      "why": "Reported speech."
    },
    {
      "q": "er könne मध्ये कोणते verb आहे?",
      "options": [
        "können",
        "müssen",
        "sein"
      ],
      "a": 0,
      "why": "könne हे können चे Konjunktiv I रूप."
    },
    {
      "q": "News reports मध्ये Konjunktiv I का वापरतात?",
      "options": [
        "माहिती दुसऱ्याने सांगितली आहे हे दाखवण्यासाठी",
        "भविष्य सांगण्यासाठी",
        "आज्ञा देण्यासाठी"
      ],
      "a": 0,
      "why": "Reported speech दर्शवतो."
    },
    {
      "q": "योग्य वाक्य कोणते?",
      "options": [
        "Er sagt, er sei müde.",
        "Er sagt, er sei müde ist.",
        "Er sagt, sei er müde."
      ],
      "a": 0,
      "why": "Indirect speech ची योग्य रचना."
    }
  ]
},
{
  "id": "b2-nominalisierung",
  "title": "B2.3 – Nominalisierung",
  "intro": "German मध्ये verb किंवा adjective चे noun मध्ये रूपांतर करणे म्हणजे Nominalisierung. Formal writing आणि academic German मध्ये याचा खूप उपयोग होतो.",
  "rules": [
    "Verbs चे nouns बनवताना अनेकदा das + capital letter वापरतात: lesen → das Lesen.",
    "Nominalized verbs नेहमी capital letter ने लिहितात.",
    "Adjectives चे nominalization करताना adjective सुद्धा capital letter ने लिहितात.",
    "die Arbeitslosen = बेरोजगार लोक; das Gute = चांगली गोष्ट.",
    "Prepositions नंतर nominalized verbs आल्यास article लागू शकतो: beim Lernen.",
    "zum + Infinitiv nominalization: zum Essen, zum Arbeiten.",
    "Nominalisierung मुळे formal आणि compact sentences तयार होतात.",
    "Verb-based sentence आणि noun-based sentence दोन्हींचा अर्थ जवळजवळ समान असू शकतो."
  ],
  "examples": [
    [
      "Das Lesen macht mir Spaß.",
      "वाचन करायला मला मजा येते.",
      "दास लेझन माख्ट मीर श्पास"
    ],
    [
      "Beim Lernen höre ich Musik.",
      "अभ्यास करताना मी संगीत ऐकतो.",
      "बाइम लेर्नन ह्योर इख मुझीक"
    ],
    [
      "Das Schwimmen ist gesund.",
      "पोहणे आरोग्यासाठी चांगले आहे.",
      "दास श्विमेन इस्त गेझुंट"
    ],
    [
      "Nach dem Essen gehen wir spazieren.",
      "जेवणानंतर आम्ही फिरायला जातो.",
      "नाख डेम एसन गेहेन वीअर श्पात्सीरेन"
    ],
    [
      "Das Gute an der Idee ist ihre Einfachheit.",
      "या कल्पनेतील चांगली गोष्ट म्हणजे तिचा साधेपणा.",
      "दास गूटे आन देर इडे इस्त इरे आइन्फाखहाइट"
    ],
    [
      "Die Arbeitslosen suchen neue Möglichkeiten.",
      "बेरोजगार लोक नवीन संधी शोधतात.",
      "डी आर्बाइट्सलोजेन झूखन नॉयए म्योक्लिशकाइटन"
    ],
    [
      "Zum Arbeiten brauche ich einen Computer.",
      "काम करण्यासाठी मला संगणकाची गरज आहे.",
      "त्सुम आर्बायटन ब्राउखे इख आयनन कम्प्यूटर"
    ],
    [
      "Das Rauchen ist hier verboten.",
      "येथे धूम्रपान करण्यास मनाई आहे.",
      "दास राउखन इस्त हीअर फेरबोटन"
    ]
  ],
  "quiz": [
    {
      "q": "Nominalisierung म्हणजे?",
      "options": [
        "Verb किंवा adjective चे noun बनवणे",
        "Noun चे verb बनवणे",
        "प्रश्न तयार करणे"
      ],
      "a": 0,
      "why": "शब्दाचे noun मध्ये रूपांतर."
    },
    {
      "q": "lesen चे nominalized रूप?",
      "options": [
        "das Lesen",
        "der lesen",
        "die gelesen"
      ],
      "a": 0,
      "why": "das Lesen."
    },
    {
      "q": "Nominalized words कसे लिहितात?",
      "options": [
        "Capital letter ने",
        "नेहमी small letter ने",
        "फक्त italic"
      ],
      "a": 0,
      "why": "German nouns capital ने सुरू होतात."
    },
    {
      "q": "Beim Lernen म्हणजे?",
      "options": [
        "अभ्यास करताना",
        "अभ्यास करण्यापूर्वी",
        "अभ्यासानंतर"
      ],
      "a": 0,
      "why": "beim = bei dem."
    },
    {
      "q": "schwimmen चे nominalized रूप?",
      "options": [
        "das Schwimmen",
        "der Schwimmt",
        "die Schwamm"
      ],
      "a": 0,
      "why": "das Schwimmen."
    },
    {
      "q": "zum चे full form?",
      "options": [
        "zu dem",
        "zu der",
        "zu den"
      ],
      "a": 0,
      "why": "zum = zu dem."
    },
    {
      "q": "Das Gute मध्ये Gute कसे लिहितात?",
      "options": [
        "Capital letter ने",
        "small letter ने",
        "सगळे lowercase"
      ],
      "a": 0,
      "why": "Nominalized adjective capital ने."
    },
    {
      "q": "Das Rauchen ist verboten म्हणजे?",
      "options": [
        "धूम्रपान करण्यास मनाई आहे",
        "धूम्रपान करणे आवश्यक आहे",
        "धूम्रपान सुरू आहे"
      ],
      "a": 0,
      "why": "Rauchen हे nominalized verb आहे."
    },
    {
      "q": "Nach dem Essen चा अर्थ?",
      "options": [
        "जेवणानंतर",
        "जेवणापूर्वी",
        "जेवताना"
      ],
      "a": 0,
      "why": "nach = after."
    },
    {
      "q": "Nominalisierung चा उपयोग कुठे जास्त होतो?",
      "options": [
        "Formal आणि academic writing",
        "फक्त slang मध्ये",
        "फक्त प्रश्नांमध्ये"
      ],
      "a": 0,
      "why": "Formal German मध्ये compact sentences साठी."
    }
  ]
},
{
  "id": "b2-partizipialkonstruktionen",
  "title": "B2.4 – Partizipialkonstruktionen",
  "intro": "Partizip I आणि Partizip II वापरून noun बद्दल अधिक माहिती कमी शब्दांत देता येते. Written German मध्ये ही रचना उपयोगी आहे.",
  "rules": [
    "Partizip I: Infinitiv + d. उदाहरण: lachen → lachend.",
    "Partizip I चालू असलेली क्रिया किंवा active meaning दाखवतो.",
    "Partizip II अनेकदा पूर्ण झालेली क्रिया किंवा passive meaning दाखवतो.",
    "Partizip adjective म्हणून वापरल्यास adjective endings लागू होतात.",
    "der lachende Mann = हसणारा माणूस.",
    "das geschriebene Wort = लिहिलेला शब्द.",
    "लांब relative clause कमी शब्दांत सांगण्यासाठी participle construction वापरता येते.",
    "Partizipialattribute मुख्यतः written आणि formal German मध्ये आढळतात."
  ],
  "examples": [
    [
      "Der lachende Mann ist mein Bruder.",
      "हसणारा माणूस माझा भाऊ आहे.",
      "डेर लाखेन्डे मान इस्त माइन ब्रूडर"
    ],
    [
      "Die wartenden Gäste sind ungeduldig.",
      "वाट पाहणारे पाहुणे अधीर आहेत.",
      "डी वार्टेन्डन गेस्टे झिंट उनगेडुल्डिश"
    ],
    [
      "Das gestohlene Fahrrad wurde gefunden.",
      "चोरीला गेलेली सायकल सापडली.",
      "दास गेश्टोलेने फाराट वुर्डे गेफुंडन"
    ],
    [
      "Die auf dem Tisch liegenden Bücher gehören mir.",
      "टेबलावर ठेवलेली पुस्तके माझी आहेत.",
      "डी आउफ डेम टिश लीगेन्डन ब्यूखर गेह्योरन मीर"
    ],
    [
      "Der gut vorbereitete Vortrag war interessant.",
      "चांगल्या प्रकारे तयार केलेले भाषण मनोरंजक होते.",
      "डेर गूट फोरबेरेइटेटे फोरट्राक वार इंटरेसांट"
    ],
    [
      "Die im Ausland lebenden Studenten lernen Deutsch.",
      "परदेशात राहणारे विद्यार्थी जर्मन शिकतात.",
      "डी इम आउस्लांड लेबेन्डन श्टुडेंटन लेर्नन डॉइच"
    ],
    [
      "Ein schwer verständlicher Text braucht eine Erklärung.",
      "कठीण समजणाऱ्या मजकुराला स्पष्टीकरणाची गरज असते.",
      "आइन श्वेर फेरश्टेंडलिशर टेक्स्ट ब्राउख्ट आयने एरक्लेअरुंग"
    ],
    [
      "Die gestern veröffentlichte Nachricht war wichtig.",
      "काल प्रकाशित झालेली बातमी महत्त्वाची होती.",
      "डी गेस्टर्न फेरऑफेन्टलिश्टे नाखरिख्ट वार विख्टिश"
    ]
  ],
  "quiz": [
    {
      "q": "Partizip I कसे तयार होते?",
      "options": [
        "Infinitiv + d",
        "ge + verb",
        "haben + verb"
      ],
      "a": 0,
      "why": "उदा. lachen → lachend."
    },
    {
      "q": "Partizip I कोणता अर्थ दाखवतो?",
      "options": [
        "चालू/active क्रिया",
        "नेहमी future",
        "फक्त आदेश"
      ],
      "a": 0,
      "why": "Active किंवा चालू क्रिया."
    },
    {
      "q": "Partizip II अनेकदा काय दाखवतो?",
      "options": [
        "पूर्ण झालेली किंवा passive क्रिया",
        "फक्त प्रश्न",
        "फक्त इच्छा"
      ],
      "a": 0,
      "why": "उदा. geschrieben, gestohlen."
    },
    {
      "q": "lachen चे Partizip I?",
      "options": [
        "lachend",
        "gelacht",
        "lachte"
      ],
      "a": 0,
      "why": "lachen + d = lachend."
    },
    {
      "q": "Der ___ Mann.",
      "options": [
        "lachende",
        "lachend",
        "gelacht"
      ],
      "a": 0,
      "why": "Nominativ masculine definite article नंतर lachende."
    },
    {
      "q": "gestohlen चा अर्थ?",
      "options": [
        "चोरी केलेला",
        "हसणारा",
        "लिहिणारा"
      ],
      "a": 0,
      "why": "stehlen चे Partizip II."
    },
    {
      "q": "Partizipialattribute कशासाठी वापरतात?",
      "options": [
        "Noun बद्दल अधिक माहिती देण्यासाठी",
        "फक्त प्रश्न विचारण्यासाठी",
        "काळ बदलण्यासाठी"
      ],
      "a": 0,
      "why": "Noun चे वर्णन करतात."
    },
    {
      "q": "wartend कोणत्या verb पासून?",
      "options": [
        "warten",
        "werden",
        "wissen"
      ],
      "a": 0,
      "why": "warten → wartend."
    },
    {
      "q": "Das geschriebene Wort मध्ये geschrieben काय आहे?",
      "options": [
        "Partizip II",
        "Partizip I",
        "Infinitiv"
      ],
      "a": 0,
      "why": "schreiben चे Partizip II."
    },
    {
      "q": "Partizipialattribute कोणत्या German मध्ये जास्त आढळतात?",
      "options": [
        "Formal written German",
        "फक्त slang",
        "फक्त spoken greetings"
      ],
      "a": 0,
      "why": "लिखित आणि formal भाषेत अधिक वापर."
    }
  ]
},
{
  "id": "b2-komplexe-konnektoren",
  "title": "B2.5 – Komplexe Konnektoren",
  "intro": "B2 स्तरावर कारण, विरोध, अट, परिणाम आणि मर्यादा अधिक अचूकपणे सांगण्यासाठी advanced connectors वापरतात.",
  "rules": [
    "sofern = जर / या अटीवर की.",
    "zumal = विशेषतः कारण.",
    "indem = अशा प्रकारे की / करून.",
    "wohingegen = याउलट; दोन गोष्टींचा विरोध दाखवतो.",
    "wenngleich = जरी; obwohl प्रमाणे formal connector.",
    "je nachdem = परिस्थितीनुसार.",
    "ohne dass = असे न होता की; subordinate clause मध्ये verb शेवटी.",
    "सर्व subordinate connectors नंतर conjugated verb शेवटी येतो."
  ],
  "examples": [
    [
      "Sofern du Zeit hast, können wir uns treffen.",
      "तुझ्याकडे वेळ असेल तर आपण भेटू शकतो.",
      "जोफेर्न डू त्साइट हास्ट क्योनन वीअर उन्स ट्रेफेन"
    ],
    [
      "Ich bleibe zu Hause, zumal ich krank bin.",
      "मी घरी राहतो, विशेषतः कारण मी आजारी आहे.",
      "इख ब्लाइबे त्सू हाउझे त्सुमाल इख क्रांक बिन"
    ],
    [
      "Man lernt eine Sprache, indem man regelmäßig übt.",
      "नियमित सराव करून भाषा शिकता येते.",
      "मान लेर्न्ट आयने श्प्राखे इंडेम मान रेगेलमेसिश यूब्ट"
    ],
    [
      "Mein Bruder liebt Fußball, wohingegen ich Tennis bevorzuge.",
      "माझ्या भावाला फुटबॉल आवडतो, याउलट मला टेनिस जास्त आवडते.",
      "माइन ब्रूडर लीप्ट फूसबाल वोहिंगेगेन इख टेनिस बेफोरत्सूगे"
    ],
    [
      "Wenngleich die Aufgabe schwierig ist, werde ich sie lösen.",
      "काम कठीण असले तरी मी ते सोडवेन.",
      "वेनग्लाइख डी आउफगाबे श्वीयरिश इस्त वेर्डे इख झी ल्योजेन"
    ],
    [
      "Je nachdem, wie das Wetter ist, fahren wir ans Meer.",
      "हवामान कसे आहे त्यानुसार आम्ही समुद्राकडे जाऊ.",
      "ये नाखडेम वी दास वेटर इस्त फारन वीअर आनस मेअर"
    ],
    [
      "Er ging, ohne dass er sich verabschiedete.",
      "निरोप न देता तो निघून गेला.",
      "एअर गिंग ओने दास एअर झिश फेरआबशीडेटे"
    ],
    [
      "Sie verbesserte ihre Deutschkenntnisse, indem sie jeden Tag las.",
      "दररोज वाचन करून तिने तिचे जर्मन सुधारले.",
      "झी फेरबेसरटे इरे डॉइचकेन्टनिसे इंडेम झी येडन टाक लास"
    ]
  ],
  "quiz": [
    {
      "q": "sofern चा अर्थ?",
      "options": [
        "जर / या अटीवर",
        "विशेषतः कारण",
        "याउलट"
      ],
      "a": 0,
      "why": "sofern = provided that."
    },
    {
      "q": "zumal चा अर्थ?",
      "options": [
        "विशेषतः कारण",
        "जरी",
        "नाहीतर"
      ],
      "a": 0,
      "why": "zumal कारण अधिक ठळक करतो."
    },
    {
      "q": "indem चा अर्थ?",
      "options": [
        "करून / अशा प्रकारे",
        "याउलट",
        "तरीसुद्धा"
      ],
      "a": 0,
      "why": "indem पद्धत किंवा मार्ग दाखवतो."
    },
    {
      "q": "wohingegen कशासाठी वापरतात?",
      "options": [
        "विरोध दाखवण्यासाठी",
        "कारण सांगण्यासाठी",
        "वेळ सांगण्यासाठी"
      ],
      "a": 0,
      "why": "दोन गोष्टींची तुलना किंवा विरोध."
    },
    {
      "q": "wenngleich चा अर्थ?",
      "options": [
        "जरी",
        "जर",
        "म्हणून"
      ],
      "a": 0,
      "why": "Formal obwohl सारखा connector."
    },
    {
      "q": "je nachdem चा अर्थ?",
      "options": [
        "परिस्थितीनुसार",
        "त्यामुळे",
        "त्यापूर्वी"
      ],
      "a": 0,
      "why": "depending on."
    },
    {
      "q": "ohne dass नंतर verb कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Subordinate clause मध्ये verb शेवटी."
    },
    {
      "q": "Man lernt, ___ man übt.",
      "options": [
        "indem",
        "wohingegen",
        "zumal"
      ],
      "a": 0,
      "why": "indem पद्धत दाखवतो."
    },
    {
      "q": "___ du Zeit hast, ruf mich an.",
      "options": [
        "Sofern",
        "Wohingegen",
        "Zumal"
      ],
      "a": 0,
      "why": "Sofern = if/provided that."
    },
    {
      "q": "Advanced connectors चा उपयोग कशासाठी?",
      "options": [
        "अधिक अचूक आणि गुंतागुंतीचे विचार जोडण्यासाठी",
        "फक्त greetings साठी",
        "फक्त nouns तयार करण्यासाठी"
      ],
      "a": 0,
      "why": "B2 मध्ये complex ideas जोडण्यासाठी."
    }
  ]
},
{
  "id": "b2-relative-complex",
  "title": "B2.6 – Komplexe Relativsätze",
  "intro": "B2 मध्ये relative clauses अधिक complex होतात. Prepositions, was, worüber आणि wer यांचा वापर करून व्यक्ती किंवा वस्तूंबद्दल अचूक माहिती देता येते.",
  "rules": [
    "Relative pronoun चा gender आणि number मुख्य noun वर अवलंबून असतो.",
    "Relative clause मधील verb शेवटी येतो.",
    "Preposition + relative pronoun वापरतात: mit dem, über die, auf das.",
    "Was हे alles, etwas, nichts आणि superlative नंतर वापरता येते.",
    "Wer हा अनिश्चित व्यक्तीसाठी वापरला जातो: Wer viel übt, macht Fortschritte.",
    "wo(r) + preposition वस्तूंबद्दल प्रश्न किंवा संबंध दाखवते: worüber, womit.",
    "Relative pronoun चे case हे relative clause मधील त्याच्या कामावर ठरते.",
    "Relative clause comma ने वेगळा केला जातो."
  ],
  "examples": [
    [
      "Das ist der Kollege, mit dem ich zusammenarbeite.",
      "हा तो सहकारी आहे ज्याच्यासोबत मी काम करतो.",
      "दास इस्त डेर कोलेगे मिट डेम इख त्सुझामेनआर्बाइते"
    ],
    [
      "Die Frage, über die wir sprechen, ist wichtig.",
      "ज्या प्रश्नाबद्दल आपण बोलत आहोत तो महत्त्वाचा आहे.",
      "डी फ्रागे यूबर डी वीअर श्प्रेखन इस्त विख्टिश"
    ],
    [
      "Alles, was du sagst, ist interessant.",
      "तू जे काही सांगतोस ते मनोरंजक आहे.",
      "आलेस वास डू झाक्स्ट इस्त इंटरेसांट"
    ],
    [
      "Das ist das Beste, was ich je erlebt habe.",
      "मी आजपर्यंत अनुभवलेली ही सर्वात चांगली गोष्ट आहे.",
      "दास इस्त दास बेस्टे वास इख ये एरलेप्ट हाबे"
    ],
    [
      "Wer regelmäßig trainiert, wird stärker.",
      "जो नियमित सराव करतो तो अधिक मजबूत होतो.",
      "वेअर रेगेलमेसिश ट्रेनिअर्ट वीर्ड श्टेर्कर"
    ],
    [
      "Ich weiß nicht, worüber sie sich ärgert.",
      "ती कशाबद्दल रागावली आहे हे मला माहीत नाही.",
      "इख वाइस निश्ट वोऱ्यूबर झी झिश एरगर्ट"
    ],
    [
      "Der Mann, dessen Auto gestohlen wurde, ist mein Nachbar.",
      "ज्याची कार चोरीला गेली तो माणूस माझा शेजारी आहे.",
      "डेर मान डेसेन आउटो गेश्टोलन वुर्डे इस्त माइन नाखबार"
    ],
    [
      "Die Mitarbeiterin, der ich geholfen habe, bedankt sich.",
      "ज्या महिला कर्मचाऱ्याला मी मदत केली तिने आभार मानले.",
      "डी मिटआर्बायटेरिन देर इख गेहोल्फन हाबे बेडांक्ट झिश"
    ]
  ],
  "quiz": [
    {
      "q": "Relative clause मधील verb कुठे येतो?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Relative clause मध्ये conjugated verb शेवटी येतो."
    },
    {
      "q": "Relative pronoun चे gender कशावर ठरते?",
      "options": [
        "मुख्य noun वर",
        "क्रियापदावर",
        "वाक्याच्या लांबीवर"
      ],
      "a": 0,
      "why": "Gender आणि number मुख्य noun वर अवलंबून असतात."
    },
    {
      "q": "Alles, ___ du sagst, ist gut.",
      "options": [
        "was",
        "wer",
        "wem"
      ],
      "a": 0,
      "why": "Alles नंतर was वापरतात."
    },
    {
      "q": "Wer viel übt, ___ Fortschritte.",
      "options": [
        "macht",
        "machen",
        "machst"
      ],
      "a": 0,
      "why": "Wer हा singular अर्थाने वापरला जातो."
    },
    {
      "q": "Preposition + relative pronoun चे उदाहरण?",
      "options": [
        "mit dem",
        "mit wer",
        "mit was der"
      ],
      "a": 0,
      "why": "व्यक्तीसाठी mit dem योग्य आहे."
    },
    {
      "q": "Worüber चा अर्थ?",
      "options": [
        "कशाबद्दल",
        "कोणासोबत",
        "कशासाठी"
      ],
      "a": 0,
      "why": "worüber = about what."
    },
    {
      "q": "Relative clause कशाने वेगळा करतात?",
      "options": [
        "Comma",
        "Colon",
        "Question mark"
      ],
      "a": 0,
      "why": "German मध्ये relative clause आधी comma येतो."
    },
    {
      "q": "Der Mann, ___ Auto gestohlen wurde.",
      "options": [
        "dessen",
        "dem",
        "den"
      ],
      "a": 0,
      "why": "मालकी दाखवण्यासाठी dessen."
    },
    {
      "q": "Ich weiß nicht, ___ sie sich ärgert.",
      "options": [
        "worüber",
        "womit",
        "wohin"
      ],
      "a": 0,
      "why": "ärgern über etwas; worüber = कशाबद्दल."
    },
    {
      "q": "Relative clause चा उपयोग?",
      "options": [
        "Noun बद्दल अधिक माहिती देण्यासाठी",
        "फक्त आदेश देण्यासाठी",
        "फक्त काळ बदलण्यासाठी"
      ],
      "a": 0,
      "why": "Relative clause noun चे वर्णन करतो."
    }
  ]
},
{
  "id": "b2-infinitiv-advanced",
  "title": "B2.7 – Erweiterte Infinitivkonstruktionen",
  "intro": "Infinitivkonstruktionen वापरून German मध्ये विचार अधिक compact आणि formal पद्धतीने मांडता येतात. um...zu, ohne...zu आणि anstatt...zu यांचा योग्य वापर महत्त्वाचा आहे.",
  "rules": [
    "um...zu = एखादे काम करण्याच्या उद्देशाने.",
    "ohne...zu = एखादी गोष्ट न करता.",
    "anstatt...zu = एखादी गोष्ट करण्याऐवजी.",
    "zu + Infinitiv मध्ये zu हे infinitive च्या आधी येते.",
    "Separable verbs मध्ये zu prefix आणि verb यांच्या मध्ये येते: einzukaufen → einzukaufen.",
    "Modal verbs सोबत दुसरा infinitive आल्यास सामान्यतः zu वापरत नाही.",
    "Ich hoffe, die Prüfung zu bestehen = मला परीक्षा पास होण्याची आशा आहे.",
    "Infinitiv construction चा subject मुख्य वाक्याच्या subject सारखाच असणे सामान्य आहे; subject वेगळा असल्यास dass clause अधिक योग्य असतो."
  ],
  "examples": [
    [
      "Ich lerne Deutsch, um in Deutschland zu studieren.",
      "जर्मनीमध्ये शिक्षण घेण्यासाठी मी जर्मन शिकतो.",
      "इख लेर्ने डॉइच उम इन डॉइचलांड त्सू श्टुडिअरन"
    ],
    [
      "Sie ging, ohne sich zu verabschieden.",
      "निरोप न घेता ती निघून गेली.",
      "झी गिंग ओने झिश त्सू फेरआबशीडन"
    ],
    [
      "Anstatt zu lernen, spielte er Videospiele.",
      "अभ्यास करण्याऐवजी तो व्हिडिओ गेम खेळला.",
      "अन्श्टाट त्सू लेर्नन श्पील्टे एअर वीडिओश्पीले"
    ],
    [
      "Ich hoffe, bald eine Antwort zu bekommen.",
      "मला लवकर उत्तर मिळण्याची आशा आहे.",
      "इख होफे बाल्ट आयने आंटवोर्ट त्सू बेकॉमन"
    ],
    [
      "Er hat vergessen, die Tür abzuschließen.",
      "तो दरवाजाला कुलूप लावायला विसरला.",
      "एअर हाट फेरगेसन डी ट्यूअर आप्त्सुश्लीसन"
    ],
    [
      "Sie versucht, ihre Aussprache zu verbessern.",
      "ती तिचे उच्चार सुधारण्याचा प्रयत्न करते.",
      "झी फेरझूख्ट इरे आउसश्प्राखे त्सू फेरबेसर्न"
    ],
    [
      "Es ist wichtig, regelmäßig zu üben.",
      "नियमित सराव करणे महत्त्वाचे आहे.",
      "एस इस्त विख्टिश रेगेलमेसिश त्सू यूबन"
    ],
    [
      "Er ging, ohne ein Wort zu sagen.",
      "एक शब्दही न बोलता तो निघून गेला.",
      "एअर गिंग ओने आइन वॉर्ट त्सू झागन"
    ]
  ],
  "quiz": [
    {
      "q": "um...zu कशासाठी वापरतात?",
      "options": [
        "उद्देश दाखवण्यासाठी",
        "विरोध दाखवण्यासाठी",
        "भूतकाळासाठी"
      ],
      "a": 0,
      "why": "um...zu = in order to."
    },
    {
      "q": "ohne...zu चा अर्थ?",
      "options": [
        "न करता",
        "करण्यासाठी",
        "केल्यानंतर"
      ],
      "a": 0,
      "why": "ohne...zu = without doing."
    },
    {
      "q": "anstatt...zu चा अर्थ?",
      "options": [
        "करण्याऐवजी",
        "करण्यासाठी",
        "कारण"
      ],
      "a": 0,
      "why": "anstatt...zu = instead of doing."
    },
    {
      "q": "Ich lerne Deutsch, ___ in Berlin zu arbeiten.",
      "options": [
        "um",
        "ohne",
        "anstatt"
      ],
      "a": 0,
      "why": "काम करण्याचा उद्देश आहे."
    },
    {
      "q": "Separable verb einkaufen मध्ये zu कुठे येते?",
      "options": [
        "einzukaufen",
        "zu einkaufen",
        "einkaufen zu"
      ],
      "a": 0,
      "why": "Prefix आणि verb मध्ये zu येते."
    },
    {
      "q": "Modal verb सोबत दुसरा infinitive आल्यास?",
      "options": [
        "सामान्यतः zu लागत नाही",
        "नेहमी zu लागते",
        "verb काढून टाकतात"
      ],
      "a": 0,
      "why": "उदा. Ich kann schwimmen."
    },
    {
      "q": "Es ist wichtig, Deutsch ___ lernen.",
      "options": [
        "zu",
        "mit",
        "bei"
      ],
      "a": 0,
      "why": "zu lernen योग्य आहे."
    },
    {
      "q": "Sie ging, ohne ___ verabschieden.",
      "options": [
        "sich zu",
        "zu sich",
        "sich"
      ],
      "a": 0,
      "why": "Reflexive pronoun + zu + infinitive."
    },
    {
      "q": "Anstatt ___, spielte er.",
      "options": [
        "zu lernen",
        "lernen zu",
        "lernt"
      ],
      "a": 0,
      "why": "anstatt zu + infinitive."
    },
    {
      "q": "Infinitivkonstruktion चा फायदा?",
      "options": [
        "वाक्य compact बनते",
        "नेहमी प्रश्न बनतो",
        "noun plural होतो"
      ],
      "a": 0,
      "why": "विचार कमी शब्दांत मांडता येतो."
    }
  ]
},
{
  "id": "b2-advanced-conjunctions",
  "title": "B2.8 – Erweiterte Konjunktionen",
  "intro": "Advanced conjunctions वापरून अट, मर्यादा, विरोध आणि कारण अधिक अचूकपणे सांगता येते. Formal writing आणि discussions मध्ये त्यांचा उपयोग होतो.",
  "rules": [
    "sofern = जर / या अटीवर.",
    "falls = जर असे झाले तर; शक्यता असलेली अट.",
    "solange = जोपर्यंत.",
    "während = जेव्हा किंवा याउलट, context नुसार.",
    "wohingegen = याउलट; दोन गोष्टींमधील विरोध.",
    "zumal = विशेषतः कारण.",
    "so dass / sodass = असा परिणाम की.",
    "Subordinate conjunction नंतर conjugated verb शेवटी येतो."
  ],
  "examples": [
    [
      "Falls du Hilfe brauchst, kannst du mich anrufen.",
      "तुला मदत हवी असल्यास तू मला फोन करू शकतोस.",
      "फाल्स डू हिल्फे ब्राउख्स्ट कांस्ट डू मिख आनरूफन"
    ],
    [
      "Solange du übst, wirst du Fortschritte machen.",
      "जोपर्यंत तू सराव करशील तोपर्यंत तुझी प्रगती होईल.",
      "झोलांगे डू यूब्स्ट वीर्स्ट डू फोर्टश्रीटे माखन"
    ],
    [
      "Während ich koche, hört mein Bruder Musik.",
      "मी स्वयंपाक करत असताना माझा भाऊ संगीत ऐकतो.",
      "वेरेन्ड इख कोखे ह्योर्ट माइन ब्रूडर मुझीक"
    ],
    [
      "Er arbeitet sorgfältig, wohingegen sein Kollege sehr schnell arbeitet.",
      "तो काळजीपूर्वक काम करतो, तर त्याचा सहकारी खूप वेगाने काम करतो.",
      "एअर आर्बायटेट झॉर्गफेल्टिश वोहिंगेगेन झाइन कोलेगे झेअर श्नेल आर्बायटेट"
    ],
    [
      "Wir nehmen einen Regenschirm mit, zumal es stark regnet.",
      "आम्ही छत्री घेऊन जातो, विशेषतः कारण जोरात पाऊस पडतो.",
      "वीअर नेमन आयनन रेगेन्शिर्म मिट त्सुमाल एस श्टार्क रेग्नेट"
    ],
    [
      "Die Erklärung war so klar, dass alle sie verstanden.",
      "स्पष्टीकरण इतके स्पष्ट होते की सर्वांना ते समजले.",
      "डी एरक्लेअरुंग वार जो क्लार दास आले झी फेरश्टांडन"
    ],
    [
      "Sofern alle zustimmen, beginnen wir morgen.",
      "सर्वांनी मान्य केल्यास आपण उद्या सुरुवात करू.",
      "जोफेर्न आले त्सूश्टिमन बेगिनन वीअर मॉर्गन"
    ],
    [
      "Er blieb ruhig, obwohl die Situation schwierig war.",
      "परिस्थिती कठीण असूनही तो शांत राहिला.",
      "एअर ब्लाइप रूइश ओबवोल डी झितुआत्सिओन श्वीयरिश वार"
    ]
  ],
  "quiz": [
    {
      "q": "falls चा अर्थ?",
      "options": [
        "जर असे झाले तर",
        "विशेषतः कारण",
        "जोपर्यंत"
      ],
      "a": 0,
      "why": "falls = if / in case."
    },
    {
      "q": "solange चा अर्थ?",
      "options": [
        "जोपर्यंत",
        "याउलट",
        "म्हणून"
      ],
      "a": 0,
      "why": "solange = as long as."
    },
    {
      "q": "während कोणता अर्थ देऊ शकतो?",
      "options": [
        "जेव्हा / याउलट",
        "फक्त कारण",
        "फक्त उद्देश"
      ],
      "a": 0,
      "why": "Context नुसार while किंवा whereas."
    },
    {
      "q": "wohingegen कशासाठी?",
      "options": [
        "विरोधासाठी",
        "उद्देशासाठी",
        "वेळेसाठी"
      ],
      "a": 0,
      "why": "दोन गोष्टींची तुलना किंवा विरोध."
    },
    {
      "q": "zumal चा अर्थ?",
      "options": [
        "विशेषतः कारण",
        "जर",
        "जोपर्यंत"
      ],
      "a": 0,
      "why": "कारण अधिक ठळक करतो."
    },
    {
      "q": "sodass चा अर्थ?",
      "options": [
        "असा परिणाम की",
        "करण्याऐवजी",
        "जर"
      ],
      "a": 0,
      "why": "Result clause जोडतो."
    },
    {
      "q": "Subordinate conjunction नंतर verb कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Subordinate clause मध्ये verb शेवटी."
    },
    {
      "q": "___ du Zeit hast, besuch mich.",
      "options": [
        "Falls",
        "Wohingegen",
        "Zumal"
      ],
      "a": 0,
      "why": "Falls = जर वेळ असेल तर."
    },
    {
      "q": "___ ich lerne, hört meine Schwester Musik.",
      "options": [
        "Während",
        "Sodass",
        "Zumal"
      ],
      "a": 0,
      "why": "Während = while."
    },
    {
      "q": "Advanced conjunctions कशासाठी?",
      "options": [
        "Complex विचार जोडण्यासाठी",
        "फक्त greetings साठी",
        "फक्त nouns साठी"
      ],
      "a": 0,
      "why": "B2 मध्ये विचार अधिक अचूकपणे जोडतात."
    }
  ]
},
{
  "id": "b2-causal-concessive-consecutive",
  "title": "B2.9 – Kausale, Konzessive & Konsekutive Sätze",
  "intro": "कारण, विरोध आणि परिणाम दाखवणारी वाक्यरचना B2 मध्ये महत्त्वाची आहे. कारण आणि परिणाम यांमधील फरक समजून घेणे गरजेचे आहे.",
  "rules": [
    "da आणि weil कारण सांगतात; subordinate clause मध्ये verb शेवटी येतो.",
    "denn कारण सांगतो; denn नंतर सामान्य word order राहतो.",
    "obwohl आणि obgleich विरोध दाखवतात; verb शेवटी येतो.",
    "trotzdem आणि dennoch मुख्य वाक्य जोडतात; त्यानंतर verb लगेच येतो.",
    "sodass / so ... dass परिणाम दाखवतात.",
    "deshalb, daher आणि folglich परिणाम सांगतात; त्यानंतर verb लगेच येतो.",
    "wegen + Genitiv कारण दाखवतो.",
    "संदर्भानुसार योग्य connector निवडणे महत्त्वाचे आहे."
  ],
  "examples": [
    [
      "Da ich krank bin, bleibe ich zu Hause.",
      "मी आजारी असल्यामुळे घरी राहतो.",
      "दा इख क्रांक बिन ब्लाइबे इख त्सू हाउझे"
    ],
    [
      "Ich bleibe zu Hause, denn ich bin krank.",
      "मी घरी राहतो, कारण मी आजारी आहे.",
      "इख ब्लाइबे त्सू हाउझे डेन इख बिन क्रांक"
    ],
    [
      "Obwohl es regnet, gehen wir spazieren.",
      "पाऊस पडत असूनही आम्ही फिरायला जातो.",
      "ओबवोल एस रेग्नेट गेहेन वीअर श्पात्सीरेन"
    ],
    [
      "Es regnet stark, trotzdem gehen wir hinaus.",
      "जोरात पाऊस पडतो, तरीही आम्ही बाहेर जातो.",
      "एस रेग्नेट श्टार्क ट्रोट्सडेम गेहेन वीअर हिनाउस"
    ],
    [
      "Er sprach so leise, dass niemand ihn hörte.",
      "तो इतक्या हळू आवाजात बोलला की कोणी त्याला ऐकले नाही.",
      "एअर श्प्राख जो लाइझे दास नीमान्ट ईन ह्योर्टे"
    ],
    [
      "Sie hat viel geübt, deshalb spricht sie sicherer.",
      "तिने खूप सराव केला, त्यामुळे ती अधिक आत्मविश्वासाने बोलते.",
      "झी हाट फील गेयूब्ट डेसहाल्प श्प्रिख्ट झी झिखरर"
    ],
    [
      "Wegen des Staus kamen wir zu spät.",
      "वाहतूक कोंडीमुळे आम्ही उशिरा पोहोचलो.",
      "वेगेन डेस श्टाउस कामेन वीअर त्सू श्पेट"
    ],
    [
      "Obgleich die Aufgabe schwierig war, löste er sie.",
      "काम कठीण असूनही त्याने ते सोडवले.",
      "ओबग्लाइख डी आउफगाबे श्वीयरिश वार ल्योज्टे एअर झी"
    ]
  ],
  "quiz": [
    {
      "q": "da आणि weil काय दाखवतात?",
      "options": [
        "कारण",
        "परिणाम",
        "विरोध"
      ],
      "a": 0,
      "why": "दोन्ही causal conjunctions आहेत."
    },
    {
      "q": "denn नंतर word order कसा असतो?",
      "options": [
        "Normal main-clause order",
        "Verb शेवटी",
        "Verb सुरुवातीला"
      ],
      "a": 0,
      "why": "denn coordinating conjunction आहे."
    },
    {
      "q": "obwohl चा अर्थ?",
      "options": [
        "जरी",
        "म्हणून",
        "कारण"
      ],
      "a": 0,
      "why": "obwohl विरोध दाखवतो."
    },
    {
      "q": "trotzdem नंतर verb कुठे येतो?",
      "options": [
        "लगेच दुसऱ्या स्थानी",
        "शेवटी",
        "सुरुवातीला"
      ],
      "a": 0,
      "why": "Trotzdem + verb + subject."
    },
    {
      "q": "sodass काय दाखवतो?",
      "options": [
        "परिणाम",
        "कारण",
        "अट"
      ],
      "a": 0,
      "why": "sodass result clause जोडतो."
    },
    {
      "q": "deshalb चा अर्थ?",
      "options": [
        "त्यामुळे",
        "जरी",
        "जोपर्यंत"
      ],
      "a": 0,
      "why": "deshalb परिणाम दाखवतो."
    },
    {
      "q": "wegen कोणत्या case सोबत वापरतात?",
      "options": [
        "Genitiv",
        "Nominativ",
        "फक्त Dativ"
      ],
      "a": 0,
      "why": "Standard formal German मध्ये wegen + Genitiv."
    },
    {
      "q": "___ ich müde bin, arbeite ich weiter.",
      "options": [
        "Obwohl",
        "Deshalb",
        "Denn"
      ],
      "a": 0,
      "why": "जरी थकलो असलो तरी काम करतो."
    },
    {
      "q": "Es gab einen Stau, ___ kamen wir spät.",
      "options": [
        "deshalb",
        "obwohl",
        "weil"
      ],
      "a": 0,
      "why": "परिणाम दाखवण्यासाठी deshalb."
    },
    {
      "q": "कारण आणि परिणाम यांत फरक का महत्त्वाचा?",
      "options": [
        "योग्य connector निवडण्यासाठी",
        "plural बनवण्यासाठी",
        "pronunciation बदलण्यासाठी"
      ],
      "a": 0,
      "why": "अर्थ स्पष्ट ठेवण्यासाठी."
    }
  ]
},
{
  "id": "b2-modalpartikeln",
  "title": "B2.10 – Modalpartikeln",
  "intro": "doch, ja, eben, halt, wohl आणि mal हे छोटे शब्द German बोलणे अधिक natural बनवतात. त्यांचा अर्थ context, आवाज आणि परिस्थितीनुसार बदलतो.",
  "rules": [
    "doch एखाद्या नकाराला विरोध किंवा आठवण करून देण्यासाठी वापरतात.",
    "ja आधीच माहीत असलेली किंवा स्पष्ट गोष्ट दाखवू शकतो.",
    "eben आणि halt एखादी गोष्ट स्वीकारणे किंवा ती तशीच आहे हे दाखवतात.",
    "wohl अंदाज किंवा अनिश्चितता दाखवू शकतो.",
    "mal विनंती मृदू किंवा casual बनवू शकतो.",
    "Modal particles मुळे वाक्याचा basic अर्थ बदलत नाही; बोलण्याचा tone बदलतो.",
    "हे शब्द spoken German मध्ये जास्त वापरले जातात.",
    "योग्य अर्थ समजण्यासाठी पूर्ण context ऐकणे आवश्यक आहे."
  ],
  "examples": [
    [
      "Komm doch mit!",
      "अरे, तूही सोबत चल ना!",
      "कॉम दोख मिट"
    ],
    [
      "Das weißt du ja schon.",
      "हे तुला आधीपासूनच माहीत आहे.",
      "दास वाइस्ट डू या शोन"
    ],
    [
      "So ist das eben.",
      "हे असंच आहे.",
      "जो इस्त दास एबन"
    ],
    [
      "Dann machen wir es halt morgen.",
      "मग आपण ते उद्या करूया.",
      "दान माखन वीअर एस हाल्ट मॉर्गन"
    ],
    [
      "Er ist wohl noch unterwegs.",
      "बहुतेक तो अजून रस्त्यात आहे.",
      "एअर इस्त वोल नोख उन्टरवेग्स"
    ],
    [
      "Schau mal, wie schön das ist!",
      "जरा बघ, हे किती सुंदर आहे!",
      "शाउ माल वी शोन दास इस्त"
    ],
    [
      "Kannst du mir mal helfen?",
      "तू मला जरा मदत करू शकशील का?",
      "कांस्ट डू मीर माल हेल्फन"
    ],
    [
      "Das ist doch unglaublich!",
      "अरे, हे तर अविश्वसनीय आहे!",
      "दास इस्त दोख उनग्लाउप्लिश"
    ]
  ],
  "quiz": [
    {
      "q": "doch कोणता भाव दाखवू शकतो?",
      "options": [
        "विरोध किंवा आठवण",
        "फक्त भविष्य",
        "फक्त कारण"
      ],
      "a": 0,
      "why": "doch नकाराला विरोध किंवा जोर देऊ शकतो."
    },
    {
      "q": "ja modal particle म्हणून काय दाखवू शकतो?",
      "options": [
        "आधीच माहीत असलेली गोष्ट",
        "भविष्यकाळ",
        "plural"
      ],
      "a": 0,
      "why": "ja common knowledge दाखवू शकतो."
    },
    {
      "q": "eben आणि halt साधारण काय दाखवतात?",
      "options": [
        "स्वीकार किंवा परिस्थिती तशीच आहे",
        "प्रश्न",
        "आज्ञा"
      ],
      "a": 0,
      "why": "एखादी गोष्ट स्वीकारण्याचा tone."
    },
    {
      "q": "wohl चा modal अर्थ?",
      "options": [
        "बहुतेक / अंदाज",
        "नक्कीच",
        "कधीच नाही"
      ],
      "a": 0,
      "why": "wohl uncertainty किंवा assumption दाखवतो."
    },
    {
      "q": "mal विनंतीला कसे बनवू शकतो?",
      "options": [
        "अधिक मृदू आणि casual",
        "अधिक कठोर",
        "भूतकाळात"
      ],
      "a": 0,
      "why": "Kannst du mir mal helfen? ही मृदू विनंती आहे."
    },
    {
      "q": "Modalpartikeln कुठे जास्त वापरतात?",
      "options": [
        "Spoken German",
        "फक्त गणितात",
        "फक्त नामांमध्ये"
      ],
      "a": 0,
      "why": "बोलण्यात tone natural करण्यासाठी."
    },
    {
      "q": "Komm doch mit! चा भाव?",
      "options": [
        "सोबत ये ना!",
        "कधीही येऊ नको",
        "तू आला होतास"
      ],
      "a": 0,
      "why": "doch invitation ला जोर देतो."
    },
    {
      "q": "Das weißt du ja schon म्हणजे?",
      "options": [
        "हे तुला आधीच माहीत आहे",
        "तुला काहीच माहीत नाही",
        "तू उद्या शिकशील"
      ],
      "a": 0,
      "why": "ja आधीच माहीत असलेली गोष्ट दाखवतो."
    },
    {
      "q": "Er ist wohl unterwegs म्हणजे?",
      "options": [
        "बहुतेक तो रस्त्यात आहे",
        "तो नक्की घरी आहे",
        "तो कधीच जाणार नाही"
      ],
      "a": 0,
      "why": "wohl अंदाज दाखवतो."
    },
    {
      "q": "Modal particles चा अर्थ कशावर अवलंबून असतो?",
      "options": [
        "Context आणि tone",
        "फक्त spelling",
        "फक्त noun gender"
      ],
      "a": 0,
      "why": "परिस्थिती आणि बोलण्याचा tone महत्त्वाचा आहे."
    }
  ]
},
{
  "id": "b2-declension-advanced",
  "title": "B2.11 – Erweiterte Deklination",
  "intro": "German मध्ये adjective आणि noun चे endings article, gender, number आणि case नुसार बदलतात. B2 मध्ये mixed आणि complex noun phrases समजणे महत्त्वाचे आहे.",
  "rules": [
    "Definite article नंतर adjective ला weak ending लागते: der interessante Film.",
    "Indefinite article नंतर adjective ला mixed ending लागते: ein interessanter Film.",
    "Article नसताना adjective ला strong ending लागते: frischer Kaffee.",
    "Plural Dativ मध्ये noun ला अनेकदा -n लागते: mit den neuen Kollegen.",
    "Genitiv masculine आणि neuter singular मध्ये noun ला अनेकदा -(e)s लागते.",
    "Adjective endings ठरवताना article आधीच gender, number आणि case दाखवतो का हे पाहा.",
    "mehrere, viele आणि einige सारख्या शब्दांनंतर adjective endings लक्षात घ्या.",
    "एकाच noun phrase मध्ये अनेक adjectives असतील तर सर्व adjectives योग्य ending घेतात."
  ],
  "examples": [
    [
      "Der interessante Vortrag dauerte zwei Stunden.",
      "मनोरंजक भाषण दोन तास चालले.",
      "डेर इंटरेसांटे फोरट्राक डाउअर्टे त्स्वाय श्टुंडन"
    ],
    [
      "Ich habe einen interessanten Artikel gelesen.",
      "मी एक मनोरंजक लेख वाचला.",
      "इख हाबे आयनन इंटरेसांटन आर्टिकल गेलेझन"
    ],
    [
      "Frisches Gemüse ist gesund.",
      "ताज्या भाज्या आरोग्यासाठी चांगल्या आहेत.",
      "फ्रिशेस गेम्यूझे इस्त गेझुंट"
    ],
    [
      "Mit den neuen Kollegen arbeite ich gern.",
      "नवीन सहकाऱ्यांसोबत मला काम करायला आवडते.",
      "मिट डेन नॉयएन कोलेगन आर्बाइते इख गेर्न"
    ],
    [
      "Wegen des starken Regens blieb die Straße leer.",
      "जोरदार पावसामुळे रस्ता रिकामा राहिला.",
      "वेगेन डेस श्टार्कन रेगन्स ब्लाइप डी श्ट्रासे लेअर"
    ],
    [
      "Sie trägt ein elegantes schwarzes Kleid.",
      "तिने एक आकर्षक काळा ड्रेस घातला आहे.",
      "झी ट्रेग्ट आइन एलेगांटेस श्वार्त्सेस क्लाइड"
    ],
    [
      "Viele internationale Studenten besuchen den Kurs.",
      "अनेक आंतरराष्ट्रीय विद्यार्थी हा कोर्स करतात.",
      "फीले इंटरनात्सिओनाले श्टुडेंटन बेझूखन डेन कुर्स"
    ],
    [
      "Die Meinung erfahrener Fachleute ist wichtig.",
      "अनुभवी तज्ज्ञांचे मत महत्त्वाचे आहे.",
      "डी मायनुंग एरफारेनर फाखलॉयटे इस्त विख्टिश"
    ]
  ],
  "quiz": [
    {
      "q": "Definite article नंतर सामान्यतः कोणते adjective ending येते?",
      "options": [
        "Weak ending",
        "Strong ending",
        "Infinitive"
      ],
      "a": 0,
      "why": "Der interessante Film मध्ये -e ending आहे."
    },
    {
      "q": "Ein ___ Film.",
      "options": [
        "interessanter",
        "interessante",
        "interessanten"
      ],
      "a": 0,
      "why": "Masculine Nominativ मध्ये mixed ending -er."
    },
    {
      "q": "___ Kaffee ist lecker.",
      "options": [
        "Frischer",
        "Frische",
        "Frischen"
      ],
      "a": 0,
      "why": "Article नसताना masculine Nominativ strong ending -er."
    },
    {
      "q": "mit den neuen ___",
      "options": [
        "Kollegen",
        "Kollege",
        "Kolleg"
      ],
      "a": 0,
      "why": "Dativ plural मध्ये अनेक nouns ला -n लागते."
    },
    {
      "q": "Wegen des stark___ Regens.",
      "options": [
        "en",
        "e",
        "er"
      ],
      "a": 0,
      "why": "Genitiv masculine adjective ending -en."
    },
    {
      "q": "Adjective ending कशावर अवलंबून असते?",
      "options": [
        "Gender, number आणि case",
        "फक्त tense",
        "फक्त pronunciation"
      ],
      "a": 0,
      "why": "तीनही गोष्टी महत्त्वाच्या आहेत."
    },
    {
      "q": "Sie trägt ein ___ Kleid.",
      "options": [
        "elegantes",
        "eleganter",
        "elegante"
      ],
      "a": 0,
      "why": "Neuter Akkusativ indefinite article नंतर -es."
    },
    {
      "q": "Viele international___ Studenten.",
      "options": [
        "e",
        "en",
        "er"
      ],
      "a": 0,
      "why": "Plural मध्ये viele नंतर adjective ending -e."
    },
    {
      "q": "Adjective endings चा उपयोग काय?",
      "options": [
        "Noun phrase मधील grammatical माहिती दाखवणे",
        "फक्त काळ बदलणे",
        "प्रश्न तयार करणे"
      ],
      "a": 0,
      "why": "Gender, number आणि case ओळखण्यास मदत होते."
    },
    {
      "q": "योग्य वाक्य निवडा.",
      "options": [
        "Die neuen Bücher sind interessant.",
        "Die neue Bücher sind interessant.",
        "Die neuen Buch sind interessant."
      ],
      "a": 0,
      "why": "Bücher plural असल्यामुळे die neuen योग्य आहे."
    }
  ]
},
{
  "id": "b2-word-order",
  "title": "B2.12 – Komplexe Wortstellung",
  "intro": "German मध्ये वाक्यातील शब्दांचा क्रम अर्थावर आणि emphasis वर परिणाम करतो. B2 मध्ये मुख्य वाक्य, subordinate clause आणि अनेक objects असलेली वाक्ये योग्य प्रकारे तयार करणे महत्त्वाचे आहे.",
  "rules": [
    "Main clause मध्ये conjugated verb सामान्यतः दुसऱ्या position वर असतो.",
    "Subordinate clause मध्ये conjugated verb शेवटी येतो.",
    "Subordinate clause आधी आल्यास main clause मध्ये verb लगेच येतो.",
    "दोन objects असताना pronouns अनेकदा nouns आधी येतात.",
    "Time, manner आणि place यांचा सामान्य क्रम: Temporal, Kausal, Modal, Lokal.",
    "एखाद्या शब्दावर emphasis देण्यासाठी तो वाक्याच्या सुरुवातीला आणता येतो; verb दुसऱ्या position वर राहतो.",
    "Infinitive आणि participle असलेल्या रचनांमध्ये verb cluster शेवटी येऊ शकतो.",
    "Word order बदलताना प्रत्येक clause मधील conjugated verb ची position तपासा."
  ],
  "examples": [
    [
      "Morgen werde ich meiner Schwester das Buch geben.",
      "उद्या मी माझ्या बहिणीला पुस्तक देईन.",
      "मॉर्गन वेर्डे इख मायनर श्वेस्टर दास बुख गेबन"
    ],
    [
      "Weil ich müde bin, gehe ich früh schlafen.",
      "मी थकलो असल्यामुळे लवकर झोपायला जातो.",
      "वाइल इख म्यूडे बिन गेहे इख फ्र्यू श्लाफन"
    ],
    [
      "Ich habe gestern wegen des Wetters zu Hause gearbeitet.",
      "काल हवामानामुळे मी घरी काम केले.",
      "इख हाबे गेस्टर्न वेगेन डेस वेटर्स त्सू हाउझे गेआर्बायटेट"
    ],
    [
      "Den Bericht hat meine Kollegin bereits geschrieben.",
      "तो अहवाल माझ्या सहकाऱ्याने आधीच लिहिला आहे.",
      "डेन बेरिख्ट हाट मायने कोलेगिन बेराइट्स गेश्रीबन"
    ],
    [
      "Wenn du Zeit hast, können wir gemeinsam lernen.",
      "तुझ्याकडे वेळ असेल तर आपण एकत्र अभ्यास करू शकतो.",
      "वेन डू त्साइट हास्ट क्योनन वीअर गेमेंझाम लेर्नन"
    ],
    [
      "Heute möchte ich besonders viel üben.",
      "आज मला विशेषतः खूप सराव करायचा आहे.",
      "हॉयटे म्योष्टे इख बेजोन्डर्स फील यूबन"
    ],
    [
      "Ich glaube, dass er uns morgen besuchen wird.",
      "मला वाटते की तो उद्या आम्हाला भेटायला येईल.",
      "इख ग्लाउबे दास एअर उन्स मॉर्गन बेझूखन वीर्ड"
    ],
    [
      "Das Geschenk hat sie ihrem Bruder gestern gegeben.",
      "तिने काल तिच्या भावाला भेटवस्तू दिली.",
      "दास गेशेंक हाट झी आयरेम ब्रूडर गेस्टर्न गेगेबन"
    ]
  ],
  "quiz": [
    {
      "q": "Main clause मध्ये conjugated verb सामान्यतः कुठे असतो?",
      "options": [
        "दुसऱ्या position वर",
        "शेवटी",
        "नेहमी सुरुवातीला"
      ],
      "a": 0,
      "why": "German main clause मध्ये verb-second rule असतो."
    },
    {
      "q": "Subordinate clause मध्ये verb कुठे येतो?",
      "options": [
        "शेवटी",
        "दुसऱ्या position वर",
        "सुरुवातीला"
      ],
      "a": 0,
      "why": "Subordinate clause मध्ये verb शेवटी येतो."
    },
    {
      "q": "Subordinate clause आधी आल्यास main clause कसा सुरू होतो?",
      "options": [
        "Verb ने",
        "Subject नेच",
        "Infinitive ने"
      ],
      "a": 0,
      "why": "उदा. Weil ich müde bin, gehe ich schlafen."
    },
    {
      "q": "सामान्य क्रम कोणता?",
      "options": [
        "Temporal – Kausal – Modal – Lokal",
        "Lokal – Modal – Temporal – Kausal",
        "Modal – Lokal – Kausal – Temporal"
      ],
      "a": 0,
      "why": "हा सामान्य TeKaMoLo क्रम आहे."
    },
    {
      "q": "Den Bericht hat meine Kollegin geschrieben. Verb कोणते?",
      "options": [
        "hat",
        "Bericht",
        "geschrieben"
      ],
      "a": 0,
      "why": "hat हे conjugated verb दुसऱ्या position वर आहे."
    },
    {
      "q": "dass clause मध्ये verb कुठे?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या position वर"
      ],
      "a": 0,
      "why": "dass subordinate conjunction आहे."
    },
    {
      "q": "Emphasis साठी एखादा शब्द सुरुवातीला आणल्यास verb कुठे राहतो?",
      "options": [
        "दुसऱ्या position वर",
        "शेवटी",
        "तिसऱ्या position वर"
      ],
      "a": 0,
      "why": "Verb-second rule कायम राहतो."
    },
    {
      "q": "Heute ___ ich besonders viel üben.",
      "options": [
        "möchte",
        "möchten",
        "möchtest"
      ],
      "a": 0,
      "why": "ich सोबत möchte योग्य आहे."
    },
    {
      "q": "Word order तपासताना सर्वात महत्त्वाचे काय?",
      "options": [
        "प्रत्येक clause मधील verb position",
        "फक्त noun चा gender",
        "फक्त article चा रंग"
      ],
      "a": 0,
      "why": "German word order मध्ये verb position महत्त्वाची आहे."
    },
    {
      "q": "योग्य वाक्य निवडा.",
      "options": [
        "Ich glaube, dass er morgen kommt.",
        "Ich glaube, dass kommt er morgen.",
        "Ich glaube, dass er kommt morgen."
      ],
      "a": 0,
      "why": "dass clause मध्ये kommt शेवटी येतो."
    }
  ]
},
{
  "id": "b2-passive-tenses",
  "title": "B2.13 – Passiv in verschiedenen Zeiten",
  "intro": "Passive voice मध्ये काम करणाऱ्या व्यक्तीपेक्षा काम किंवा कृती महत्त्वाची असते. B2 मध्ये वेगवेगळ्या काळांमध्ये Passive तयार करणे शिकूया.",
  "rules": [
    "Präsens Passiv: werden + Partizip II.",
    "Präteritum Passiv: wurde/wurden + Partizip II.",
    "Perfekt Passiv: sein + Partizip II + worden.",
    "Plusquamperfekt Passiv: war/waren + Partizip II + worden.",
    "Futur I Passiv: werden + Partizip II + werden.",
    "कृती करणारी व्यक्ती von + Dativ ने सांगता येते.",
    "साधन किंवा माध्यम durch + Akkusativ ने सांगता येते.",
    "werden चे योग्य tense आणि subject नुसार रूप निवडणे आवश्यक आहे."
  ],
  "examples": [
    [
      "Der Brief wird heute geschrieben.",
      "पत्र आज लिहिले जात आहे.",
      "डेर ब्रीफ वीर्ड हॉयटे गेश्रीबन"
    ],
    [
      "Das Haus wurde 1990 gebaut.",
      "हे घर 1990 मध्ये बांधले गेले.",
      "दास हाउस वुर्डे नॉयनत्सेनहंडर्टनॉयनत्सिश गेबाट"
    ],
    [
      "Die Aufgabe ist bereits erledigt worden.",
      "काम आधीच पूर्ण केले गेले आहे.",
      "डी आउफगाबे इस्त बेराइट्स एरलेडिश्ट वोरडन"
    ],
    [
      "Der Vertrag war vorher unterschrieben worden.",
      "करार आधीच स्वाक्षरी करून पूर्ण झाला होता.",
      "डेर फेरट्राक वार फोरहेर उन्टरश्रीबन वोरडन"
    ],
    [
      "Die Ergebnisse werden morgen veröffentlicht werden.",
      "निकाल उद्या प्रकाशित केले जातील.",
      "डी एरगेबनिसे वेर्डन मॉर्गन फेरऑफेन्टलिश्ट वेर्डन"
    ],
    [
      "Das Gebäude wird von einer bekannten Architektin entworfen.",
      "ही इमारत एका प्रसिद्ध वास्तुविशारदाकडून डिझाइन केली जात आहे.",
      "दास गेबहॉयडे वीर्ड फोन आयनर बेकांटन आर्खिटेक्टिन एंटवोर्फन"
    ],
    [
      "Die Straße wurde durch den Sturm beschädigt.",
      "वादळामुळे रस्ता खराब झाला.",
      "डी श्ट्रासे वुर्डे डुर्ख डेन श्टुर्म बेशेडिश्ट"
    ],
    [
      "Die Dokumente sind gestern verschickt worden.",
      "कागदपत्रे काल पाठवली गेली आहेत.",
      "डी डॉक्युमेंटे झिंट गेस्टर्न फेरशिक्ट वोरडन"
    ]
  ],
  "quiz": [
    {
      "q": "Präsens Passiv ची रचना?",
      "options": [
        "werden + Partizip II",
        "haben + Infinitiv",
        "sein + Infinitiv"
      ],
      "a": 0,
      "why": "उदा. wird geschrieben."
    },
    {
      "q": "Präteritum Passiv मध्ये कोणते रूप?",
      "options": [
        "wurde/wurden",
        "ist/ sind",
        "hat/ haben"
      ],
      "a": 0,
      "why": "Präteritum मध्ये wurde किंवा wurden."
    },
    {
      "q": "Perfekt Passiv ची योग्य रचना?",
      "options": [
        "sein + Partizip II + worden",
        "haben + Partizip II",
        "werden + Infinitiv"
      ],
      "a": 0,
      "why": "उदा. ist geschrieben worden."
    },
    {
      "q": "Plusquamperfekt Passiv मध्ये काय वापरतात?",
      "options": [
        "war/waren + Partizip II + worden",
        "wird + Partizip II",
        "hat + Infinitiv"
      ],
      "a": 0,
      "why": "उदा. war gebaut worden."
    },
    {
      "q": "Futur I Passiv ची रचना?",
      "options": [
        "werden + Partizip II + werden",
        "sein + Partizip II",
        "haben + Infinitiv"
      ],
      "a": 0,
      "why": "उदा. wird gemacht werden."
    },
    {
      "q": "Von + Dativ काय दाखवतो?",
      "options": [
        "कृती करणारी व्यक्ती",
        "वेळ",
        "उद्देश"
      ],
      "a": 0,
      "why": "von einer Person = by someone."
    },
    {
      "q": "durch + Akkusativ काय दाखवू शकतो?",
      "options": [
        "साधन किंवा कारण",
        "मालकी",
        "फक्त व्यक्ती"
      ],
      "a": 0,
      "why": "durch den Sturm = वादळामुळे."
    },
    {
      "q": "Der Brief ___ geschrieben.",
      "options": [
        "wird",
        "werden",
        "worden"
      ],
      "a": 0,
      "why": "Der Brief singular असल्यामुळे wird."
    },
    {
      "q": "Die Dokumente sind verschickt ___.",
      "options": [
        "worden",
        "werden",
        "wurde"
      ],
      "a": 0,
      "why": "Perfekt Passiv मध्ये worden वापरतात."
    },
    {
      "q": "Passive voice मध्ये कशावर भर असतो?",
      "options": [
        "कृती किंवा परिणामावर",
        "फक्त कर्त्यावर",
        "फक्त वेळेवर"
      ],
      "a": 0,
      "why": "Passive मध्ये action किंवा affected object महत्त्वाचे असते."
    }
  ]
},
{
  "id": "b2-prepositional-verbs-advanced",
  "title": "B2.14 – Fortgeschrittene Verben mit Präpositionen",
  "intro": "काही German verbs ठरावीक prepositions सोबत वापरले जातात. त्या preposition नंतर कोणता case येतो हे लक्षात ठेवणे B2 साठी महत्त्वाचे आहे.",
  "rules": [
    "sich auseinandersetzen mit + Dativ = एखाद्या विषयाचा सखोल विचार करणे.",
    "verfügen über + Akkusativ = एखादी गोष्ट उपलब्ध असणे किंवा मालकी असणे.",
    "abhängen von + Dativ = एखाद्यावर अवलंबून असणे.",
    "sich beziehen auf + Akkusativ = एखाद्या गोष्टीचा संदर्भ देणे.",
    "bestehen aus + Dativ = कशापासून बनलेले असणे.",
    "warnen vor + Dativ = सावध करणे.",
    "sich bemühen um + Akkusativ = प्रयत्न करणे.",
    "वस्तू किंवा संकल्पनेबद्दल विचारताना worauf, womit, wovon वापरता येतात; व्यक्तीसाठी preposition + wen/wem वापरतात."
  ],
  "examples": [
    [
      "Wir müssen uns mit diesem Thema auseinandersetzen.",
      "आपल्याला या विषयाचा सखोल विचार करावा लागेल.",
      "वीअर म्युसन उन्स मिट डीझेम टेमा आउसआइनांडरझेट्सन"
    ],
    [
      "Das Unternehmen verfügt über moderne Technologien.",
      "या कंपनीकडे आधुनिक तंत्रज्ञान उपलब्ध आहे.",
      "दास उन्टरनेमन फेरफ्यूग्ट यूबर मॉडर्ने टेक्नोलोजियन"
    ],
    [
      "Der Erfolg hängt von deiner Vorbereitung ab.",
      "यश तुझ्या तयारीवर अवलंबून आहे.",
      "डेर एरफोल्ग हेंग्ट फोन डाइनर फोरबेरेइटुंग आप"
    ],
    [
      "Diese Aussage bezieht sich auf den letzten Bericht.",
      "हे विधान शेवटच्या अहवालाचा संदर्भ देते.",
      "डीझे आउसझागे बेत्सीट झिश आउफ डेन लेट्सटन बेरिख्ट"
    ],
    [
      "Das Team besteht aus fünf erfahrenen Mitarbeitern.",
      "या टीममध्ये पाच अनुभवी कर्मचारी आहेत.",
      "दास टीम बेश्टेट आउस फ्यून्फ एरफारेनन मिटआर्बायटन"
    ],
    [
      "Die Polizei warnte die Menschen vor dem Sturm.",
      "पोलिसांनी लोकांना वादळाबद्दल सावध केले.",
      "डी पोलित्साई वार्नटे डी मेंशन फोर डेम श्टुर्म"
    ],
    [
      "Sie bemüht sich um eine bessere Lösung.",
      "ती अधिक चांगला उपाय शोधण्याचा प्रयत्न करते.",
      "झी बेम्यूट झिश उम आयने बेसरे ल्योजुंग"
    ],
    [
      "Worauf wartest du eigentlich?",
      "तू नेमकी कशाची वाट पाहत आहेस?",
      "वोराउफ वार्टेस्ट डू आइगेंटलिश"
    ]
  ],
  "quiz": [
    {
      "q": "sich auseinandersetzen ___",
      "options": [
        "mit + Dativ",
        "auf + Akkusativ",
        "von + Dativ"
      ],
      "a": 0,
      "why": "mit diesem Thema योग्य आहे."
    },
    {
      "q": "verfügen ___",
      "options": [
        "über + Akkusativ",
        "mit + Dativ",
        "bei + Dativ"
      ],
      "a": 0,
      "why": "verfügen über etwas."
    },
    {
      "q": "abhängen ___",
      "options": [
        "von + Dativ",
        "für + Akkusativ",
        "an + Akkusativ"
      ],
      "a": 0,
      "why": "abhängen von etwas."
    },
    {
      "q": "sich beziehen ___",
      "options": [
        "auf + Akkusativ",
        "mit + Dativ",
        "bei + Dativ"
      ],
      "a": 0,
      "why": "sich beziehen auf etwas."
    },
    {
      "q": "bestehen ___",
      "options": [
        "aus + Dativ",
        "für + Akkusativ",
        "über + Akkusativ"
      ],
      "a": 0,
      "why": "bestehen aus fünf Teilen."
    },
    {
      "q": "warnen ___",
      "options": [
        "vor + Dativ",
        "auf + Akkusativ",
        "mit + Dativ"
      ],
      "a": 0,
      "why": "vor dem Sturm."
    },
    {
      "q": "sich bemühen ___",
      "options": [
        "um + Akkusativ",
        "von + Dativ",
        "bei + Dativ"
      ],
      "a": 0,
      "why": "sich bemühen um etwas."
    },
    {
      "q": "वस्तूबद्दल 'कशाची वाट पाहतोस?' विचारताना?",
      "options": [
        "Worauf",
        "Wem",
        "Wer"
      ],
      "a": 0,
      "why": "warten auf etwas → worauf."
    },
    {
      "q": "Der Erfolg hängt ___ deiner Arbeit ab.",
      "options": [
        "von",
        "über",
        "um"
      ],
      "a": 0,
      "why": "abhängen von."
    },
    {
      "q": "Verb + preposition शिकताना काय लक्षात ठेवावे?",
      "options": [
        "Preposition आणि त्याचा case",
        "फक्त verb चा अर्थ",
        "फक्त spelling"
      ],
      "a": 0,
      "why": "दोन्ही एकत्र शिकणे गरजेचे आहे."
    }
  ]
},
{
  "id": "b2-futur-ii-assumptions",
  "title": "B2.15 – Futur II & Vermutungen",
  "intro": "Futur II चा उपयोग भविष्यकाळातील एखादे काम पूर्ण झालेले असेल हे सांगण्यासाठी आणि भूतकाळाबद्दल अंदाज व्यक्त करण्यासाठी होतो.",
  "rules": [
    "Futur II: werden + Partizip II + haben/sein.",
    "उदा. Ich werde die Arbeit beendet haben = मी काम पूर्ण केलेले असेल.",
    "भूतकाळाबद्दल अंदाज: Er wird schon angekommen sein = तो बहुतेक पोहोचला असेल.",
    "बहुतेक transitive verbs सोबत haben वापरतात.",
    "हालचाल किंवा state change दाखवणाऱ्या अनेक verbs सोबत sein वापरतात.",
    "Futur II मध्ये werden हे conjugated verb दुसऱ्या position वर येते.",
    "Partizip II आणि haben/sein हे वाक्याच्या शेवटी येतात.",
    "wohl किंवा vermutlich सारखे शब्द अंदाज अधिक स्पष्ट करू शकतात."
  ],
  "examples": [
    [
      "Bis morgen werde ich den Bericht geschrieben haben.",
      "उद्यापर्यंत मी अहवाल लिहून पूर्ण केलेला असेल.",
      "बिस मॉर्गन वेर्डे इख डेन बेरिख्ट गेश्रीबन हाबन"
    ],
    [
      "Sie wird die Prüfung bestanden haben.",
      "तिने परीक्षा पास केली असेल.",
      "झी वीर्ड डी प्र्यूफुंग बेश्टांडन हाबन"
    ],
    [
      "Er wird schon nach Hause gegangen sein.",
      "तो बहुतेक घरी गेला असेल.",
      "एअर वीर्ड शोन नाख हाउझे गेगांगेन झाइन"
    ],
    [
      "Bis nächste Woche werden wir das Projekt abgeschlossen haben.",
      "पुढच्या आठवड्यापर्यंत आपण प्रोजेक्ट पूर्ण केलेला असेल.",
      "बिस नेक्स्टे वोखे वेर्डन वीअर दास प्रोजेक्ट आपगेशलॉसन हाबन"
    ],
    [
      "Die Gäste werden vermutlich angekommen sein.",
      "पाहुणे बहुतेक पोहोचले असतील.",
      "डी गेस्टे वेर्डन फेरमूटलिश आनगेकॉमन झाइन"
    ],
    [
      "Er wird den Termin vergessen haben.",
      "तो भेटीची वेळ विसरला असेल.",
      "एअर वीर्ड डेन टेर्मीन फेरगेसन हाबन"
    ],
    [
      "Bis heute Abend werde ich alles vorbereitet haben.",
      "आज संध्याकाळपर्यंत मी सर्व तयारी पूर्ण केलेली असेल.",
      "बिस हॉयटे आबंट वेर्डे इख आलेस फोरबेरेइटेट हाबन"
    ],
    [
      "Sie wird den Zug verpasst haben.",
      "तिची ट्रेन चुकली असेल.",
      "झी वीर्ड डेन त्सूक फेरपास्ट हाबन"
    ]
  ],
  "quiz": [
    {
      "q": "Futur II ची रचना?",
      "options": [
        "werden + Partizip II + haben/sein",
        "haben + Infinitiv",
        "sein + Präsens"
      ],
      "a": 0,
      "why": "Futur II मध्ये werden, Partizip II आणि haben/sein वापरतात."
    },
    {
      "q": "Futur II कोणता अर्थ दाखवू शकतो?",
      "options": [
        "भविष्यात पूर्ण झालेली कृती किंवा अंदाज",
        "फक्त वर्तमान",
        "फक्त आज्ञा"
      ],
      "a": 0,
      "why": "Future completion आणि past assumption."
    },
    {
      "q": "Ich werde die Arbeit beendet ___.",
      "options": [
        "haben",
        "bin",
        "werden"
      ],
      "a": 0,
      "why": "beenden सोबत haben."
    },
    {
      "q": "Er wird nach Hause gegangen ___.",
      "options": [
        "sein",
        "haben",
        "werden"
      ],
      "a": 0,
      "why": "gehen सोबत sein."
    },
    {
      "q": "Futur II मध्ये werden कुठे येते?",
      "options": [
        "Main clause मध्ये दुसऱ्या position वर",
        "नेहमी शेवटी",
        "नेहमी सुरुवातीला"
      ],
      "a": 0,
      "why": "Conjugated werden verb-second position वर येते."
    },
    {
      "q": "Partizip II कुठे येतो?",
      "options": [
        "वाक्याच्या शेवटच्या verb group मध्ये",
        "नेहमी सुरुवातीला",
        "दुसऱ्या position वर"
      ],
      "a": 0,
      "why": "Partizip II आणि haben/sein शेवटी येतात."
    },
    {
      "q": "Er wird angekommen sein म्हणजे?",
      "options": [
        "तो बहुतेक पोहोचला असेल",
        "तो पोहोचत आहे",
        "तो पोहोचणार नाही"
      ],
      "a": 0,
      "why": "भूतकाळातील घटनेबद्दल अंदाज."
    },
    {
      "q": "vermutlich चा अर्थ?",
      "options": [
        "बहुधा / शक्यतो",
        "नक्कीच",
        "कधीच नाही"
      ],
      "a": 0,
      "why": "vermutlich = probably."
    },
    {
      "q": "Bis morgen werde ich alles ___ haben.",
      "options": [
        "erledigt",
        "erledigen",
        "erledige"
      ],
      "a": 0,
      "why": "Futur II मध्ये Partizip II: erledigt."
    },
    {
      "q": "Futur II मध्ये haben की sein हे कशावर ठरते?",
      "options": [
        "मुख्य verb च्या auxiliary नियमांवर",
        "फक्त subject च्या gender वर",
        "फक्त वाक्याच्या लांबीवर"
      ],
      "a": 0,
      "why": "Verb कोणत्या auxiliary सोबत वापरतात त्यानुसार निवड होते."
    }
  ]
},
{
  "id": "b2-argumentation-connectors",
  "title": "B2.16 – Argumentation & Konnektoren",
  "intro": "B2 मध्ये आपले मत, कारणे, विरोध आणि निष्कर्ष व्यवस्थित मांडणे महत्त्वाचे आहे. Formal discussions आणि writing मध्ये advanced connectors वापरतात.",
  "rules": [
    "einerseits ... andererseits = एका बाजूला ... दुसऱ्या बाजूला.",
    "hingegen = याउलट; दोन गोष्टींचा विरोध दाखवतो.",
    "dennoch = तरीसुद्धा; मुख्य वाक्यात verb लगेच येतो.",
    "folglich आणि demnach = परिणामी / त्यानुसार.",
    "darüber hinaus = याव्यतिरिक्त; नवीन मुद्दा जोडतो.",
    "nichtsdestotrotz = असे असूनही; formal विरोध दाखवतो.",
    "infolgedessen = त्याचा परिणाम म्हणून.",
    "Connector चा अर्थ आणि त्यानंतरचा word order लक्षात ठेवणे आवश्यक आहे."
  ],
  "examples": [
    [
      "Einerseits ist die Stadt teuer, andererseits bietet sie viele Chancen.",
      "एका बाजूला शहर महाग आहे, तर दुसऱ्या बाजूला अनेक संधी देते.",
      "आइनरझाइट्स इस्त डी श्टाट टॉयर, आंडररझाइट्स बोटेट झी फीले शान्सन"
    ],
    [
      "Mein Bruder lernt gern, ich hingegen arbeite lieber praktisch.",
      "माझ्या भावाला अभ्यास आवडतो, याउलट मला प्रत्यक्ष काम करायला आवडते.",
      "माइन ब्रूडर लेर्न्ट गेर्न इख हिंगेगेन आर्बाइते लीबर प्राक्टिश"
    ],
    [
      "Die Aufgabe war schwierig, dennoch haben wir sie geschafft.",
      "काम कठीण होते, तरीसुद्धा आम्ही ते पूर्ण केले.",
      "डी आउफगाबे वार श्वीयरिश डेनोख हाबन वीअर झी गे्शाफ्ट"
    ],
    [
      "Die Nachfrage ist gestiegen, folglich müssen wir mehr produzieren.",
      "मागणी वाढली आहे, परिणामी आपल्याला अधिक उत्पादन करावे लागेल.",
      "डी नाखफ्रागे इस्त गेश्टीगेन फोल्गलिश म्युसन वीअर मेअर प्रोडुत्सीरेन"
    ],
    [
      "Darüber hinaus sollten wir die Kosten berücksichtigen.",
      "याव्यतिरिक्त आपण खर्चाचाही विचार केला पाहिजे.",
      "दार्यूबर हिनाउस झोल्टन वीअर डी कॉस्टन बेर्यूक्सिश्टिशन"
    ],
    [
      "Nichtsdestotrotz halte ich den Vorschlag für sinnvoll.",
      "असे असूनही मला हा प्रस्ताव योग्य वाटतो.",
      "निख्ट्सडेस्टोट्स डेन हॉल्टे इख डेन फोरश्लाक फ्युअर झिनफोल"
    ],
    [
      "Der Zug fiel aus, infolgedessen kamen wir zu spät.",
      "ट्रेन रद्द झाली, त्यामुळे आम्ही उशिरा पोहोचलो.",
      "डेर त्सूक फील आउस इन्फोल्गेडेसन कामेन वीअर त्सू श्पेट"
    ],
    [
      "Die Beweise sind eindeutig, demnach ist die Entscheidung gerechtfertigt.",
      "पुरावे स्पष्ट आहेत, त्यानुसार हा निर्णय योग्य आहे.",
      "डी बेवाइझे झिंट आइनडॉयटिश डेमनाख इस्त डी एंटशायडुंग गेरेख्टफेर्टिश्ट"
    ]
  ],
  "quiz": [
    {
      "q": "einerseits ... andererseits चा अर्थ?",
      "options": [
        "एका बाजूला ... दुसऱ्या बाजूला",
        "कारण ... म्हणून",
        "जर ... तर"
      ],
      "a": 0,
      "why": "दोन बाजू किंवा दृष्टिकोन दाखवतो."
    },
    {
      "q": "hingegen कशासाठी वापरतात?",
      "options": [
        "विरोध दाखवण्यासाठी",
        "उद्देश दाखवण्यासाठी",
        "वेळ दाखवण्यासाठी"
      ],
      "a": 0,
      "why": "hingegen = in contrast."
    },
    {
      "q": "dennoch चा अर्थ?",
      "options": [
        "तरीसुद्धा",
        "कारण",
        "याव्यतिरिक्त"
      ],
      "a": 0,
      "why": "dennoch विरोध असूनही परिणाम दाखवतो."
    },
    {
      "q": "folglich म्हणजे?",
      "options": [
        "परिणामी",
        "उदाहरणार्थ",
        "तरीही"
      ],
      "a": 0,
      "why": "folglich = consequently."
    },
    {
      "q": "darüber hinaus चा अर्थ?",
      "options": [
        "याव्यतिरिक्त",
        "त्याआधी",
        "त्यामुळे नाही"
      ],
      "a": 0,
      "why": "अतिरिक्त मुद्दा जोडतो."
    },
    {
      "q": "infolgedessen म्हणजे?",
      "options": [
        "त्याचा परिणाम म्हणून",
        "एका बाजूला",
        "उलट"
      ],
      "a": 0,
      "why": "परिणाम दाखवतो."
    },
    {
      "q": "dennoch नंतर सामान्यतः काय येते?",
      "options": [
        "Conjugated verb",
        "Infinitive शेवटीच",
        "Article"
      ],
      "a": 0,
      "why": "dennoch नंतर verb-second word order असतो."
    },
    {
      "q": "योग्य वाक्य निवडा.",
      "options": [
        "Dennoch haben wir gewonnen.",
        "Dennoch wir haben gewonnen.",
        "Dennoch gewonnen wir haben."
      ],
      "a": 0,
      "why": "Dennoch + haben + subject."
    },
    {
      "q": "demnach कशासाठी वापरतात?",
      "options": [
        "निष्कर्ष किंवा परिणामासाठी",
        "प्रश्नासाठी",
        "आज्ञेसाठी"
      ],
      "a": 0,
      "why": "demnach = accordingly / therefore."
    },
    {
      "q": "Argumentation मध्ये connectors का महत्त्वाचे?",
      "options": [
        "विचार व्यवस्थित जोडण्यासाठी",
        "फक्त शब्दांची spelling बदलण्यासाठी",
        "फक्त plural बनवण्यासाठी"
      ],
      "a": 0,
      "why": "ते कारण, विरोध आणि निष्कर्ष स्पष्ट करतात."
    }
  ]
},
{
  "id": "b2-formal-writing",
  "title": "B2.17 – Formelles Schreiben",
  "intro": "Formal German writing मध्ये योग्य संबोधन, नम्र भाषा, passive रचना आणि स्पष्ट connectors वापरतात. अर्ज, तक्रार, विनंती आणि औपचारिक ईमेलसाठी हे उपयोगी आहे.",
  "rules": [
    "Sehr geehrte Damen und Herren हे औपचारिक सुरुवातीचे संबोधन आहे.",
    "औपचारिक पत्रात Sie, Ihnen आणि Ihr यांची आदरार्थी रूपे capital ने लिहितात.",
    "Ich möchte mich erkundigen, ob ... = मला ... याबद्दल चौकशी करायची आहे.",
    "Ich wäre Ihnen dankbar, wenn ... = आपण ... केल्यास मी आभारी राहीन.",
    "Hiermit möchte ich ... = याद्वारे मला ... करायचे आहे.",
    "Passive voice formal reports आणि notices मध्ये उपयोगी आहे.",
    "Abschließend आणि Zusammenfassend हे निष्कर्षासाठी वापरतात.",
    "Mit freundlichen Grüßen हे औपचारिक पत्राच्या शेवटी लिहितात."
  ],
  "examples": [
    [
      "Sehr geehrte Damen und Herren,",
      "आदरणीय महोदय आणि महोदया,",
      "झेअर गेएर्टे दामन उंट हेरेन"
    ],
    [
      "Ich möchte mich nach dem Kursangebot erkundigen.",
      "मला कोर्सच्या उपलब्ध पर्यायांबद्दल चौकशी करायची आहे.",
      "इख म्योष्टे मिख नाख डेम कुर्सआनगेबोट एरकुंडिशन"
    ],
    [
      "Ich wäre Ihnen für eine schnelle Antwort dankbar.",
      "आपण लवकर उत्तर दिल्यास मी आभारी राहीन.",
      "इख वेरे ईनन फ्युअर आयने श्नेल्ले आंटवोर्ट डांकबार"
    ],
    [
      "Hiermit möchte ich mich für die Stelle bewerben.",
      "याद्वारे मला या पदासाठी अर्ज करायचा आहे.",
      "हीअरमिट म्योष्टे इख मिख फ्युअर डी श्टेले बेवेर्बन"
    ],
    [
      "Die Unterlagen wurden bereits eingereicht.",
      "कागदपत्रे आधीच जमा करण्यात आली आहेत.",
      "डी उन्टरलागन वुर्डन बेराइट्स आइनगेरेइख्ट"
    ],
    [
      "Ich bitte Sie um eine kurze Rückmeldung.",
      "मी आपणास थोडक्यात उत्तर देण्याची विनंती करतो.",
      "इख बिटे झी उम आयने कुर्त्से र्यूकमेल्डुंग"
    ],
    [
      "Abschließend möchte ich mich für Ihre Unterstützung bedanken.",
      "शेवटी, आपल्या मदतीबद्दल मी आभार मानू इच्छितो.",
      "आप्श्लीसेंड म्योष्टे इख मिख फ्युअर इरे उन्टरश्ट्यूत्सुंग बेडांकन"
    ],
    [
      "Mit freundlichen Grüßen",
      "आपला/आपली विश्वासू,",
      "मिट फ्रॉयंटलिशन ग्रीयसन"
    ]
  ],
  "quiz": [
    {
      "q": "Formal letter ची सुरुवात कशी करतात?",
      "options": [
        "Sehr geehrte Damen und Herren",
        "Hallo Leute",
        "Hey du"
      ],
      "a": 0,
      "why": "हे औपचारिक संबोधन आहे."
    },
    {
      "q": "औपचारिक Sie कसे लिहितात?",
      "options": [
        "Capital S ने",
        "small s ने",
        "नेहमी बदलून"
      ],
      "a": 0,
      "why": "आदरार्थी Sie capital ने लिहितात."
    },
    {
      "q": "Ich wäre Ihnen dankbar म्हणजे?",
      "options": [
        "मी आपला आभारी राहीन",
        "मी रागावलो आहे",
        "मला वेळ नाही"
      ],
      "a": 0,
      "why": "नम्र विनंतीसाठी वापरतात."
    },
    {
      "q": "Hiermit चा अर्थ?",
      "options": [
        "याद्वारे",
        "काल",
        "कधीच नाही"
      ],
      "a": 0,
      "why": "Formal writing मध्ये 'hereby' असा अर्थ."
    },
    {
      "q": "Mit freundlichen Grüßen कुठे लिहितात?",
      "options": [
        "पत्राच्या शेवटी",
        "पत्राच्या शीर्षकात",
        "मधोमध"
      ],
      "a": 0,
      "why": "हे formal closing आहे."
    },
    {
      "q": "Abschließend चा अर्थ?",
      "options": [
        "शेवटी / निष्कर्ष म्हणून",
        "सुरुवातीला",
        "उद्या"
      ],
      "a": 0,
      "why": "निष्कर्ष मांडण्यासाठी वापरतात."
    },
    {
      "q": "Die Unterlagen wurden eingereicht हे कोणते voice?",
      "options": [
        "Passive",
        "Active",
        "Imperative"
      ],
      "a": 0,
      "why": "wurde + Partizip II ही Präteritum Passive रचना आहे."
    },
    {
      "q": "Ich möchte mich erkundigen म्हणजे?",
      "options": [
        "मला चौकशी करायची आहे",
        "मला निघायचे आहे",
        "मला शिकवायचे आहे"
      ],
      "a": 0,
      "why": "erkundigen = चौकशी करणे."
    },
    {
      "q": "Formal email मध्ये कोणती भाषा योग्य?",
      "options": [
        "नम्र आणि स्पष्ट",
        "अतिशय slang",
        "फक्त emojis"
      ],
      "a": 0,
      "why": "औपचारिक संवादात सभ्य भाषा वापरतात."
    },
    {
      "q": "योग्य formal closing निवडा.",
      "options": [
        "Mit freundlichen Grüßen",
        "Tschüss Alter",
        "Bis dann Bro"
      ],
      "a": 0,
      "why": "हे standard formal closing आहे."
    }
  ]
},
{
  "id": "b2-reported-requests",
  "title": "B2.18 – Indirekte Aufforderungen & Bitten",
  "intro": "इतरांनी केलेल्या विनंत्या, सूचना किंवा आदेश अप्रत्यक्षपणे सांगताना indirect requests वापरतात. Formal आणि professional संवादात याचा उपयोग होतो.",
  "rules": [
    "jemanden bitten, etwas zu tun = कोणाला काही करण्याची विनंती करणे.",
    "auffordern + Akkusativ + zu + Infinitiv = एखाद्याला काही करण्यास सांगणे.",
    "empfehlen + Dativ + zu + Infinitiv = कोणाला काही करण्याचा सल्ला देणे.",
    "raten + Dativ + zu + Infinitiv = कोणाला सल्ला देणे.",
    "dass clause वापरूनही विनंती किंवा सूचना सांगता येते.",
    "Konjunktiv I reported speech मध्ये दुसऱ्याचे म्हणणे दाखवतो.",
    "Bitte आणि höflichkeitsformen वापरल्याने विनंती अधिक नम्र होते.",
    "मूळ आदेश आणि reported request यातील subject व pronouns योग्य बदलणे आवश्यक आहे."
  ],
  "examples": [
    [
      "Der Lehrer bittet uns, leise zu sein.",
      "शिक्षक आम्हाला शांत राहण्याची विनंती करतात.",
      "डेर लेअरर बिटेट उन्स लाइझे त्सू झाइन"
    ],
    [
      "Sie forderte mich auf, das Formular auszufüllen.",
      "तिने मला फॉर्म भरण्यास सांगितले.",
      "झी फोर्डरटे मिख आउफ दास फॉर्मुलार आउसत्सुफ्युलन"
    ],
    [
      "Der Arzt empfiehlt mir, mehr Wasser zu trinken.",
      "डॉक्टर मला अधिक पाणी पिण्याचा सल्ला देतात.",
      "डेर आर्ट्स एम्प्फील्ट मीर मेअर वासर त्सू ट्रिंकेन"
    ],
    [
      "Meine Mutter rät mir, vorsichtig zu fahren.",
      "माझी आई मला काळजीपूर्वक गाडी चालवण्याचा सल्ला देते.",
      "मायने मुटर रेट मीर फोरझिश्टिश त्सू फारन"
    ],
    [
      "Er sagt, ich solle früher kommen.",
      "तो सांगतो की मी लवकर यावे.",
      "एअर झाक्ट इख झोले फ्र्यूअर कोमन"
    ],
    [
      "Die Chefin bittet darum, dass alle pünktlich erscheinen.",
      "बॉस विनंती करतात की सर्वांनी वेळेवर यावे.",
      "डी शेफिन बिटेट दारुम दास आले प्यूनक्टलिश एर्शाइनन"
    ],
    [
      "Der Trainer empfiehlt den Spielern, regelmäßig zu trainieren.",
      "प्रशिक्षक खेळाडूंना नियमित सराव करण्याचा सल्ला देतात.",
      "डेर ट्रेनर एम्प्फील्ट डेन श्पीलर्न रेगेलमेसिश त्सू ट्रेनिअरन"
    ],
    [
      "Sie bat mich darum, ihr bei der Vorbereitung zu helfen.",
      "तिने मला तयारीमध्ये मदत करण्याची विनंती केली.",
      "झी बाट मिख दारुम इर बाइ देर फोरबेरेइटुंग त्सू हेल्फन"
    ]
  ],
  "quiz": [
    {
      "q": "jemanden bitten, etwas zu tun म्हणजे?",
      "options": [
        "कोणाला विनंती करणे",
        "कोणाला शिक्षा करणे",
        "कोणाला विसरणे"
      ],
      "a": 0,
      "why": "bitten = विनंती करणे."
    },
    {
      "q": "auffordern नंतर कोणती रचना येते?",
      "options": [
        "Akkusativ + zu + Infinitiv",
        "Dativ + Partizip II",
        "Nominativ + Präsens"
      ],
      "a": 0,
      "why": "jemanden auffordern, etwas zu tun."
    },
    {
      "q": "empfehlen चा अर्थ?",
      "options": [
        "सल्ला देणे / शिफारस करणे",
        "विसरणे",
        "विकणे"
      ],
      "a": 0,
      "why": "empfehlen = recommend."
    },
    {
      "q": "Der Arzt empfiehlt mir, mehr Wasser ___ trinken.",
      "options": [
        "zu",
        "mit",
        "bei"
      ],
      "a": 0,
      "why": "zu + Infinitiv."
    },
    {
      "q": "Er sagt, ich solle kommen. solle कोणते रूप?",
      "options": [
        "Konjunktiv I",
        "Präteritum",
        "Perfekt"
      ],
      "a": 0,
      "why": "sollen चे Konjunktiv I रूप solle."
    },
    {
      "q": "raten कोणत्या case सोबत व्यक्ती घेतो?",
      "options": [
        "Dativ",
        "Akkusativ",
        "Genitiv"
      ],
      "a": 0,
      "why": "jemandem raten."
    },
    {
      "q": "Die Lehrerin bittet uns, leise ___ sein.",
      "options": [
        "zu",
        "dass",
        "mit"
      ],
      "a": 0,
      "why": "bitten + zu + Infinitiv."
    },
    {
      "q": "Reported request कशासाठी वापरतात?",
      "options": [
        "विनंती किंवा सूचना अप्रत्यक्षपणे सांगण्यासाठी",
        "फक्त भूतकाळासाठी",
        "फक्त तुलना करण्यासाठी"
      ],
      "a": 0,
      "why": "दुसऱ्याने काय सांगितले ते report करतात."
    },
    {
      "q": "Sie bat mich darum, ihr zu helfen म्हणजे?",
      "options": [
        "तिने मला मदतीची विनंती केली",
        "तिने मला नकार दिला",
        "तिने मला प्रश्न विचारला"
      ],
      "a": 0,
      "why": "bat हे bitten चे Präteritum आहे."
    },
    {
      "q": "Formal request कशी असावी?",
      "options": [
        "नम्र आणि स्पष्ट",
        "रागाने",
        "अपूर्ण"
      ],
      "a": 0,
      "why": "व्यावसायिक संवादात सभ्य भाषा महत्त्वाची आहे."
    }
  ]
},
{
  "id": "b2-text-cohesion",
  "title": "B2.19 – Textaufbau & Kohärenz",
  "intro": "B2 मध्ये मोठा मजकूर लिहिताना परिच्छेद, संदर्भ, pronouns आणि connectors यांचा योग्य वापर आवश्यक असतो. त्यामुळे मजकूर स्पष्ट आणि सलग वाटतो.",
  "rules": [
    "Einleitung म्हणजे प्रस्तावना; विषयाची ओळख करून द्यावी.",
    "Hauptteil मध्ये मुद्दे, कारणे, उदाहरणे आणि पुरावे द्यावेत.",
    "Schluss मध्ये निष्कर्ष किंवा स्वतःचे मत संक्षिप्तपणे मांडावे.",
    "zunächst, anschließend, danach आणि schließlich हे क्रम दाखवतात.",
    "beispielsweise आणि zum Beispiel उदाहरण देण्यासाठी वापरतात.",
    "dieser, diese, dieses आणि solche हे आधी उल्लेख केलेल्या गोष्टींकडे संदर्भ देतात.",
    "während, dagegen आणि im Gegensatz dazu तुलना किंवा विरोध दाखवतात.",
    "एकाच connector ची सतत पुनरावृत्ती टाळून योग्य पर्याय वापरावेत."
  ],
  "examples": [
    [
      "Zunächst möchte ich die wichtigsten Gründe nennen.",
      "सर्वप्रथम मला महत्त्वाची कारणे सांगायची आहेत.",
      "त्सून्याख्ष्ट म्योष्टे इख डी विख्टिश्टन ग्र्यूंडे नेनन"
    ],
    [
      "Anschließend werde ich zwei Beispiele erläutern.",
      "त्यानंतर मी दोन उदाहरणे स्पष्ट करेन.",
      "आन्श्लीसेंड वेर्डे इख त्स्वाय बाइश्पीले एरल्यॉयटरन"
    ],
    [
      "Beispielsweise nutzen viele Menschen öffentliche Verkehrsmittel.",
      "उदाहरणार्थ, अनेक लोक सार्वजनिक वाहतूक वापरतात.",
      "बाइश्पील्सवाइझे नुत्सन फीले मेंशन ऑफेंटलिशे फेरकेअर्समिटेल"
    ],
    [
      "Im Gegensatz dazu bevorzugen andere das Fahrrad.",
      "याउलट, इतर लोक सायकलला प्राधान्य देतात.",
      "इम गेगेनझात्स त्सू बेफोरत्सूगेन आंडरे दास फाराट"
    ],
    [
      "Diese Entwicklung hat mehrere Ursachen.",
      "या बदलामागे अनेक कारणे आहेत.",
      "डीझे एंटविकलुंग हाट मेअरे उरझाखन"
    ],
    [
      "Darüber hinaus spielt die Bildung eine wichtige Rolle.",
      "याव्यतिरिक्त शिक्षण महत्त्वाची भूमिका बजावते.",
      "दार्यूबर हिनाउस श्पील्ट डी बिल्डुंग आयने विख्टिशे रोले"
    ],
    [
      "Abschließend lässt sich feststellen, dass beide Seiten Vorteile haben.",
      "शेवटी असे म्हणता येते की दोन्ही बाजूंना फायदे आहेत.",
      "आप्श्लीसेंड लेस्ट झिश फेस्टश्टेलन दास बाइडे साइटन फोर्टाइल हाबन"
    ],
    [
      "Zusammenfassend bin ich der Meinung, dass regelmäßiges Lernen entscheidend ist.",
      "थोडक्यात, माझ्या मते नियमित अभ्यास निर्णायक आहे.",
      "त्सुझामेनफासेंड बिन इख देर मायनुंग दास रेगेलमेसिशेस लेर्नन एंटशायडेंड इस्त"
    ]
  ],
  "quiz": [
    {
      "q": "Einleitung म्हणजे?",
      "options": [
        "प्रस्तावना",
        "मुख्य भाग",
        "निष्कर्ष"
      ],
      "a": 0,
      "why": "मजकुराची सुरुवात आणि विषयाची ओळख."
    },
    {
      "q": "Hauptteil मध्ये काय असते?",
      "options": [
        "मुख्य मुद्दे आणि उदाहरणे",
        "फक्त अभिवादन",
        "फक्त सही"
      ],
      "a": 0,
      "why": "मुख्य चर्चा येथे असते."
    },
    {
      "q": "Schluss म्हणजे?",
      "options": [
        "निष्कर्ष",
        "शीर्षक",
        "उदाहरण"
      ],
      "a": 0,
      "why": "मजकुराचा शेवटचा भाग."
    },
    {
      "q": "zunächst चा अर्थ?",
      "options": [
        "सर्वप्रथम",
        "शेवटी",
        "तरीही"
      ],
      "a": 0,
      "why": "क्रम दाखवणारा शब्द."
    },
    {
      "q": "anschließend म्हणजे?",
      "options": [
        "त्यानंतर",
        "त्याआधी",
        "कधीच नाही"
      ],
      "a": 0,
      "why": "पुढील कृती किंवा टप्पा दाखवतो."
    },
    {
      "q": "beispielsweise कशासाठी?",
      "options": [
        "उदाहरण देण्यासाठी",
        "विरोधासाठी",
        "कारणासाठी"
      ],
      "a": 0,
      "why": "beispielsweise = for example."
    },
    {
      "q": "im Gegensatz dazu चा अर्थ?",
      "options": [
        "याउलट",
        "त्यामुळे",
        "विशेषतः"
      ],
      "a": 0,
      "why": "विरोध किंवा तुलना दाखवतो."
    },
    {
      "q": "dieser, diese, dieses कशासाठी वापरतात?",
      "options": [
        "आधी उल्लेख केलेल्या गोष्टींचा संदर्भ देण्यासाठी",
        "फक्त भविष्यकाळासाठी",
        "फक्त प्रश्नासाठी"
      ],
      "a": 0,
      "why": "हे demonstrative words संदर्भ जोडतात."
    },
    {
      "q": "Zusammenfassend म्हणजे?",
      "options": [
        "थोडक्यात / सारांशात",
        "सुरुवातीला",
        "उदाहरणार्थ"
      ],
      "a": 0,
      "why": "निष्कर्ष किंवा सारांशासाठी."
    },
    {
      "q": "चांगल्या B2 text मध्ये काय महत्त्वाचे?",
      "options": [
        "स्पष्ट रचना आणि योग्य connectors",
        "फक्त मोठे शब्द",
        "फक्त लांब वाक्ये"
      ],
      "a": 0,
      "why": "Text cohesion आणि structure महत्त्वाचे आहेत."
    }
  ]
},
{
  "id": "b2-debate-presentation",
  "title": "B2.20 – Diskussion, Debatte & Präsentation",
  "intro": "B2 स्तरावर एखाद्या विषयावर मत मांडणे, इतरांच्या मताला उत्तर देणे, सहमती किंवा असहमती नम्रपणे व्यक्त करणे आणि presentation देणे शिकूया.",
  "rules": [
    "Meiner Ansicht nach = माझ्या मते.",
    "Ich vertrete die Auffassung, dass ... = माझे मत असे आहे की.",
    "Dem kann ich nur teilweise zustimmen = मी याच्याशी अंशतः सहमत आहे.",
    "Ich möchte dagegen einwenden, dass ... = मला याविरुद्ध असे म्हणायचे आहे की.",
    "Ein entscheidender Vorteil/Nachteil besteht darin, dass ... = एक महत्त्वाचा फायदा/तोटा असा आहे की.",
    "Es lässt sich nicht leugnen, dass ... = हे नाकारता येत नाही की.",
    "Das hängt davon ab, ob ... = हे यावर अवलंबून आहे की.",
    "Presentation मध्ये सुरुवात, मुद्दे, उदाहरणे आणि निष्कर्ष यांचा क्रम ठेवा."
  ],
  "examples": [
    [
      "Meiner Ansicht nach sollte jeder eine Fremdsprache lernen.",
      "माझ्या मते प्रत्येकाने एक परकीय भाषा शिकली पाहिजे.",
      "मायनर आनझिख्ट नाख झोल्टे येडर आयने फ्रेम्टश्प्राखे लेर्नन"
    ],
    [
      "Ich vertrete die Auffassung, dass Bildung für alle zugänglich sein sollte.",
      "माझे मत आहे की शिक्षण सर्वांसाठी उपलब्ध असले पाहिजे.",
      "इख फेरट्रेटे डी आउफफासुंग दास बिल्डुंग फ्युअर आले त्सूगेंगलिश झाइन झोल्टे"
    ],
    [
      "Dem kann ich nur teilweise zustimmen.",
      "मी याच्याशी फक्त अंशतः सहमत होऊ शकतो.",
      "डेम कान इख नूर टाइलवाइझे त्सूश्टिमन"
    ],
    [
      "Ich möchte dagegen einwenden, dass die Kosten zu hoch sind.",
      "मला याविरुद्ध असे म्हणायचे आहे की खर्च खूप जास्त आहेत.",
      "इख म्योष्टे दागेगेन आइनवेंडेन् दास डी कॉस्टन त्सू होख झिंट"
    ],
    [
      "Ein entscheidender Vorteil besteht darin, dass man flexibel bleibt.",
      "एक महत्त्वाचा फायदा असा आहे की माणूस लवचिक राहतो.",
      "आइन एंटशायडेंडर फोर्टाइल बेश्टेट दारिन दास मान फ्लेक्सिबल ब्लाइप्ट"
    ],
    [
      "Es lässt sich nicht leugnen, dass Technologie unseren Alltag verändert.",
      "तंत्रज्ञान आपले दैनंदिन जीवन बदलते हे नाकारता येत नाही.",
      "एस लेस्ट झिश निख्ट लॉयगन दास टेक्नोलोजी आउन्सरन आल्टाक फेरएंडर्ट"
    ],
    [
      "Das hängt davon ab, ob genügend Zeit vorhanden ist.",
      "पुरेसा वेळ उपलब्ध आहे की नाही यावर हे अवलंबून आहे.",
      "दास हेंग्ट दाफोन आप ओब गेनेगंट त्साइट फोरहांडन इस्त"
    ],
    [
      "Abschließend möchte ich die wichtigsten Punkte zusammenfassen.",
      "शेवटी मला महत्त्वाचे मुद्दे सारांशरूपाने सांगायचे आहेत.",
      "आप्श्लीसेंड म्योष्टे इख डी विख्टिश्टन पुंक्टे त्सुझामेनफासन"
    ]
  ],
  "quiz": [
    {
      "q": "Meiner Ansicht nach म्हणजे?",
      "options": [
        "माझ्या मते",
        "तुझ्या मते",
        "कदाचित"
      ],
      "a": 0,
      "why": "मत व्यक्त करण्यासाठी वापरतात."
    },
    {
      "q": "Ich vertrete die Auffassung, dass ... म्हणजे?",
      "options": [
        "माझे मत असे आहे की",
        "मला काहीच माहीत नाही",
        "मी नकार देतो"
      ],
      "a": 0,
      "why": "Formal opinion व्यक्त करण्याची रचना."
    },
    {
      "q": "Dem kann ich nur teilweise zustimmen म्हणजे?",
      "options": [
        "मी अंशतः सहमत आहे",
        "मी पूर्णपणे नकार देतो",
        "मी ऐकत नाही"
      ],
      "a": 0,
      "why": "Partly agree."
    },
    {
      "q": "dagegen einwenden चा अर्थ?",
      "options": [
        "याविरुद्ध मुद्दा मांडणे",
        "सहमत होणे",
        "विषय बदलणे"
      ],
      "a": 0,
      "why": "आक्षेप किंवा विरोधी मुद्दा मांडणे."
    },
    {
      "q": "entscheidender Vorteil म्हणजे?",
      "options": [
        "महत्त्वाचा फायदा",
        "लहान चूक",
        "शेवटचा प्रश्न"
      ],
      "a": 0,
      "why": "entscheidend = निर्णायक; Vorteil = फायदा."
    },
    {
      "q": "Es lässt sich nicht leugnen म्हणजे?",
      "options": [
        "हे नाकारता येत नाही",
        "हे शक्य नाही",
        "हे विसरले पाहिजे"
      ],
      "a": 0,
      "why": "ठाम मुद्दा मांडण्यासाठी वापरतात."
    },
    {
      "q": "Das hängt davon ab, ob ... म्हणजे?",
      "options": [
        "हे यावर अवलंबून आहे की ...",
        "हे नक्कीच खरे आहे",
        "हे चुकीचे आहे"
      ],
      "a": 0,
      "why": "अट किंवा परिस्थितीवर अवलंबित्व दाखवते."
    },
    {
      "q": "Presentation मध्ये कोणता क्रम योग्य?",
      "options": [
        "सुरुवात, मुख्य मुद्दे, निष्कर्ष",
        "निष्कर्ष, सही, सुरुवात",
        "फक्त उदाहरणे"
      ],
      "a": 0,
      "why": "स्पष्ट रचना श्रोत्यांना समजण्यास मदत करते."
    },
    {
      "q": "नम्रपणे असहमती व्यक्त करण्यासाठी काय वापरता येते?",
      "options": [
        "Ich möchte dagegen einwenden ...",
        "Du bist falsch!",
        "Das ist dumm!"
      ],
      "a": 0,
      "why": "पहिली रचना सभ्य आणि औपचारिक आहे."
    },
    {
      "q": "B2 discussion मध्ये काय अपेक्षित आहे?",
      "options": [
        "कारणांसह स्पष्ट मत मांडणे",
        "फक्त एक शब्दात उत्तर देणे",
        "फक्त greetings बोलणे"
      ],
      "a": 0,
      "why": "विचार, कारणे आणि उदाहरणे स्पष्ट करणे महत्त्वाचे आहे."
    }
  ]
},
{
  "id": "b2-indirect-questions-advanced",
  "title": "B2.16 – Indirekte Fragen & Höfliche Bitten",
  "intro": "B2 मध्ये प्रश्न आणि विनंत्या अधिक सभ्य व formal पद्धतीने मांडायला शिकूया. Interviews, emails आणि professional conversations मध्ये यांचा उपयोग होतो.",
  "rules": [
    "Indirect questions मध्ये W-question word वापरून subordinate clause तयार होतो.",
    "Indirect question मध्ये conjugated verb शेवटी येतो.",
    "Yes/No indirect question साठी ob वापरतात.",
    "Könnten Sie mir sagen, ...? ही सभ्य प्रश्न विचारण्याची रचना आहे.",
    "Ich würde gern wissen, ... हे formal पद्धतीने माहिती विचारण्यासाठी वापरतात.",
    "Indirect requests मध्ये Konjunktiv II वापरल्यास विनंती मृदू होते.",
    "Direct question: Wo ist der Bahnhof? Indirect: Können Sie mir sagen, wo der Bahnhof ist?",
    "Indirect question च्या शेवटी मुख्य वाक्य प्रश्न असेल तर question mark येतो."
  ],
  "examples": [
    [
      "Könnten Sie mir sagen, wo der Bahnhof ist?",
      "रेल्वे स्टेशन कुठे आहे हे आपण मला सांगू शकाल का?",
      "क्योन्टन झी मीर झागन वो डेर बानहोफ इस्त"
    ],
    [
      "Ich möchte wissen, wann der Zug abfährt.",
      "ट्रेन कधी सुटते हे मला जाणून घ्यायचे आहे.",
      "इख म्योष्टे विसन वान डेर त्सूक आपफेर्ट"
    ],
    [
      "Weißt du, ob sie heute kommt?",
      "ती आज येणार आहे का हे तुला माहीत आहे का?",
      "वाइस्ट डू ओप झी हॉयटे कॉम्ट"
    ],
    [
      "Könnten Sie mir erklären, wie das Gerät funktioniert?",
      "हे उपकरण कसे काम करते हे आपण मला समजावून सांगू शकाल का?",
      "क्योन्टन झी मीर एरक्लेअरन वी दास गेरेट फुन्क्त्सिओनिअर्ट"
    ],
    [
      "Ich würde gern wissen, warum die Sitzung verschoben wurde.",
      "बैठक का पुढे ढकलली गेली हे मला जाणून घ्यायचे आहे.",
      "इख वुर्डे गेर्न विसन वारुम डी झित्सुंग फेरशोबन वुर्डे"
    ],
    [
      "Wissen Sie, wem diese Tasche gehört?",
      "ही बॅग कोणाची आहे हे तुम्हाला माहीत आहे का?",
      "विसन झी वेम डीझे ताशे गेह्योर्ट"
    ],
    [
      "Wären Sie so freundlich, mir die Unterlagen zu schicken?",
      "कृपया मला कागदपत्रे पाठवू शकाल का?",
      "वेरेन झी जो फ्रॉइंटलिश मीर डी उन्टरलागन त्सू शिकन"
    ],
    [
      "Darf ich fragen, seit wann Sie hier arbeiten?",
      "आपण येथे कधीपासून काम करत आहात हे विचारू शकतो का?",
      "डार्फ इख फ्रागन झाइट वान झी हीअर आर्बायटन"
    ]
  ],
  "quiz": [
    {
      "q": "Indirect question मध्ये verb कुठे येतो?",
      "options": [
        "शेवटी",
        "सुरुवातीला",
        "दुसऱ्या स्थानी"
      ],
      "a": 0,
      "why": "Indirect question subordinate clause असतो."
    },
    {
      "q": "Yes/No indirect question साठी कोणता शब्द वापरतात?",
      "options": [
        "ob",
        "weil",
        "denn"
      ],
      "a": 0,
      "why": "ob म्हणजे whether/की नाही."
    },
    {
      "q": "Könnten Sie mir sagen... ही कोणती रचना आहे?",
      "options": [
        "सभ्य प्रश्न",
        "आज्ञा",
        "भूतकाळ"
      ],
      "a": 0,
      "why": "Könnten हे Konjunktiv II चे सभ्य रूप आहे."
    },
    {
      "q": "Ich möchte wissen, wann der Zug ___.",
      "options": [
        "abfährt",
        "fährt ab",
        "abfahren"
      ],
      "a": 0,
      "why": "Indirect clause मध्ये separable verb एकत्र शेवटी येतो."
    },
    {
      "q": "Indirect question मध्ये 'where' साठी?",
      "options": [
        "wo",
        "ob",
        "dass"
      ],
      "a": 0,
      "why": "wo = कुठे."
    },
    {
      "q": "Wissen Sie, ___ diese Tasche gehört?",
      "options": [
        "wem",
        "wer",
        "wen"
      ],
      "a": 0,
      "why": "gehören सोबत Dativ: wem."
    },
    {
      "q": "सभ्य विनंतीसाठी कोणता शब्द उपयोगी आहे?",
      "options": [
        "Könnten",
        "Musst",
        "Bist"
      ],
      "a": 0,
      "why": "Könnten हे मृदू विनंतीचे रूप आहे."
    },
    {
      "q": "Ich weiß nicht, ___ er heute kommt.",
      "options": [
        "ob",
        "weil",
        "denn"
      ],
      "a": 0,
      "why": "हो किंवा नाही असा अप्रत्यक्ष प्रश्न असल्यामुळे ob."
    },
    {
      "q": "Indirect question चा उपयोग कुठे होतो?",
      "options": [
        "Formal conversation आणि emails",
        "फक्त slang",
        "फक्त कविता"
      ],
      "a": 0,
      "why": "सभ्य आणि professional संवादात."
    },
    {
      "q": "योग्य वाक्य निवडा.",
      "options": [
        "Kannst du mir sagen, wo er wohnt?",
        "Kannst du mir sagen, wo wohnt er?",
        "Kannst du mir sagen, wo er wohnen?"
      ],
      "a": 0,
      "why": "Indirect clause मध्ये wohnt शेवटी येतो."
    }
  ]
},
{
  "id": "b2-argumentation-connectors",
  "title": "B2.17 – Argumentation & Konnektoren",
  "intro": "B2 स्तरावर स्वतःचे मत, कारणे, उदाहरणे आणि निष्कर्ष स्पष्टपणे मांडता आले पाहिजेत. Advanced connectors वापरून argument अधिक प्रभावी बनवता येतो.",
  "rules": [
    "einerseits ... andererseits = एका बाजूला ... दुसऱ्या बाजूला.",
    "zum einen ... zum anderen = एकीकडे ... दुसरीकडे.",
    "darüber hinaus = याशिवाय.",
    "nichtsdestotrotz = असे असूनही.",
    "folglich आणि demnach = परिणामी / त्यानुसार.",
    "hingegen आणि im Gegensatz dazu = याउलट.",
    "insbesondere = विशेषतः.",
    "zusammenfassend आणि abschließend = सारांशात / शेवटी."
  ],
  "examples": [
    [
      "Einerseits ist das Studium teuer, andererseits bietet es viele Chancen.",
      "एका बाजूला शिक्षण महाग आहे, तर दुसऱ्या बाजूला अनेक संधी देते.",
      "आइनरझाइट्स इस्त दास श्टुडियम टॉयर आंडररझाइट्स बायटेट एस फीले शान्सन"
    ],
    [
      "Zum einen spart Online-Lernen Zeit, zum anderen braucht man Selbstdisziplin.",
      "एकीकडे ऑनलाइन शिक्षण वेळ वाचवते, तर दुसरीकडे स्वतःची शिस्त आवश्यक असते.",
      "त्सुम आइनन श्पार्ट ऑनलाइन लेर्नन त्साइट त्सुम आंडरन ब्राउख्ट मान झेल्प्स्टडिसिप्लीन"
    ],
    [
      "Darüber hinaus verbessert regelmäßiges Lesen den Wortschatz.",
      "याशिवाय नियमित वाचनामुळे शब्दसंग्रह सुधारतो.",
      "दार्यूबर हिनाउस फेरबेसर्ट रेगेलमेसिशेस लेझन डेन वॉर्टशाट्स"
    ],
    [
      "Nichtsdestotrotz sollten wir die Risiken berücksichtigen.",
      "असे असूनही आपण जोखमींचा विचार केला पाहिजे.",
      "निख्ट्सडेस्टोट्स शोल्टन वीअर डी रिसिकन बेर्यूक्सिश्टिगन"
    ],
    [
      "Die Nachfrage steigt, folglich müssen neue Lösungen gefunden werden.",
      "मागणी वाढत आहे, परिणामी नवीन उपाय शोधले पाहिजेत.",
      "डी नाखफ्रागे श्टाइग्ट फोल्गलिश म्युसन नॉयए ल्योजुंगन गेफुंडन वेर्डन"
    ],
    [
      "Im Gegensatz dazu bevorzugen manche Menschen traditionelle Methoden.",
      "याउलट काही लोक पारंपरिक पद्धती पसंत करतात.",
      "इम गेगेनझात्स दात्सू बेफोरत्सूगन मान्शे मेंशन ट्राडित्सिओनेले मेथोडन"
    ],
    [
      "Insbesondere junge Menschen profitieren von digitalen Angeboten.",
      "विशेषतः तरुणांना डिजिटल सुविधांचा फायदा होतो.",
      "इन्सबेजोन्डरे युंगे मेंशन प्रोफिटिअरन फोन डिजिटलन आन्गेबोटन"
    ],
    [
      "Zusammenfassend lässt sich sagen, dass Bildung sehr wichtig ist.",
      "सारांशात असे म्हणता येईल की शिक्षण खूप महत्त्वाचे आहे.",
      "त्सुझामेनफासेन्ड लेस्ट झिश झागन दास बिल्डुंग झेअर विख्टिश इस्त"
    ]
  ],
  "quiz": [
    {
      "q": "einerseits ... andererseits चा अर्थ?",
      "options": [
        "एका बाजूला ... दुसऱ्या बाजूला",
        "कारण ... म्हणून",
        "जर ... तर"
      ],
      "a": 0,
      "why": "दोन बाजू किंवा विरोध दाखवतो."
    },
    {
      "q": "darüber hinaus म्हणजे?",
      "options": [
        "याशिवाय",
        "त्याऐवजी",
        "कधीच नाही"
      ],
      "a": 0,
      "why": "अतिरिक्त मुद्दा जोडण्यासाठी."
    },
    {
      "q": "nichtsdestotrotz चा अर्थ?",
      "options": [
        "असे असूनही",
        "म्हणून",
        "उदाहरणार्थ"
      ],
      "a": 0,
      "why": "Despite that."
    },
    {
      "q": "folglich चा अर्थ?",
      "options": [
        "परिणामी",
        "विशेषतः",
        "एकीकडे"
      ],
      "a": 0,
      "why": "परिणाम दाखवतो."
    },
    {
      "q": "hingegen कशासाठी?",
      "options": [
        "विरोध किंवा तुलना",
        "उद्देश",
        "वेळ"
      ],
      "a": 0,
      "why": "याउलट असा अर्थ."
    },
    {
      "q": "insbesondere म्हणजे?",
      "options": [
        "विशेषतः",
        "सारांशात",
        "बहुधा"
      ],
      "a": 0,
      "why": "विशिष्ट गोष्ट ठळक करण्यासाठी."
    },
    {
      "q": "zusammenfassend कधी वापरतात?",
      "options": [
        "सारांश देताना",
        "प्रश्न विचारताना",
        "आज्ञा देताना"
      ],
      "a": 0,
      "why": "लेखन किंवा भाषणाचा निष्कर्ष देताना."
    },
    {
      "q": "Zum einen ... zum anderen कशासाठी?",
      "options": [
        "दोन मुद्दे मांडण्यासाठी",
        "फक्त कारणासाठी",
        "भूतकाळासाठी"
      ],
      "a": 0,
      "why": "दोन वेगवेगळ्या बाजू किंवा मुद्दे जोडतो."
    },
    {
      "q": "योग्य वाक्य निवडा.",
      "options": [
        "Die Preise steigen, folglich sparen wir mehr.",
        "Die Preise steigen, folglich wir sparen mehr.",
        "Die Preise steigen, folglich mehr sparen wir."
      ],
      "a": 0,
      "why": "folglich नंतर verb दुसऱ्या position वर येतो."
    },
    {
      "q": "Argumentation मध्ये connectors चा उपयोग?",
      "options": [
        "विचार व्यवस्थित आणि तर्कशुद्ध जोडण्यासाठी",
        "फक्त spelling साठी",
        "फक्त pronunciation साठी"
      ],
      "a": 0,
      "why": "मत, कारण आणि निष्कर्ष स्पष्ट करतात."
    }
  ]
},
{
  "id": "b2-formal-writing",
  "title": "B2.18 – Formelles Schreiben",
  "intro": "Formal German writing मध्ये योग्य सुरुवात, सभ्य भाषा, स्पष्ट मुद्दे आणि योग्य शेवट महत्त्वाचा असतो. B2 मध्ये complaint, request आणि official emails लिहिण्याचा सराव करूया.",
  "rules": [
    "Formal email ची सुरुवात: Sehr geehrte Damen und Herren.",
    "एखाद्या व्यक्तीला लिहिताना: Sehr geehrte Frau ... / Sehr geehrter Herr ...",
    "मुद्दा सांगताना: Ich wende mich an Sie, weil ...",
    "विनंतीसाठी: Ich wäre Ihnen dankbar, wenn ...",
    "तक्रारीसाठी: Leider muss ich mich darüber beschweren, dass ...",
    "माहिती मागताना: Ich bitte Sie um weitere Informationen.",
    "शेवट: Mit freundlichen Grüßen.",
    "Formal email मध्ये Sie, Ihnen आणि Ihr ही संबोधनरूपे मोठ्या अक्षराने लिहितात."
  ],
  "examples": [
    [
      "Sehr geehrte Damen und Herren, ich schreibe Ihnen bezüglich Ihrer Anzeige.",
      "आदरणीय महोदय आणि महोदया, मी आपल्या जाहिरातीसंदर्भात लिहित आहे.",
      "झेअर गेएर्टे दामेन उंट हेरेन इख श्राइबे ईनन बेत्स्यूग्लिश ईरर आन्त्साइगे"
    ],
    [
      "Ich wende mich an Sie, weil ich weitere Informationen benötige.",
      "मला अधिक माहिती हवी असल्यामुळे मी आपल्याशी संपर्क साधत आहे.",
      "इख वेंडे मिख आन झी वाइल इख वायटेरे इन्फॉर्मात्सिओनन बेन्योटीगे"
    ],
    [
      "Ich wäre Ihnen dankbar, wenn Sie mir antworten könnten.",
      "आपण मला उत्तर दिल्यास मी आपला आभारी राहीन.",
      "इख वेरे ईनन डांकबार वेन झी मीर आंटवोर्टन क्योन्टन"
    ],
    [
      "Leider muss ich mich über den schlechten Service beschweren.",
      "दुर्दैवाने मला खराब सेवेबद्दल तक्रार करावी लागत आहे.",
      "लाइडर मुस इख मिख यूबर डेन श्लेख्टन सर्विस बेश्वेर्न"
    ],
    [
      "Ich bitte Sie um eine schnelle Rückmeldung.",
      "मी आपणास लवकर प्रतिसाद देण्याची विनंती करतो.",
      "इख बिटे झी उम आयने श्नेल्ले र्यूकमेल्डुंग"
    ],
    [
      "Könnten Sie mir bitte einen Ersatz anbieten?",
      "आपण मला कृपया पर्यायी वस्तू देऊ शकाल का?",
      "क्योन्टन झी मीर बिटे आयनन एरझाट्स आनबायटन"
    ],
    [
      "Für Ihre Unterstützung bedanke ich mich im Voraus.",
      "आपल्या सहकार्याबद्दल मी आधीच आभार मानतो.",
      "फ्यूअर ईरे उन्टरश्ट्यूत्सुंग बेडांके इख मिख इम फोराउस"
    ],
    [
      "Mit freundlichen Grüßen",
      "आपला विश्वासू / सस्नेह नमस्कार",
      "मिट फ्रॉइंटलिशन ग्रीयसन"
    ]
  ],
  "quiz": [
    {
      "q": "Formal email ची योग्य सुरुवात कोणती?",
      "options": [
        "Sehr geehrte Damen und Herren",
        "Hallo Leute",
        "Na, wie geht's"
      ],
      "a": 0,
      "why": "ही औपचारिक सुरुवात आहे."
    },
    {
      "q": "Ich wende mich an Sie म्हणजे?",
      "options": [
        "मी आपल्याशी संपर्क साधत आहे",
        "मी आपल्याला विसरलो",
        "मी निघून जात आहे"
      ],
      "a": 0,
      "why": "Formal संपर्क करण्याची रचना."
    },
    {
      "q": "सभ्य विनंतीसाठी कोणते वाक्य योग्य?",
      "options": [
        "Ich wäre Ihnen dankbar, wenn...",
        "Gib mir sofort...",
        "Du musst..."
      ],
      "a": 0,
      "why": "Konjunktiv II विनंती मृदू करतो."
    },
    {
      "q": "तक्रार करण्यासाठी कोणता शब्द वापरतात?",
      "options": [
        "beschweren",
        "bedanken",
        "begrüßen"
      ],
      "a": 0,
      "why": "sich beschweren = तक्रार करणे."
    },
    {
      "q": "Formal email चा योग्य शेवट?",
      "options": [
        "Mit freundlichen Grüßen",
        "Bis dann, Alter",
        "Tschüssi"
      ],
      "a": 0,
      "why": "औपचारिक शेवट."
    },
    {
      "q": "Sie आणि Ihnen formal writing मध्ये कसे लिहितात?",
      "options": [
        "Capital letter ने",
        "नेहमी small letter ने",
        "फक्त italic"
      ],
      "a": 0,
      "why": "Formal संबोधनात मोठे अक्षर वापरतात."
    },
    {
      "q": "Ich bitte Sie um... याचा अर्थ?",
      "options": [
        "मी आपणास ... विनंती करतो",
        "मी आपल्याला आदेश देतो",
        "मी आपल्याला ओळखत नाही"
      ],
      "a": 0,
      "why": "सभ्य विनंती."
    },
    {
      "q": "Rückmeldung म्हणजे?",
      "options": [
        "प्रतिसाद",
        "पत्ता",
        "पावती"
      ],
      "a": 0,
      "why": "Rückmeldung = feedback/response."
    },
    {
      "q": "Formal email मध्ये कोणती भाषा वापरावी?",
      "options": [
        "सभ्य आणि स्पष्ट",
        "अतिशय slang",
        "अपूर्ण वाक्ये"
      ],
      "a": 0,
      "why": "Professional communication साठी."
    },
    {
      "q": "योग्य वाक्य निवडा.",
      "options": [
        "Ich wäre Ihnen für Ihre Hilfe dankbar.",
        "Ich wäre du für Hilfe dankbar.",
        "Ich Ihnen wäre dankbar Hilfe."
      ],
      "a": 0,
      "why": "योग्य formal sentence structure."
    }
  ]
},
{
  "id": "b2-academic-discussion",
  "title": "B2.19 – Präsentationen & Diskussionen",
  "intro": "B2 मध्ये एखादा विषय व्यवस्थित सादर करणे, मुद्दे स्पष्ट करणे, उदाहरणे देणे आणि प्रश्नांची उत्तरे देणे शिकणे आवश्यक आहे.",
  "rules": [
    "विषय सुरू करताना: Heute möchte ich über ... sprechen.",
    "रचना सांगताना: Zunächst werde ich ..., anschließend ...",
    "उदाहरण देताना: Beispielsweise, zum Beispiel.",
    "महत्त्वाचा मुद्दा ठळक करताना: Besonders hervorzuheben ist ...",
    "दुसऱ्याचे मत जोडताना: Wie bereits erwähnt wurde ...",
    "मताशी सहमत होताना: Dem kann ich nur zustimmen.",
    "अंशतः असहमत होताना: Das sehe ich teilweise anders.",
    "निष्कर्षासाठी: Abschließend lässt sich feststellen, dass ..."
  ],
  "examples": [
    [
      "Heute möchte ich über die Bedeutung der Bildung sprechen.",
      "आज मला शिक्षणाच्या महत्त्वाबद्दल बोलायचे आहे.",
      "हॉयटे म्योष्टे इख यूबर डी बेडॉयटुंग देर बिल्डुंग श्प्रेखन"
    ],
    [
      "Zunächst werde ich die Vorteile erläutern.",
      "सर्वप्रथम मी फायदे स्पष्ट करेन.",
      "त्सून्येख्स्ट वेर्डे इख डी फोरटाइले एरल्यौटर्न"
    ],
    [
      "Anschließend gehe ich auf die Nachteile ein.",
      "त्यानंतर मी तोट्यांवर चर्चा करेन.",
      "आन्श्लीसन्ट गेहे इख आउफ डी नाखटाइले आइन"
    ],
    [
      "Beispielsweise können digitale Kurse Zeit sparen.",
      "उदाहरणार्थ डिजिटल कोर्स वेळ वाचवू शकतात.",
      "बायश्पील्सवाइझे क्योनन डिजिटल कुर्से त्साइट श्पारन"
    ],
    [
      "Besonders hervorzuheben ist die Flexibilität dieser Methode.",
      "या पद्धतीची लवचिकता विशेष उल्लेखनीय आहे.",
      "बेजोन्डर्स हेरफोरत्सुहेबन इस्त डी फ्लेक्सिबिलिटेट डीझर मेथोडे"
    ],
    [
      "Dem kann ich nur zustimmen.",
      "मी याच्याशी पूर्णपणे सहमत आहे.",
      "डेम कान इख नूर त्सूश्टिमन"
    ],
    [
      "Das sehe ich teilweise anders.",
      "मी हे काही प्रमाणात वेगळ्या प्रकारे पाहतो.",
      "दास झेहे इख टाइलवाइझे आंडर्स"
    ],
    [
      "Abschließend lässt sich feststellen, dass beide Seiten wichtige Argumente haben.",
      "शेवटी असे म्हणता येईल की दोन्ही बाजूंकडे महत्त्वाचे मुद्दे आहेत.",
      "आप्श्लीसन्ट लेस्ट झिश फेस्टश्टेलन दास बायडे झाइटन विख्टिगे आर्गुमेंटे हाबन"
    ]
  ],
  "quiz": [
    {
      "q": "Heute möchte ich über... कशासाठी?",
      "options": [
        "विषयाची सुरुवात",
        "निष्कर्ष",
        "माफी"
      ],
      "a": 0,
      "why": "Presentation सुरू करण्यासाठी."
    },
    {
      "q": "zunächst चा अर्थ?",
      "options": [
        "सर्वप्रथम",
        "शेवटी",
        "याउलट"
      ],
      "a": 0,
      "why": "पहिला मुद्दा मांडण्यासाठी."
    },
    {
      "q": "anschließend म्हणजे?",
      "options": [
        "त्यानंतर",
        "त्याआधी",
        "कधीच नाही"
      ],
      "a": 0,
      "why": "पुढचा मुद्दा जोडण्यासाठी."
    },
    {
      "q": "beispielsweise चा अर्थ?",
      "options": [
        "उदाहरणार्थ",
        "सारांशात",
        "विशेषतः"
      ],
      "a": 0,
      "why": "उदाहरण देण्यासाठी."
    },
    {
      "q": "Dem kann ich nur zustimmen म्हणजे?",
      "options": [
        "मी याच्याशी पूर्ण सहमत आहे",
        "मी असहमत आहे",
        "मला समजले नाही"
      ],
      "a": 0,
      "why": "सहमती व्यक्त करण्यासाठी."
    },
    {
      "q": "Das sehe ich teilweise anders म्हणजे?",
      "options": [
        "मी काही प्रमाणात वेगळे मत मांडतो",
        "मी पूर्ण सहमत आहे",
        "मी प्रश्न विचारतो"
      ],
      "a": 0,
      "why": "अंशतः असहमती व्यक्त करण्यासाठी."
    },
    {
      "q": "Abschließend कधी वापरतात?",
      "options": [
        "निष्कर्ष देताना",
        "सुरुवात करताना",
        "उदाहरण देताना"
      ],
      "a": 0,
      "why": "शेवटचा मुद्दा किंवा निष्कर्ष."
    },
    {
      "q": "Presentation मध्ये उदाहरणे का द्यावीत?",
      "options": [
        "मुद्दे स्पष्ट करण्यासाठी",
        "विषय बदलण्यासाठी",
        "वेळ वाया घालवण्यासाठी"
      ],
      "a": 0,
      "why": "उदाहरणांमुळे समजणे सोपे होते."
    },
    {
      "q": "Besonders hervorzuheben ist म्हणजे?",
      "options": [
        "विशेष उल्लेख करण्यासारखे आहे",
        "मला माहीत नाही",
        "याउलट आहे"
      ],
      "a": 0,
      "why": "महत्त्वाचा मुद्दा ठळक करण्यासाठी."
    },
    {
      "q": "चांगल्या presentation ची रचना?",
      "options": [
        "सुरुवात, मुख्य मुद्दे, निष्कर्ष",
        "फक्त निष्कर्ष",
        "फक्त उदाहरणे"
      ],
      "a": 0,
      "why": "स्पष्ट आणि व्यवस्थित रचना आवश्यक आहे."
    }
  ]
},
{
  "id": "b2-debate-conversation",
  "title": "B2.20 – Diskussion, Debatte & Meinungsäußerung",
  "intro": "हा B2 चा शेवटचा lesson आहे. यात चर्चा करणे, स्वतःचे मत समर्थपणे मांडणे, दुसऱ्याचे मत समजून घेणे आणि सभ्यपणे असहमती व्यक्त करणे शिकूया.",
  "rules": [
    "मते मांडताना: Meiner Ansicht nach..., Meines Erachtens...",
    "सहमत होताना: Da stimme ich Ihnen zu.",
    "असहमत होताना: Ich kann Ihren Standpunkt nachvollziehen, allerdings...",
    "स्पष्टीकरण मागताना: Könnten Sie das näher erläutern?",
    "उदाहरण मागताना: Können Sie dafür ein Beispiel nennen?",
    "विचार करण्यासाठी वेळ घेताना: Lassen Sie mich kurz überlegen.",
    "समतोल मत मांडताना: Einerseits..., andererseits...",
    "चर्चा संपवताना: Ich denke, wir können festhalten, dass..."
  ],
  "examples": [
    [
      "Meiner Ansicht nach sollte jeder Mensch eine Fremdsprache lernen.",
      "माझ्या मते प्रत्येक व्यक्तीने परदेशी भाषा शिकली पाहिजे.",
      "मायनर आन्झिख्ट नाख शोल्टे येडर मेंश आयने फ्रेम्डश्प्राखे लेर्नन"
    ],
    [
      "Meines Erachtens bietet diese Lösung langfristige Vorteile.",
      "माझ्या मते या उपायाचे दीर्घकालीन फायदे आहेत.",
      "मायनेस एरआख्टन्स बायटेट डीझे ल्योजुंग लांगफ्रिस्टिगे फोरटाइले"
    ],
    [
      "Da stimme ich Ihnen vollkommen zu.",
      "मी आपल्याशी पूर्णपणे सहमत आहे.",
      "दा श्टिमे इख ईनन फोलकॉमन त्सू"
    ],
    [
      "Ich kann Ihren Standpunkt nachvollziehen, allerdings sehe ich einige Risiken.",
      "मला आपला दृष्टिकोन समजतो, परंतु मला काही जोखमी दिसतात.",
      "इख कान ईरन श्टांडपुन्क्ट नाखफोलत्सीएन आलेर्डिंग्स झेहे इख आयनिगे रिसिकन"
    ],
    [
      "Könnten Sie das bitte näher erläutern?",
      "आपण कृपया हे अधिक स्पष्ट करू शकाल का?",
      "क्योन्टन झी दास बिटे नेअर एरल्यौटर्न"
    ],
    [
      "Können Sie dafür ein konkretes Beispiel nennen?",
      "आपण यासाठी एखादे ठोस उदाहरण देऊ शकाल का?",
      "क्योनन झी दाफ्यूअर आइन कॉन्क्रेटेस बायश्पील नेनन"
    ],
    [
      "Lassen Sie mich kurz darüber nachdenken.",
      "मला याबद्दल थोडा विचार करू द्या.",
      "लासन झी मिख कुर्स दार्यूबर नाखडेंकन"
    ],
    [
      "Ich denke, wir können festhalten, dass beide Lösungen sinnvoll sind.",
      "मला वाटते आपण असे निष्कर्ष काढू शकतो की दोन्ही उपाय योग्य आहेत.",
      "इख डेंके वीअर क्योनन फेस्टहाल्टन दास बायडे ल्योजुंगन झिनफोल झिंट"
    ]
  ],
  "quiz": [
    {
      "q": "Meiner Ansicht nach म्हणजे?",
      "options": [
        "माझ्या मते",
        "तुझ्या मते",
        "त्याच्या मते"
      ],
      "a": 0,
      "why": "मत व्यक्त करण्याची रचना."
    },
    {
      "q": "Da stimme ich Ihnen zu म्हणजे?",
      "options": [
        "मी आपल्याशी सहमत आहे",
        "मी आपल्याला विचारतो",
        "मी असहमत आहे"
      ],
      "a": 0,
      "why": "सहमती व्यक्त करतो."
    },
    {
      "q": "allerdings चा अर्थ?",
      "options": [
        "तथापि / परंतु",
        "म्हणून",
        "उदाहरणार्थ"
      ],
      "a": 0,
      "why": "विरोध किंवा मर्यादा दाखवतो."
    },
    {
      "q": "Könnten Sie das näher erläutern? म्हणजे?",
      "options": [
        "हे अधिक स्पष्ट करू शकाल का?",
        "तुम्ही कुठे राहता?",
        "तुम्ही कधी निघता?"
      ],
      "a": 0,
      "why": "स्पष्टीकरण मागण्यासाठी."
    },
    {
      "q": "konkretes Beispiel म्हणजे?",
      "options": [
        "ठोस उदाहरण",
        "अस्पष्ट उत्तर",
        "नवीन प्रश्न"
      ],
      "a": 0,
      "why": "विशिष्ट आणि स्पष्ट उदाहरण."
    },
    {
      "q": "Lassen Sie mich kurz überlegen म्हणजे?",
      "options": [
        "मला थोडा विचार करू द्या",
        "मला जाऊ द्या",
        "मला मदत करा"
      ],
      "a": 0,
      "why": "विचार करण्यासाठी वेळ मागणे."
    },
    {
      "q": "सभ्य असहमतीसाठी योग्य वाक्य?",
      "options": [
        "Ich kann Ihren Standpunkt nachvollziehen, allerdings...",
        "Sie haben keine Ahnung!",
        "Das ist dumm!"
      ],
      "a": 0,
      "why": "सभ्यपणे वेगळे मत मांडते."
    },
    {
      "q": "Einerseits ... andererseits कशासाठी?",
      "options": [
        "दोन्ही बाजू मांडण्यासाठी",
        "फक्त प्रश्नासाठी",
        "फक्त भूतकाळासाठी"
      ],
      "a": 0,
      "why": "समतोल argument तयार करण्यासाठी."
    },
    {
      "q": "चर्चेत दुसऱ्याचे मत समजून घेणे का महत्त्वाचे?",
      "options": [
        "सभ्य आणि अर्थपूर्ण चर्चा करण्यासाठी",
        "फक्त वेळ घालवण्यासाठी",
        "वाद वाढवण्यासाठी"
      ],
      "a": 0,
      "why": "चांगल्या चर्चेत ऐकणे आणि समजून घेणे महत्त्वाचे आहे."
    },
    {
      "q": "B2 debate मध्ये कोणती कौशल्ये आवश्यक?",
      "options": [
        "मत, कारण, उदाहरण आणि निष्कर्ष",
        "फक्त पाठांतर",
        "फक्त greetings"
      ],
      "a": 0,
      "why": "तर्कशुद्ध आणि स्पष्ट संवादासाठी ही कौशल्ये आवश्यक आहेत."
    }
  ]
}
];

export default function Grammar() {
  const [selected, setSelected] = useState(0);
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




  const levelLessonNumber = visibleLessons.findIndex(entry => entry.index === selected) + 1;
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>(() => {
      try {
        return JSON.parse(localStorage.getItem("linguapath-grammar-progress") || "{}");
      } catch {
        return {};
      }
    });
  
    const completedCount = lessons.filter(item => progress[item.id] !== undefined).length;
    const totalQuizQuestions = lessons.reduce((total, item) => total + item.quiz.length, 0);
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

  function chooseLevel(level: "A1" | "A2" | "B1" | "B2") {
    setActiveLevel(level);
    const firstIndex = lessons.findIndex(item => getLevel(item.id) === level);
    if (firstIndex >= 0) chooseLesson(firstIndex);
  }

  return (
    <div className="grammar-page">
      <section className="panel">
        <span className="tag">GERMAN {activeLevel} • GRAMMAR COURSE</span>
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
        </div>
      </section>

      <section className="panel">
        <span className="tag">YOUR GRAMMAR PROGRESS</span>
        <h3>{completedCount} / {lessons.length} Lessons Completed</h3>
        <div className="bar">
          <i style={{ width: (completedCount / lessons.length * 100) + "%" }} />
        </div>
        <p>एकूण प्रगती: {Math.round(completedCount / lessons.length * 100)}%</p>
        <p>Quiz Marks: {Object.values(progress).reduce((total, marks) => total + marks, 0)} / {totalQuizQuestions}</p>
      </section>

      <section className="panel">
        <span className="tag">{activeLevel} • LESSON {levelLessonNumber} OF {visibleLessons.length}</span>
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


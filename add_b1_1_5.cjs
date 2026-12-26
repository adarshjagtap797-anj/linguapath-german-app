const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b1-konjunktiv-advanced"')) {
  console.log("B1 lessons 1-5 already exist.");
  process.exit(0);
}

const data = [
{
id:"b1-konjunktiv-advanced",
title:"B1.1 – Konjunktiv II Advanced",
intro:"Konjunktiv II चा वापर काल्पनिक परिस्थिती, इच्छा, सल्ला, पश्चात्ताप आणि नम्र विनंती सांगण्यासाठी होतो. B1 मध्ये त्याचे अधिक advanced patterns शिकू.",
rules:[
"würde + infinitive वापरून काल्पनिक कृती सांगतात.",
"Wenn ich mehr Zeit hätte, würde ich mehr lernen.",
"भूतकाळातील अपूर्ण इच्छा: hätte/wäre + Partizip II.",
"Wenn ich gelernt hätte, hätte ich die Prüfung bestanden.",
"अनिश्चित परिस्थिती सांगण्यासाठी könnte, müsste, sollte वापरतात.",
"सल्ला देण्यासाठी: An deiner Stelle würde ich...",
"इच्छा व्यक्त करण्यासाठी: Ich wünschte, ich hätte mehr Zeit.",
"wenn clause सुरुवातीला आल्यास मुख्य वाक्यात verb लगेच येतो."
],
examples:[
["Wenn ich reich wäre, würde ich die Welt bereisen.","मी श्रीमंत असतो तर जग फिरलो असतो.","वेन इख रायख वेअरे वुर्डे इख डी वेल्ट बेरायझन"],
["An deiner Stelle würde ich mehr üben.","तुझ्या जागी असतो तर मी जास्त सराव केला असता.","आन डायनर श्टेले वुर्डे इख मेअर यूबेन"],
["Du solltest früher schlafen.","तू लवकर झोपायला हवे.","डू झोल्टेस्ट फ्र्यूअर श्लाफेन"],
["Ich könnte dir helfen.","मी तुला मदत करू शकलो असतो.","इख कॉन्टे दीअर हेल्फेन"],
["Wenn ich Zeit hätte, würde ich reisen.","माझ्याकडे वेळ असता तर मी प्रवास केला असता.","वेन इख त्साइट हेत्ते वुर्डे इख रायझन"],
["Wenn ich früher aufgestanden wäre, hätte ich den Bus erreicht.","मी लवकर उठलो असतो तर बस पकडली असती.","वेन इख फ्र्यूअर आउफगेश्टांडन वेअरे हेत्ते इख डेन बुस एरराइख्ट"],
["Ich wünschte, ich hätte mehr Geld.","माझ्याकडे जास्त पैसे असते अशी माझी इच्छा आहे.","इख वुन्श्टे इख हेत्ते मेअर गेल्ट"],
["Würdest du mir bitte helfen?","तू कृपया मला मदत करशील का?","वुर्डेस्ट डू मीर बिटे हेल्फेन"]
],
quiz:[
{q:"काल्पनिक परिस्थितीसाठी कोणता प्रकार वापरतात?",options:["Konjunktiv II","Perfekt","Imperativ"],a:0,why:"Konjunktiv II कल्पना आणि काल्पनिक परिस्थितीसाठी."},
{q:"Wenn ich Zeit ___, würde ich lernen.",options:["hätte","habe","hatte"],a:0,why:"काल्पनिक परिस्थितीत hätte."},
{q:"सल्ला देण्यासाठी योग्य वाक्य?",options:["Du solltest lernen.","Du lernst gestern.","Du gelernt."],a:0,why:"Solltest हे सल्ला देण्यासाठी वापरतात."},
{q:"भूतकाळातील काल्पनिक कृतीची रचना?",options:["hätte/wäre + Partizip II","würde + noun","bin + infinitive"],a:0,why:"Past Konjunktiv II मध्ये hätte/wäre + Partizip II."},
{q:"An deiner Stelle म्हणजे?",options:["तुझ्या जागी","माझ्या घरी","उद्या"],a:0,why:"An deiner Stelle = in your position."},
{q:"Könnte चा अर्थ?",options:["करू शकलो असतो","केले आहे","करणार आहे"],a:0,why:"Könnte = could."},
{q:"Ich wünschte म्हणजे?",options:["माझी इच्छा आहे","मी विचारतो","मी विसरलो"],a:0,why:"Wünschen म्हणजे इच्छा करणे."},
{q:"Wenn clause सुरुवातीला आल्यास मुख्य वाक्यात काय होते?",options:["Verb लगेच येतो","Verb शेवटीच राहतो","Verb गायब होतो"],a:0,why:"Wenn clause नंतर main clause मध्ये verb प्रथम येतो."},
{q:"Würdest du helfen? हा कोणता प्रश्न?",options:["नम्र विनंती","आज्ञा","भूतकाळ"],a:0,why:"Würdest वापरून polite request करता येते."},
{q:"Ich hätte gelernt म्हणजे?",options:["मी शिकलो असतो","मी शिकतो","मी शिकणार"],a:0,why:"Hätte gelernt = would have learned."}
]
},
{
id:"b1-passive-past",
title:"B1.2 – Passiv in Past Tenses",
intro:"Passive Voice मध्ये कृतीवर भर असतो. B1 मध्ये वर्तमानकाळाबरोबर Präteritum आणि Perfekt Passive देखील शिकू.",
rules:[
"Präsens Passiv: werden + Partizip II.",
"Präteritum Passiv: wurde/wurden + Partizip II.",
"Perfekt Passiv: ist/sind + Partizip II + worden.",
"Das Haus wurde gebaut = घर बांधले गेले.",
"Der Brief ist geschrieben worden = पत्र लिहिले गेले आहे.",
"कृती करणारा सांगण्यासाठी von + Dativ वापरतात.",
"werden चे योग्य रूप subject नुसार बदलते.",
"Passive मध्ये Partizip II वाक्याच्या शेवटी येतो; Perfekt Passive मध्ये worden शेवटी येते."
],
examples:[
["Das Haus wurde 1990 gebaut.","घर 1990 मध्ये बांधले गेले.","दास हाउस वुर्डे नॉयनत्सेनहंडर्ट नॉयनत्सिश गेबाउट"],
["Der Brief wurde gestern geschrieben.","पत्र काल लिहिले गेले.","डेर ब्रीफ वुर्डे गेस्टर्न गेश्रीबेन"],
["Die Straße wurde repariert.","रस्ता दुरुस्त केला गेला.","डी श्ट्रासे वुर्डे रेपरिएर्ट"],
["Die Bücher wurden verkauft.","पुस्तके विकली गेली.","डी ब्युखर वुर्डेन फेरकाउफ्ट"],
["Das Essen ist vorbereitet worden.","जेवण तयार केले गेले आहे.","दास एसन इस्त फोरबेरायटेट वोरडेन"],
["Der Computer ist repariert worden.","कॉम्प्युटर दुरुस्त केला गेला आहे.","डेर कॉम्प्युटर इस्त रेपरिएर्ट वोरडेन"],
["Die E-Mail wurde vom Chef geschrieben.","ई-मेल बॉसने लिहिला होता.","डी ई-मेल वुर्डे फोम शेफ गेश्रीबेन"],
["Die Fenster sind geöffnet worden.","खिडक्या उघडल्या गेल्या आहेत.","डी फेनस्टर झिंट गेओफनेट वोरडेन"]
],
quiz:[
{q:"Präteritum Passive ची रचना?",options:["wurde + Partizip II","hatte + infinitive","ist + adjective"],a:0,why:"Wurde/wurden + Partizip II."},
{q:"Perfekt Passive ची रचना?",options:["ist + Partizip II + worden","hat + infinitive","wird + noun"],a:0,why:"Perfekt Passive मध्ये worden शेवटी येते."},
{q:"Das Haus ___ gebaut.",options:["wurde","hat","war"],a:0,why:"Das Haus singular आहे: wurde."},
{q:"Plural subject सोबत Präteritum Passive?",options:["wurden","wurde","werde"],a:0,why:"Plural मध्ये wurden."},
{q:"Von नंतर कोणती case?",options:["Dativ","Akkusativ","Nominativ"],a:0,why:"Von + Dativ."},
{q:"Die Bücher ___ verkauft.",options:["wurden","wurde","war"],a:0,why:"Bücher plural असल्याने wurden."},
{q:"Der Brief ist geschrieben ___.",options:["worden","werden","wurde"],a:0,why:"Perfekt Passive मध्ये worden."},
{q:"Passive मध्ये कशावर भर असतो?",options:["कृतीवर","फक्त कर्त्यावर","फक्त वेळेवर"],a:0,why:"Passive कृती किंवा परिणामावर भर देतो."},
{q:"दुरुस्त केला गेला यासाठी योग्य शब्द?",options:["wurde repariert","hat reparieren","wird reparieren"],a:0,why:"Präteritum Passive = wurde repariert."},
{q:"Perfekt Passive मध्ये शेवटी काय येते?",options:["worden","werden","hatte"],a:0,why:"Partizip II + worden."}
]
},
{
id:"b1-relative-advanced",
title:"B1.3 – Relativsätze Advanced",
intro:"Relativsätze म्हणजे relative clauses. एखाद्या व्यक्ती किंवा वस्तूबद्दल अधिक माहिती देण्यासाठी त्यांचा वापर होतो.",
rules:[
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
examples:[
["Das ist der Mann, der hier arbeitet.","हा तो माणूस आहे जो इथे काम करतो.","दास इस्त डेर मान डेर हीअर आर्बायटेट"],
["Ich kenne die Frau, die dort wohnt.","तिथे राहणाऱ्या महिलेला मी ओळखतो.","इख केने डी फ्राउ डी डोर्ट वोन्ट"],
["Das ist der Film, den ich gesehen habe.","हा तो चित्रपट आहे जो मी पाहिला आहे.","दास इस्त डेर फिल्म डेन इख गेझेन हाबे"],
["Der Lehrer, dem ich danke, ist nett.","ज्या शिक्षकांचे मी आभार मानतो ते चांगले आहेत.","डेर लेअरर डेम इख डांके इस्त नेट"],
["Die Frau, deren Sohn Arzt ist, wohnt hier.","ज्या महिलेचा मुलगा डॉक्टर आहे ती इथे राहते.","डी फ्राउ डेरेन झोन आर्ट्स्ट इस्त वोन्ट हीअर"],
["Das Kind, dessen Vater Arzt ist, spielt hier.","ज्या मुलाचे वडील डॉक्टर आहेत ते मूल इथे खेळते.","दास किंट डेसेन फाटर आर्ट्स्ट इस्त श्पील्ट हीअर"],
["Die Studenten, denen ich helfe, lernen Deutsch.","ज्या विद्यार्थ्यांना मी मदत करतो ते जर्मन शिकतात.","डी श्टुडेंटन डेनेन इख हेल्फे लेअर्नेन डॉइच"],
["Das Buch, das auf dem Tisch liegt, gehört mir.","टेबलावर असलेले पुस्तक माझे आहे.","दास बूख दास आउफ डेम टिश लीग्ट गेह्योअर्ट मीर"]
],
quiz:[
{q:"Relative clause मध्ये verb कुठे?",options:["शेवटी","दुसऱ्या स्थानी","सुरुवातीला"],a:0,why:"Relative clause मध्ये verb शेवटी."},
{q:"Masculine Nominativ relative pronoun?",options:["der","den","dem"],a:0,why:"Nominativ masculine = der."},
{q:"Masculine Akkusativ relative pronoun?",options:["den","der","dem"],a:0,why:"Akkusativ masculine = den."},
{q:"Masculine Dativ relative pronoun?",options:["dem","den","der"],a:0,why:"Dativ masculine = dem."},
{q:"Feminine Dativ relative pronoun?",options:["der","die","den"],a:0,why:"Dativ feminine = der."},
{q:"Genitiv masculine/neuter relative pronoun?",options:["dessen","dem","den"],a:0,why:"Dessen मालकी दाखवतो."},
{q:"Relative clause आधी काय लावतात?",options:["Comma","Semicolon नेहमी","काहीच नाही"],a:0,why:"German मध्ये relative clause आधी comma आवश्यक आहे."},
{q:"Plural Dativ relative pronoun?",options:["denen","deren","die"],a:0,why:"Dativ plural = denen."},
{q:"Das ist der Mann, ___ ich sehe.",options:["den","dem","der"],a:0,why:"Sehen ला Akkusativ लागतो: den."},
{q:"Die Frau, ___ Sohn hier wohnt.",options:["deren","der","die"],a:0,why:"Feminine Genitiv = deren."}
]
},
{
id:"b1-adjective-declension",
title:"B1.4 – Adjektivdeklination Advanced",
intro:"German adjective endings हे article, gender, number आणि case यानुसार बदलतात. B1 मध्ये definite, indefinite आणि no-article patterns समजून घेऊ.",
rules:[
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
examples:[
["Der nette Lehrer hilft mir.","तो चांगला शिक्षक मला मदत करतो.","डेर नेटे लेअरर हिल्फ्ट मीर"],
["Ich sehe den alten Mann.","मी त्या वृद्ध माणसाला पाहतो.","इख झेए डेन आल्टन मान"],
["Die schöne Stadt gefällt mir.","ते सुंदर शहर मला आवडते.","डी श्योने श्टाट गेफेल्ट मीर"],
["Ein guter Freund hilft immer.","एक चांगला मित्र नेहमी मदत करतो.","आइन गूटर फ्रॉइंट हिल्फ्ट इमर"],
["Ich trinke kalten Kaffee.","मी थंड कॉफी पितो.","इख ट्रिंके काल्टन काफे"],
["Mit einem kleinen Kind spiele ich.","मी एका लहान मुलासोबत खेळतो.","मिट आयनम क्लायनेन किंट श्पीले इख"],
["Die neuen Bücher sind interessant.","ती नवीन पुस्तके मनोरंजक आहेत.","डी नॉयन ब्युखर झिंट इंटरेसांट"],
["Wir wohnen in einer großen Wohnung.","आम्ही एका मोठ्या घरात राहतो.","वीअर वोनन इन आयनर ग्रोसेन वोनुंग"]
],
quiz:[
{q:"Definite article नंतर adjective ending कशावर अवलंबून?",options:["Gender, number आणि case","फक्त रंग","फक्त verb"],a:0,why:"तीनही गोष्टी महत्त्वाच्या आहेत."},
{q:"Der ___ Mann.",options:["gute","guter","guten"],a:0,why:"Masculine Nominativ: der gute Mann."},
{q:"Ich sehe den ___ Mann.",options:["alten","alter","alte"],a:0,why:"Akkusativ masculine: den alten Mann."},
{q:"Ein ___ Freund.",options:["guter","gute","guten"],a:0,why:"Indefinite masculine Nominativ: ein guter Freund."},
{q:"Eine ___ Frau.",options:["schöne","schöner","schönen"],a:0,why:"Feminine Nominativ: eine schöne Frau."},
{q:"Mit einem ___ Kind.",options:["kleinen","kleine","kleines"],a:0,why:"Dativ neuter: einem kleinen Kind."},
{q:"Die ___ Bücher.",options:["neuen","neue","neuer"],a:0,why:"Plural definite article: die neuen Bücher."},
{q:"Article नसताना adjective काय दाखवतो?",options:["Gender आणि case ची माहिती","फक्त tense","फक्त person"],a:0,why:"Strong adjective ending ही माहिती दाखवते."},
{q:"Dativ masculine मध्ये dem ___ Mann.",options:["guten","guter","gute"],a:0,why:"Dativ masculine ending -en."},
{q:"Ich trinke ___ Kaffee. (kalter)",options:["kalten","kalte","kaltes"],a:0,why:"Kaffee masculine Akkusativ आहे: kalten Kaffee."}
]
},
{
id:"b1-indirect-speech",
title:"B1.5 – Indirekte Rede Basics",
intro:"Indirekte Rede म्हणजे एखाद्या व्यक्तीने सांगितलेली गोष्ट स्वतःच्या शब्दांत सांगणे. बातम्या, रिपोर्ट आणि औपचारिक भाषेत याचा वापर होतो.",
rules:[
"Direct speech: Er sagt: 'Ich bin müde.'",
"Indirect speech मध्ये Konjunktiv I वापरला जाऊ शकतो.",
"sein चे Konjunktiv I रूप: sei.",
"haben चे Konjunktiv I रूप: habe.",
"er komme, sie gehe, er habe ही सामान्य रूपे आहेत.",
"Konjunktiv I आणि Indikativ एकसारखे दिसल्यास स्पष्टतेसाठी Konjunktiv II वापरला जाऊ शकतो.",
"Indirect speech मध्ये quotation marks आवश्यक नसतात.",
"रोजच्या बोलण्यात dass clause देखील वापरतात: Er sagt, dass er müde ist."
],
examples:[
["Er sagt, er sei müde.","तो म्हणतो की तो थकलेला आहे.","एअर झाक्ट एअर झाय म्यूडे"],
["Sie sagt, sie habe keine Zeit.","ती म्हणते की तिच्याकडे वेळ नाही.","झी झाक्ट झी हाबे काइने त्साइट"],
["Der Lehrer sagt, die Prüfung sei leicht.","शिक्षक म्हणतात की परीक्षा सोपी आहे.","डेर लेअरर झाक्ट डी प्र्यूफुंग झाय लायख्ट"],
["Er sagt, er komme morgen.","तो म्हणतो की तो उद्या येईल.","एअर झाक्ट एअर कॉमे मॉर्गन"],
["Maria sagt, sie wohne in Berlin.","मारिया म्हणते की ती बर्लिनमध्ये राहते.","मारिया झाक्ट झी वोनें इन बेर्लीन"],
["Der Arzt sagt, ich solle mehr schlafen.","डॉक्टर म्हणतात की मी जास्त झोपावे.","डेर आर्ट्स्ट झाक्ट इख झोले मेअर श्लाफेन"],
["Sie berichtet, sie habe den Zug verpasst.","ती सांगते की तिची ट्रेन चुकली.","झी बेरिख्टेट झी हाबे डेन त्सूक फेरपास्ट"],
["Er erklärt, das Wetter werde besser.","तो स्पष्ट करतो की हवामान चांगले होईल.","एअर एर्क्लेअर्ट दास वेटर वेअर्डे बेसर"]
],
quiz:[
{q:"Indirekte Rede म्हणजे?",options:["दुसऱ्याने सांगितलेली गोष्ट सांगणे","आज्ञा देणे","तुलना करणे"],a:0,why:"Indirect speech मध्ये दुसऱ्याचे म्हणणे सांगतात."},
{q:"Formal indirect speech मध्ये कोणता mood वापरतात?",options:["Konjunktiv I","Imperativ","Infinitiv"],a:0,why:"Konjunktiv I हा reported speech साठी वापरतात."},
{q:"sein चे Konjunktiv I रूप?",options:["sei","war","wäre"],a:0,why:"Konjunktiv I: sei."},
{q:"haben चे Konjunktiv I रूप?",options:["habe","hatte","hätte"],a:0,why:"Konjunktiv I: habe."},
{q:"Er sagt, er ___ müde.",options:["sei","war","ist"],a:0,why:"Reported speech मध्ये sei."},
{q:"Er sagt, er ___ morgen.",options:["komme","kam","kommt"],a:0,why:"Kommen चे Konjunktiv I: komme."},
{q:"रोजच्या भाषेत कोणती रचना वापरता येते?",options:["dass clause","फक्त Genitiv","फक्त Imperativ"],a:0,why:"Er sagt, dass er müde ist."},
{q:"Indirect speech मध्ये quotation marks आवश्यक आहेत का?",options:["नाही","हो, नेहमी","फक्त प्रश्नात"],a:0,why:"Reported speech मध्ये quotation marks आवश्यक नाहीत."},
{q:"sie habe म्हणजे कोणत्या verb चे रूप?",options:["haben","sein","werden"],a:0,why:"Habe हे haben चे Konjunktiv I रूप."},
{q:"Konjunktiv I आणि Indikativ एकसारखे दिसल्यास काय वापरू शकतो?",options:["Konjunktiv II","Imperativ","Perfekt"],a:0,why:"स्पष्टतेसाठी Konjunktiv II वापरतात."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B1 lessons 1-5 added successfully.");

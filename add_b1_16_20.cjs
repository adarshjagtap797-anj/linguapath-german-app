const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b1-plusquamperfekt-clauses"')) {
  console.log("B1 lessons 16-20 already exist.");
  process.exit(0);
}

const data = [
{
id:"b1-plusquamperfekt-clauses",
title:"B1.16 – Plusquamperfekt with Nachdem & Bevor",
intro:"भूतकाळातील दोन घटनांपैकी कोणती घटना आधी घडली हे सांगण्यासाठी Plusquamperfekt वापरतात.",
rules:[
"Plusquamperfekt = hatte किंवा war + Partizip II.",
"बहुतेक verbs सोबत hatte वापरतात.",
"Movement किंवा state change दाखवणाऱ्या अनेक verbs सोबत war वापरतात.",
"Nachdem नंतर आधी घडलेली घटना Plusquamperfekt मध्ये येते.",
"Bevor म्हणजे आधी. दोन घटनांचा क्रम स्पष्ट करण्यासाठी वापरतात.",
"Subordinate clause मध्ये conjugated verb शेवटी जातो.",
"Nachdem ich gegessen hatte, ging ich spazieren.",
"Past perfect आणि Präteritum/Perfekt एकत्र वापरून घटनांचा क्रम दाखवता येतो."
],
examples:[
["Nachdem ich gegessen hatte, ging ich spazieren.","जेवण झाल्यानंतर मी फिरायला गेलो.","नाखडेम इख गेगेसन हाटे गिंग इख श्पात्सीरेन"],
["Nachdem sie angekommen war, rief sie mich an.","ती पोहोचल्यानंतर तिने मला फोन केला.","नाखडेम झी आनगेकोमेन वार रीफ झी मिख आन"],
["Ich hatte meine Hausaufgaben gemacht.","मी माझा गृहपाठ केला होता.","इख हाटे माइने हाउसआउफगाबेन गेमाख्ट"],
["Er war schon eingeschlafen, bevor ich kam.","मी येण्यापूर्वी तो झोपला होता.","एअर वार शोन आइन्गेश्लाफेन बेफोर इख काम"],
["Nachdem wir gelernt hatten, machten wir eine Pause.","आम्ही अभ्यास केल्यानंतर विश्रांती घेतली.","नाखडेम वीअर गेलेर्न्ट हाटेन माख्टेन वीअर आयने पॉझे"],
["Bevor der Film begann, hatten wir Popcorn gekauft.","चित्रपट सुरू होण्यापूर्वी आम्ही पॉपकॉर्न घेतले होते.","बेफोर डेर फिल्म बेगान हाटेन वीअर पॉपकॉर्न गे kauf्ट"],
["Sie hatte den Zug verpasst, weil sie zu spät aufgestanden war.","ती उशिरा उठली होती म्हणून तिची ट्रेन चुकली होती.","झी हाटे डेन त्सूक फेरपास्ट वाइल झी त्सू श्पेट आउफगेष्टांडन वार"],
["Nachdem der Unterricht geendet hatte, gingen alle nach Hause.","वर्ग संपल्यानंतर सर्वजण घरी गेले.","नाखडेम डेर उन्टररिख्ट गेएंडेट हाटे गिंगेन आले नाख हाउझे"]
],
quiz:[
{q:"Plusquamperfekt कशाने तयार होतो?",options:["hatte/war + Partizip II","sein + Infinitiv","werden + Infinitiv"],a:0,why:"Plusquamperfekt = hatte किंवा war + Partizip II."},
{q:"खाणे या अर्थाच्या essen चे Plusquamperfekt?",options:["hatte gegessen","war gegessen","ist essen"],a:0,why:"Ich hatte gegessen."},
{q:"ankommen सोबत सामान्यतः कोणते auxiliary?",options:["war","hatte","wird"],a:0,why:"ankommen हा movement verb आहे; येथे war angekommen."},
{q:"nachdem चा अर्थ?",options:["केल्यानंतर","करण्यापूर्वी","जरी"],a:0,why:"nachdem = after."},
{q:"bevor चा अर्थ?",options:["करण्यापूर्वी","केल्यानंतर","म्हणून"],a:0,why:"bevor = before."},
{q:"Nachdem ich gegessen ___, ging ich.",options:["hatte","habe","bin"],a:0,why:"Past sequence मध्ये Plusquamperfekt: hatte gegessen."},
{q:"Subordinate clause मध्ये verb कुठे जातो?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"nachdem/bevor clause मध्ये conjugated verb शेवटी येतो."},
{q:"Ich ___ schon geschlafen.",options:["hatte","bin","werde"],a:0,why:"schlafen चे येथे Plusquamperfekt: hatte geschlafen."},
{q:"Plusquamperfekt काय दाखवतो?",options:["भूतकाळातील आधी घडलेली घटना","भविष्यातील योजना","आज्ञा"],a:0,why:"Past मधील दुसऱ्या घटनेच्या आधीची घटना."},
{q:"Nachdem sie ___, rief sie mich an.",options:["angekommen war","ankommen ist","ankommt war"],a:0,why:"ankommen → war angekommen."}
]
},
{
id:"b1-passive-modal",
title:"B1.17 – Passiv with Modal Verbs",
intro:"Modal verbs सोबत Passive वापरल्यास एखादी गोष्ट करणे आवश्यक, शक्य किंवा परवानगीचे आहे असे सांगता येते.",
rules:[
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
examples:[
["Das Auto muss repariert werden.","गाडी दुरुस्त केली पाहिजे.","दास आउटो मुस रेपारीर्ट वेर्डन"],
["Die Aufgabe kann heute erledigt werden.","काम आज पूर्ण केले जाऊ शकते.","डी आउफगाबे कान हॉयटे एर्लेडिग्ट वेर्डन"],
["Hier darf nicht geraucht werden.","येथे धूम्रपान करण्याची परवानगी नाही.","हीअर डार्फ निश्ट गेऱाउख्ट वेर्डन"],
["Der Bericht soll morgen geschrieben werden.","अहवाल उद्या लिहिला पाहिजे.","डेर बेरिख्ट झोल मॉर्गन गेश्रिबेन वेर्डन"],
["Die Fenster müssen geschlossen werden.","खिडक्या बंद केल्या पाहिजेत.","डी फेन्स्टर म्युसन गे श्लोसन वेर्डन"],
["Das Problem konnte schnell gelöst werden.","समस्या लवकर सोडवता आली.","दास प्रोब्लेम कोन्टे श्नेल गेल्योस्ट वेर्डन"],
["Die Prüfung musste verschoben werden.","परीक्षा पुढे ढकलावी लागली.","डी प्र्यूफुंग मुस्टे फेरशोबेन वेर्डन"],
["Der Termin kann online vereinbart werden.","वेळ ऑनलाइन ठरवता येऊ शकते.","डेर टेर्मीन कान ऑनलाइन फेरआइनबार्ट वेर्डन"]
],
quiz:[
{q:"Modalverb + Passiv ची योग्य रचना?",options:["Modal + Partizip II + werden","werden + Modal + Infinitiv","Partizip II + sein"],a:0,why:"उदा. muss repariert werden."},
{q:"Das Auto muss ___ werden.",options:["repariert","reparieren","repariere"],a:0,why:"Partizip II = repariert."},
{q:"dürfen चा अर्थ?",options:["परवानगी असणे","करावे लागणे","इच्छा असणे"],a:0,why:"dürfen = may/be allowed to."},
{q:"müssen चा अर्थ?",options:["करणे आवश्यक असणे","शक्यता","आवडणे"],a:0,why:"müssen = must."},
{q:"Hier darf nicht ___ werden.",options:["geraucht","rauchen","raucht"],a:0,why:"Passiv मध्ये Partizip II वापरतात."},
{q:"Modal verb वाक्यात कुठे येतो?",options:["दुसऱ्या स्थानी","शेवटी","पहिल्या स्थानी नेहमी"],a:0,why:"Main clause मध्ये conjugated modal verb दुसऱ्या स्थानी."},
{q:"Die Aufgabe kann erledigt ___.",options:["werden","wird","worden"],a:0,why:"Passive infinitive मध्ये werden शेवटी."},
{q:"sollen चा अर्थ?",options:["करायला हवे/सूचना","परवानगी","भूतकाळ"],a:0,why:"sollen = should/be supposed to."},
{q:"भूतकाळातील modal passive मध्ये कोणते रूप?",options:["konnte gelöst werden","kann gelöst worden","können lösen"],a:0,why:"konnte + Partizip II + werden."},
{q:"योग्य वाक्य कोणते?",options:["Die Fenster müssen geschlossen werden.","Die Fenster müssen werden geschlossen.","Die Fenster geschlossen müssen werden."],a:0,why:"Modal + Partizip II + werden."}
]
},
{
id:"b1-konjunktiv-requests-advice",
title:"B1.18 – Konjunktiv II: Requests & Advice",
intro:"Konjunktiv II चा वापर नम्र विनंती, सल्ला, इच्छा आणि काल्पनिक परिस्थिती सांगण्यासाठी होतो.",
rules:[
"könnte = करू शकेन का? नम्र विनंतीसाठी.",
"würde + Infinitiv = केले असते/करायला आवडेल.",
"sollte = करायला हवे; सल्ला देण्यासाठी.",
"hätte = असते; haben चे Konjunktiv II.",
"wäre = असतो/असते; sein चे Konjunktiv II.",
"Ich würde gern Deutsch lernen = मला जर्मन शिकायला आवडेल.",
"Könnten Sie mir helfen? = तुम्ही मला मदत करू शकाल का?",
"विनंती करताना könnten आणि würden हे अधिक नम्र वाटतात."
],
examples:[
["Könnten Sie mir bitte helfen?","तुम्ही कृपया मला मदत करू शकाल का?","क्योन्टन झी मीर बिटे हेल्फेन"],
["Ich würde gern einen Kaffee trinken.","मला एक कॉफी प्यायला आवडेल.","इख वुर्डे गेर्न आयनन काफे ट्रिंकेन"],
["Du solltest mehr Wasser trinken.","तू जास्त पाणी प्यायला हवे.","डू झोल्टेस्ट मेअर वासर ट्रिंकेन"],
["Wenn ich Zeit hätte, würde ich reisen.","माझ्याकडे वेळ असता तर मी प्रवास केला असता.","वेन इख त्साइट हेटे वुर्डे इख रायझेन"],
["An deiner Stelle würde ich früher anfangen.","तुझ्या जागी असतो तर मी लवकर सुरुवात केली असती.","आन डाइनर श्टेले वुर्डे इख फ्र्यूअर आनफांगन"],
["Wäre es möglich, morgen zu kommen?","उद्या येणे शक्य असेल का?","वेअरे एस म्योक्लिश मॉर्गन त्सू कोमेन"],
["Ich hätte gern mehr Informationen.","मला अधिक माहिती हवी आहे.","इख हेटे गेर्न मेअर इन्फॉर्मात्सियोनन"],
["Könntest du das bitte wiederholen?","तू कृपया ते पुन्हा सांगू शकशील का?","क्योन्टेस्ट डू दास बिटे वीडरहोलन"]
],
quiz:[
{q:"नम्र विनंतीसाठी कोणता शब्द योग्य?",options:["könnten","müssen","sind"],a:0,why:"Könnten Sie... ही नम्र विनंती आहे."},
{q:"würde नंतर काय येते?",options:["Infinitiv","Partizip II","Article"],a:0,why:"würde + Infinitiv."},
{q:"सल्ला देण्यासाठी कोणते रूप?",options:["sollte","wurde","war"],a:0,why:"sollte = should."},
{q:"sein चे Konjunktiv II?",options:["wäre","war","ist"],a:0,why:"sein → wäre."},
{q:"haben चे Konjunktiv II?",options:["hätte","hatte","habe"],a:0,why:"haben → hätte."},
{q:"Ich ___ gern reisen.",options:["würde","werde","bin"],a:0,why:"इच्छा व्यक्त करण्यासाठी würde gern."},
{q:"Du solltest mehr lernen म्हणजे?",options:["तू अधिक अभ्यास करायला हवा","तू अभ्यास केला","तू अभ्यास करणार"],a:0,why:"solltest = सल्ला."},
{q:"Wenn ich Zeit ___, würde ich kommen.",options:["hätte","habe","hat"],a:0,why:"काल्पनिक परिस्थितीत hätte."},
{q:"अधिक नम्र वाक्य कोणते?",options:["Könnten Sie mir helfen?","Sie helfen mir!","Du musst helfen!"],a:0,why:"Könnten वापरल्याने विनंती नम्र होते."},
{q:"An deiner Stelle würde ich... म्हणजे?",options:["तुझ्या जागी असतो तर मी...","मी तुझ्याकडे जातो","तू माझ्या जागी आहेस"],a:0,why:"सल्ला देण्याचा सामान्य phrase."}
]
},
{
id:"b1-adverbial-clauses-advanced",
title:"B1.19 – Advanced Adverbial Clauses",
intro:"संबंध, वेळ, अट आणि विरोध दाखवण्यासाठी sobald, solange, obwohl, während आणि falls यांसारखे शब्द वापरतात.",
rules:[
"sobald = जसेच; घटना घडताच दुसरी घटना.",
"solange = जोपर्यंत; कालावधी दाखवतो.",
"obwohl = जरी; विरोध दाखवतो.",
"während = जेव्हा/दरम्यान किंवा तर; संदर्भानुसार.",
"falls = जर असेल तर; शक्यता किंवा अट.",
"Subordinate clause मध्ये conjugated verb शेवटी येतो.",
"Clause सुरुवातीला आल्यास main clause मध्ये verb लगेच subject च्या आधी येतो.",
"Falls du Fragen hast, kannst du mich anrufen."
],
examples:[
["Sobald ich zu Hause bin, rufe ich dich an.","मी घरी पोहोचताच तुला फोन करतो.","झोबाल्ड इख त्सू हाउझे बिन रूफे इख डिश आन"],
["Solange du lernst, helfe ich dir.","जोपर्यंत तू अभ्यास करतोस, तोपर्यंत मी तुला मदत करतो.","झोलांगे डू लेर्न्स्ट हेल्फे इख दीर"],
["Obwohl er müde ist, arbeitet er weiter.","तो थकलेला असूनही काम सुरू ठेवतो.","ओबवोल एअर म्यूडे इस्त आर्बायटेट एअर वायटर"],
["Während ich koche, hört meine Schwester Musik.","मी स्वयंपाक करत असताना माझी बहीण संगीत ऐकते.","वेअरेंड इख कोखे ह्योर्ट माइने श्वेस्टर मुझीक"],
["Falls es regnet, bleiben wir zu Hause.","जर पाऊस पडला तर आम्ही घरी राहू.","फाल्स एस रेग्नेट ब्लाइबेन वीअर त्सू हाउझे"],
["Sobald der Unterricht endet, gehen wir nach Hause.","वर्ग संपताच आम्ही घरी जातो.","झोबाल्ड डेर उन्टररिख्ट एन्डेट गेहेन वीअर नाख हाउझे"],
["Solange ich gesund bin, kann ich arbeiten.","जोपर्यंत मी निरोगी आहे, तोपर्यंत काम करू शकतो.","झोलांगे इख गेझुंट बिन कान इख आर्बायटन"],
["Obwohl das Wetter schlecht war, machten wir einen Ausflug.","हवामान खराब असूनही आम्ही सहलीला गेलो.","ओबवोल दास वेटर श्लेख्ट वार माख्टेन वीअर आयनन आउसफ्लूक"]
],
quiz:[
{q:"sobald चा अर्थ?",options:["जसेच","जरी","जोपर्यंत"],a:0,why:"sobald = as soon as."},
{q:"solange चा अर्थ?",options:["जोपर्यंत","जसेच","नाहीतर"],a:0,why:"solange = as long as."},
{q:"obwohl चा अर्थ?",options:["जरी","जर","नंतर"],a:0,why:"obwohl = although."},
{q:"falls चा अर्थ?",options:["जर असेल तर","दरम्यान","म्हणून"],a:0,why:"falls = in case/if."},
{q:"Subordinate clause मध्ये verb कुठे?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"Conjugated verb शेवटी जातो."},
{q:"___ es regnet, bleiben wir zu Hause.",options:["Falls","Obwohl","Sobald"],a:0,why:"Falls = जर पाऊस पडला तर."},
{q:"___ er müde ist, arbeitet er.",options:["Obwohl","Falls","Solange"],a:0,why:"विरोध दाखवण्यासाठी obwohl."},
{q:"Sobald ich ankomme, ___ ich dich an.",options:["rufe","ich rufe","angerufen"],a:0,why:"Subordinate clause नंतर main clause मध्ये verb आधी येतो."},
{q:"Während चा एक अर्थ कोणता?",options:["दरम्यान","नाहीतर","म्हणून"],a:0,why:"während = during/while."},
{q:"Solange du hier ___, bin ich glücklich.",options:["bist","sein","war"],a:0,why:"Solange clause मध्ये conjugated verb शेवटी: bist."}
]
},
{
id:"b1-conversation-argumentation",
title:"B1.20 – Conversation, Opinions & Argumentation",
intro:"B1 स्तरावर स्वतःचे मत सांगणे, कारण देणे, सहमती-असहमती व्यक्त करणे आणि चर्चेत भाग घेणे महत्त्वाचे आहे.",
rules:[
"Meiner Meinung nach = माझ्या मते.",
"Ich bin der Meinung, dass... = माझे मत आहे की...",
"Ich stimme dir zu = मी तुझ्याशी सहमत आहे.",
"Ich bin anderer Meinung = माझे मत वेगळे आहे.",
"Ein Vorteil ist, dass... = एक फायदा असा आहे की...",
"Ein Nachteil ist, dass... = एक तोटा असा आहे की...",
"Zum Beispiel = उदाहरणार्थ; außerdem = याशिवाय; deshalb = त्यामुळे.",
"Argument देताना मत + कारण + उदाहरण + निष्कर्ष अशी रचना वापरा."
],
examples:[
["Meiner Meinung nach ist Deutschlernen wichtig.","माझ्या मते जर्मन शिकणे महत्त्वाचे आहे.","माइनर माइनुंग नाख इस्त डॉइचलेर्नन विख्टिश"],
["Ich bin der Meinung, dass Sport gesund ist.","माझे मत आहे की खेळ आरोग्यासाठी चांगले आहेत.","इख बिन देर माइनुंग दास श्पोर्ट गेझुंट इस्त"],
["Ich stimme dir vollkommen zu.","मी तुझ्याशी पूर्णपणे सहमत आहे.","इख श्टिमे दीर फोलकोमेन त्सू"],
["Ich bin anderer Meinung, weil es teuer ist.","माझे मत वेगळे आहे कारण ते महाग आहे.","इख बिन आंडरर माइनुंग वाइल एस टॉयअर इस्त"],
["Ein Vorteil ist, dass man online lernen kann.","एक फायदा असा आहे की ऑनलाइन शिकता येते.","आइन फोर्टाइल इस्त दास मान ऑनलाइन लेर्नन कान"],
["Ein Nachteil ist, dass man viel Zeit braucht.","एक तोटा असा आहे की खूप वेळ लागतो.","आइन नाखटाइल इस्त दास मान फील त्साइट ब्राउख्ट"],
["Außerdem kann man neue Menschen kennenlernen.","याशिवाय नवीन लोकांना ओळखता येते.","आउस्सरडेम कान मान नॉयए मेंशन केननलेर्नन"],
["Zusammenfassend kann ich sagen, dass Bildung sehr wichtig ist.","थोडक्यात, शिक्षण खूप महत्त्वाचे आहे असे मी म्हणू शकतो.","त्सुझामेनफासेंड कान इख झागेन दास बिल्डुंग झेअर विख्टिश इस्त"]
],
quiz:[
{q:"Meiner Meinung nach म्हणजे?",options:["माझ्या मते","माझ्या घरात","माझ्या आधी"],a:0,why:"मत व्यक्त करण्यासाठी phrase."},
{q:"Ich stimme dir zu म्हणजे?",options:["मी तुझ्याशी सहमत आहे","मी तुझ्याशी बोलतो","मी तुला पाहतो"],a:0,why:"zustimmen = सहमत असणे."},
{q:"Ich bin anderer Meinung म्हणजे?",options:["माझे मत वेगळे आहे","मी सहमत आहे","मला माहिती नाही"],a:0,why:"वेगळे मत व्यक्त करण्यासाठी."},
{q:"Ein Vorteil म्हणजे?",options:["एक फायदा","एक तोटा","एक प्रश्न"],a:0,why:"Vorteil = advantage."},
{q:"Ein Nachteil म्हणजे?",options:["एक तोटा","एक फायदा","एक उदाहरण"],a:0,why:"Nachteil = disadvantage."},
{q:"Zum Beispiel चा अर्थ?",options:["उदाहरणार्थ","शेवटी","त्यामुळे"],a:0,why:"उदाहरण देण्यासाठी."},
{q:"Außerdem म्हणजे?",options:["याशिवाय","कारण","जरी"],a:0,why:"Außerdem = furthermore."},
{q:"मत + कारण + उदाहरण यांचा उपयोग कशासाठी?",options:["Argumentation","फक्त प्रश्न विचारणे","आज्ञा देणे"],a:0,why:"चर्चेत व्यवस्थित argument मांडण्यासाठी."},
{q:"Zusammenfassend म्हणजे?",options:["थोडक्यात/सारांशात","सुरुवातीला","उद्या"],a:0,why:"निष्कर्ष किंवा सारांश सुरू करण्यासाठी."},
{q:"Ich bin der Meinung, ___ Sport wichtig ist.",options:["dass","weil","obwohl"],a:0,why:"Ich bin der Meinung, dass... ही योग्य रचना."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B1 lessons 16-20 added successfully.");

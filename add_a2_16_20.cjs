const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found. No changes made.");
  process.exit(1);
}
if (s.includes('id: "a2-verbs-prepositions"')) {
  console.log("A2 lessons 16-20 already exist.");
  process.exit(0);
}

const data = [
{
id:"a2-verbs-prepositions",
title:"A2.16 – Verben mit Präpositionen",
intro:"काही German verbs ठरावीक prepositions सोबतच वापरले जातात. त्यांच्यानंतर कोणती case येते हे शिकणे महत्त्वाचे आहे.",
rules:[
"काही verbs विशिष्ट preposition सोबत वापरतात: warten auf, denken an, sprechen über.",
"warten auf + Akkusativ: Ich warte auf den Bus.",
"denken an + Akkusativ: Ich denke an dich.",
"sprechen mit + Dativ: Ich spreche mit meinem Lehrer.",
"sich interessieren für + Akkusativ: Ich interessiere mich für Musik.",
"teilnehmen an + Dativ: Ich nehme an dem Kurs teil.",
"fragen nach + Dativ: Er fragt nach dem Weg.",
"प्रत्येक verb आणि त्याची preposition एकत्र लक्षात ठेवा."
],
examples:[
["Ich warte auf den Bus.","मी बसची वाट पाहतो.","इख वार्टे आउफ डेन बुस"],
["Sie denkt an ihre Familie.","ती तिच्या कुटुंबाचा विचार करते.","झी डेंक्ट आन इरे फामिलिए"],
["Wir sprechen über das Wetter.","आम्ही हवामानाबद्दल बोलतो.","वीअर श्प्रेखेन यूबर दास वेटर"],
["Ich interessiere mich für Musik.","मला संगीतामध्ये रस आहे.","इख इंटरेसिएरे मिश फ्युअर मुझीक"],
["Er spricht mit seinem Vater.","तो त्याच्या वडिलांशी बोलतो.","एअर श्प्रिख्ट मिट झाइनम फाटर"],
["Ich nehme an dem Deutschkurs teil.","मी जर्मन कोर्समध्ये भाग घेतो.","इख नेमे आन डेम डॉइचकुर्स टाइल"],
["Sie fragt nach dem Bahnhof.","ती रेल्वे स्टेशनचा रस्ता विचारते.","झी फ्राक्ट नाख डेम बानहोफ"],
["Wir freuen uns auf die Ferien.","आम्ही सुट्ट्यांची आतुरतेने वाट पाहतो.","वीअर फ्रॉएन उन्स आउफ डी फेरीन"]
],
quiz:[
{q:"warten कोणत्या preposition सोबत?",options:["auf","mit","von"],a:0,why:"warten auf + Akkusativ."},
{q:"denken ___ dich.",options:["an","mit","bei"],a:0,why:"denken an + Akkusativ."},
{q:"sprechen mit नंतर कोणती case?",options:["Dativ","Akkusativ","Nominativ"],a:0,why:"mit नेहमी Dativ घेतो."},
{q:"sich interessieren ___ Musik.",options:["für","von","nach"],a:0,why:"sich interessieren für + Akkusativ."},
{q:"teilnehmen ___ dem Kurs.",options:["an","auf","über"],a:0,why:"teilnehmen an + Dativ."},
{q:"fragen nach नंतर कोणती case?",options:["Dativ","Akkusativ","Genitiv"],a:0,why:"nach + Dativ."},
{q:"Ich warte auf ___ Bus.",options:["den","dem","der"],a:0,why:"Bus masculine Akkusativ: den Bus."},
{q:"mit ___ Vater.",options:["meinem","meinen","mein"],a:0,why:"mit + Dativ: meinem Vater."},
{q:"über das Wetter म्हणजे?",options:["हवामानाबद्दल","हवामानापासून","हवामानासाठी"],a:0,why:"über das Wetter = about the weather."},
{q:"योग्य वाक्य कोणते?",options:["Ich denke an dich.","Ich denke mit dich.","Ich denke auf dich."],a:0,why:"denken an ही योग्य जोड आहे."}
]
},
{
id:"a2-genitiv-advanced",
title:"A2.17 – Genitiv Advanced",
intro:"Genitiv चा वापर मालकी किंवा संबंध दाखवण्यासाठी होतो. मराठीत याचा अर्थ 'चा, ची, चे' असा होतो.",
rules:[
"Genitiv मालकी किंवा संबंध दाखवतो.",
"Masculine आणि neuter noun सोबत article des वापरतात.",
"Feminine आणि plural noun सोबत der वापरतात.",
"Masculine/neuter noun च्या शेवटी अनेकदा -s किंवा -es येते: des Vaters, des Kindes.",
"उदाहरण: Das Auto des Mannes = त्या माणसाची कार.",
"wegen + Genitiv हा formal German मध्ये सामान्य वापर आहे.",
"während + Genitiv म्हणजे 'दरम्यान'.",
"Genitiv मध्ये noun आणि article दोन्ही योग्य बदलणे महत्त्वाचे आहे."
],
examples:[
["Das Auto des Mannes ist neu.","त्या माणसाची कार नवीन आहे.","दास आउटो डेस मानेस इस्त नॉय"],
["Das Zimmer der Frau ist groß.","त्या महिलेची खोली मोठी आहे.","दास त्सिमर देर फ्राउ इस्त ग्रोस"],
["Die Farbe des Hauses ist weiß.","घराचा रंग पांढरा आहे.","डी फार्बे डेस हाउसेस इस्त वाइस"],
["Der Name des Kindes ist Paul.","मुलाचे नाव पॉल आहे.","डेर नामे डेस किंडेस इस्त पाउल"],
["Die Bücher der Schüler sind hier.","विद्यार्थ्यांची पुस्तके इथे आहेत.","डी ब्युखर देर श्यूलर झिंट हीअर"],
["Wegen des Regens bleiben wir zu Hause.","पावसामुळे आम्ही घरी राहतो.","वेगन डेस रेगन्स ब्लाइबेन वीअर त्सू हाउझे"],
["Während des Unterrichts ist es ruhig.","वर्गादरम्यान शांतता असते.","वेअरेंड डेस उन्टररिख्ट्स इस्त एस रूइश"],
["Die Tür des Hauses ist offen.","घराचा दरवाजा उघडा आहे.","डी ट्युअर डेस हाउसेस इस्त ओफेन"]
],
quiz:[
{q:"Genitiv काय दाखवतो?",options:["मालकी किंवा संबंध","फक्त वेळ","फक्त दिशा"],a:0,why:"Genitiv possession/relationship दाखवतो."},
{q:"Masculine Genitiv article?",options:["des","der","dem"],a:0,why:"Masculine मध्ये des."},
{q:"Feminine Genitiv article?",options:["der","des","den"],a:0,why:"Feminine मध्ये der."},
{q:"Das Auto ___ Mannes.",options:["des","dem","den"],a:0,why:"Mann masculine Genitiv: des Mannes."},
{q:"Genitiv मध्ये अनेक masculine nouns च्या शेवटी काय येते?",options:["-s किंवा -es","-en नेहमी","-e नेहमी"],a:0,why:"उदा. des Vaters, des Kindes."},
{q:"wegen चा अर्थ?",options:["मुळे","साठी","पासून"],a:0,why:"wegen = because of."},
{q:"während चा अर्थ?",options:["दरम्यान","नंतर","आधी"],a:0,why:"während = during."},
{q:"Die Farbe ___ Hauses.",options:["des","dem","den"],a:0,why:"Haus neuter Genitiv: des Hauses."},
{q:"Plural Genitiv article?",options:["der","des","dem"],a:0,why:"Plural Genitiv मध्ये der."},
{q:"योग्य Genitiv कोणता?",options:["des Vaters","dem Vater","den Vater"],a:0,why:"des Vaters हा Genitiv आहे."}
]
},
{
id:"a2-plusquamperfekt",
title:"A2.18 – Plusquamperfekt",
intro:"Plusquamperfekt म्हणजे भूतकाळातील एका घटनेच्या आधी घडलेली घटना. इंग्रजीतील 'had done' सारखा याचा अर्थ होतो.",
rules:[
"Plusquamperfekt ची रचना: hatte/war + Partizip II.",
"बहुतेक verbs सोबत hatte वापरतात.",
"हालचाल किंवा अवस्था बदल दाखवणाऱ्या काही verbs सोबत war वापरतात.",
"Ich hatte gegessen = मी जेवून घेतले होते.",
"Er war gegangen = तो गेला होता.",
"Partizip II वाक्याच्या शेवटी येतो.",
"दोन भूतकाळातील घटनांमध्ये आधी घडलेली घटना Plusquamperfekt मध्ये सांगतात.",
"nachdem सोबत Plusquamperfekt चा वापर सामान्य आहे."
],
examples:[
["Ich hatte schon gegessen.","मी आधीच जेवून घेतले होते.","इख हाटे शोन गेएसन"],
["Er war nach Hause gegangen.","तो घरी गेला होता.","एअर वार नाख हाउझे गेगांगन"],
["Wir hatten den Film gesehen.","आम्ही चित्रपट पाहिला होता.","वीअर हाटेन डेन फिल्म गेझेन"],
["Sie hatte ihre Hausaufgaben gemacht.","तिने गृहपाठ केला होता.","झी हाटे इरे हाउसआउफगाबेन गेमाख्ट"],
["Nachdem ich gelernt hatte, schlief ich.","अभ्यास केल्यानंतर मी झोपलो.","नाखडेम इख गेलेअर्न्ट हाटे श्लीफ इख"],
["Der Zug war schon abgefahren.","ट्रेन आधीच निघून गेली होती.","डेर त्सूक वार शोन आपगेफारेन"],
["Meine Mutter hatte gekocht.","माझ्या आईने स्वयंपाक केला होता.","माइने मुटर हाटे गेकोख्ट"],
["Wir waren früh angekommen.","आम्ही लवकर पोहोचलो होतो.","वीअर वारन फ्र्यू आन्गेकोमेन"]
],
quiz:[
{q:"Plusquamperfekt ची रचना?",options:["hatte/war + Partizip II","werden + infinitive","sein + adjective"],a:0,why:"Plusquamperfekt = hatte/war + Partizip II."},
{q:"Ich ___ gegessen.",options:["hatte","bin","werde"],a:0,why:"Essen सोबत hatte."},
{q:"Er ___ gegangen.",options:["war","hatte","wird"],a:0,why:"Gehen सोबत war."},
{q:"Plusquamperfekt कधी वापरतात?",options:["भूतकाळातील आधीची घटना","भविष्यकाळ","आज्ञा"],a:0,why:"एका भूतकाळातील घटनेच्या आधी घडलेली घटना."},
{q:"Partizip II कुठे येतो?",options:["शेवटी","सुरुवातीला","subject आधी"],a:0,why:"Partizip II शेवटी."},
{q:"Ich hatte den Film ___.",options:["gesehen","sehen","sieht"],a:0,why:"Sehen चे Partizip II = gesehen."},
{q:"Nachdem चा अर्थ?",options:["केल्यानंतर/जेव्हा","कारण","पण"],a:0,why:"Nachdem = after."},
{q:"Wir ___ angekommen.",options:["waren","hatten","sind"],a:0,why:"Ankommen सोबत Plusquamperfekt मध्ये waren."},
{q:"Sie hatte gekocht म्हणजे?",options:["तिने स्वयंपाक केला होता","ती स्वयंपाक करते","ती स्वयंपाक करेल"],a:0,why:"Hatte gekocht = had cooked."},
{q:"Plusquamperfekt मध्ये auxiliary कोणते?",options:["hatte किंवा war","kann किंवा muss","wird किंवा soll"],a:0,why:"Hatte/war ही auxiliary रूपे वापरतात."}
]
},
{
id:"a2-prateritum-common",
title:"A2.19 – Präteritum: Common Verbs",
intro:"Präteritum हा भूतकाळाचा प्रकार आहे. तो विशेषतः लिखित German मध्ये आणि sein, haben, modal verbs सारख्या सामान्य verbs सोबत बोलण्यातही वापरला जातो.",
rules:[
"Präteritum हा simple past tense आहे.",
"sein → war, haben → hatte.",
"werden → wurde.",
"Modal verbs: können → konnte, müssen → musste, wollen → wollte.",
"नियमित verbs मध्ये अनेकदा verb stem + te वापरतात: machen → machte.",
"काही verbs अनियमित असतात: gehen → ging, kommen → kam.",
"Ich war müde = मी थकलो होतो.",
"Modal verb Präteritum मध्ये वापरल्यास दुसरा infinitive शेवटी येऊ शकतो: Ich musste lernen."
],
examples:[
["Ich war gestern krank.","मी काल आजारी होतो.","इख वार गेस्टर्न क्रांक"],
["Sie hatte keine Zeit.","तिच्याकडे वेळ नव्हता.","झी हाटे काइने त्साइट"],
["Er ging nach Hause.","तो घरी गेला.","एअर गिंग नाख हाउझे"],
["Wir kamen spät an.","आम्ही उशिरा पोहोचलो.","वीअर कामेन श्पेट आन"],
["Ich machte meine Hausaufgaben.","मी माझा गृहपाठ केला.","इख माख्टे माइने हाउसआउफगाबेन"],
["Sie konnte gut schwimmen.","ती चांगले पोहू शकत होती.","झी कॉन्टे गूट श्विमेन"],
["Er musste früh aufstehen.","त्याला लवकर उठावे लागले.","एअर मुस्ते फ्र्यू आउफश्टेएन"],
["Wir wollten Deutsch lernen.","आम्हाला जर्मन शिकायचे होते.","वीअर वोल्टेन डॉइच लेअरनेन"]
],
quiz:[
{q:"sein चे Präteritum?",options:["war","hatte","wurde"],a:0,why:"Sein → war."},
{q:"haben चे Präteritum?",options:["hatte","war","ging"],a:0,why:"Haben → hatte."},
{q:"gehen चे Präteritum?",options:["ging","gegeht","ginge"],a:0,why:"Gehen → ging."},
{q:"machen चे Präteritum?",options:["machte","macht","gemacht"],a:0,why:"Machen → machte."},
{q:"können चे Präteritum?",options:["konnte","könnte","gekonnt"],a:0,why:"Können → konnte."},
{q:"müssen चे Präteritum?",options:["musste","müsste","gemusst"],a:0,why:"Müssen → musste."},
{q:"Ich ___ gestern krank.",options:["war","bin","hatte"],a:0,why:"कालच्या अवस्थेसाठी war."},
{q:"Er ___ nach Hause.",options:["ging","geht","gegangen"],a:0,why:"Gehen चे Präteritum ging."},
{q:"Modal verb नंतर दुसरा verb कुठे येतो?",options:["शेवटी infinitive","सुरुवातीला","article आधी"],a:0,why:"Ich musste lernen – lernen शेवटी."},
{q:"wollen चे Präteritum?",options:["wollte","wollt","gewollt"],a:0,why:"Wollen → wollte."}
]
},
{
id:"a2-conversation-building",
title:"A2.20 – Conversation & Sentence Building",
intro:"या lesson मध्ये A2 स्तरावरील रोजच्या संभाषणाचा सराव करू. प्रश्न विचारणे, उत्तर देणे, कारण सांगणे आणि दोन वाक्ये जोडणे शिकू.",
rules:[
"साध्या वाक्यात conjugated verb दुसऱ्या स्थानी येतो.",
"प्रश्नशब्द असलेल्या प्रश्नात प्रश्नशब्द प्रथम आणि verb दुसऱ्या स्थानी येतो.",
"Yes/No प्रश्नात verb प्रथम येतो.",
"weil वापरल्यावर subordinate clause मध्ये verb शेवटी जातो.",
"aber, und, oder यांसारखे conjunctions वाक्य जोडतात.",
"Perfekt मध्ये haben/sein + Partizip II वापरतात.",
"विनम्र विनंतीसाठी Könnten Sie...? वापरा.",
"उत्तर देताना पूर्ण वाक्य वापरण्याचा सराव करा."
],
examples:[
["Wie heißt du? – Ich heiße Adarsh.","तुझे नाव काय? – माझे नाव आदर्श आहे.","वी हायस्ट डू – इख हायसे आदर्श"],
["Wo wohnst du? – Ich wohne in Indien.","तू कुठे राहतोस? – मी भारतात राहतो.","वो वोनस्ट डू – इख वोनें इन इंडियन"],
["Was machst du am Wochenende? – Ich lerne Deutsch.","वीकेंडला तू काय करतोस? – मी जर्मन शिकतो.","वास माख्स्ट डू आम वोखनएंडे – इख लेअर्ने डॉइच"],
["Warum lernst du Deutsch? – Weil ich in Deutschland studieren möchte.","तू जर्मन का शिकतोस? – कारण मला जर्मनीमध्ये शिकायचे आहे.","वारुम लेअर्न्स्ट डू डॉइच – वाइल इख इन डॉइचलांट श्टुडिरेन म्योक्टे"],
["Was hast du gestern gemacht? – Ich habe gelernt.","तू काल काय केलेस? – मी अभ्यास केला.","वास हास्ट डू गेस्टर्न गेमाख्ट – इख हाबे गेलेअर्न्ट"],
["Kannst du mir bitte helfen? – Ja, natürlich.","तू मला मदत करू शकतोस का? – हो, नक्कीच.","कान्स्ट डू मीर बिटे हेल्फेन – या, नाट्युरलिश"],
["Was möchtest du essen? – Ich möchte eine Pizza essen.","तुला काय खायचे आहे? – मला पिझ्झा खायचा आहे.","वास म्योक्टेस्ट डू एसन – इख म्योक्टे आयने पित्सा एसन"],
["Wie kommst du zur Universität? – Ich fahre mit dem Bus.","तू विद्यापीठात कसा जातोस? – मी बसने जातो.","वी कॉम्स्ट डू त्सुर उनिवेर्सिटेट – इख फारे मिट डेम बुस"]
],
quiz:[
{q:"साध्या वाक्यात verb कुठे येतो?",options:["दुसऱ्या स्थानी","शेवटी नेहमी","सुरुवातीला नेहमी"],a:0,why:"German main clause मध्ये verb second position."},
{q:"W-Frage मध्ये पहिल्या स्थानी काय?",options:["प्रश्नशब्द","Partizip II","Article"],a:0,why:"Wie, Wo, Was असे प्रश्नशब्द प्रथम येतात."},
{q:"Yes/No प्रश्नात verb कुठे?",options:["पहिल्या स्थानी","शेवटी","तिसऱ्या स्थानी"],a:0,why:"Kommst du? – verb प्रथम."},
{q:"weil नंतर verb कुठे?",options:["शेवटी","दुसऱ्या स्थानी","सुरुवातीला"],a:0,why:"Weil subordinate clause मध्ये verb शेवटी."},
{q:"'काल' साठी German शब्द?",options:["gestern","morgen","heute"],a:0,why:"Gestern = yesterday."},
{q:"'वीकेंड' साठी शब्द?",options:["Wochenende","Wochentag","Monat"],a:0,why:"Wochenende = weekend."},
{q:"Perfekt ची रचना?",options:["haben/sein + Partizip II","werden + adjective","zu + noun"],a:0,why:"Perfekt मध्ये auxiliary आणि Partizip II."},
{q:"नम्र विनंती कोणती?",options:["Könnten Sie mir helfen?","Du musst gehen!","Ich gehe."],a:0,why:"Könnten Sie ही नम्र विनंती आहे."},
{q:"'कारण' सांगण्यासाठी कोणता शब्द?",options:["weil","aber","oder"],a:0,why:"Weil = because."},
{q:"'मी बसने जातो' याचे योग्य German?",options:["Ich fahre mit dem Bus.","Ich Bus fahre mit.","Ich fahre der Bus."],a:0,why:"Mit + Dativ: mit dem Bus."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("A2 lessons 16-20 added successfully.");

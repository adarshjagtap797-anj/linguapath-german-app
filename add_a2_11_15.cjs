const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found. No changes made.");
  process.exit(1);
}
if (s.includes('id: "a2-infinitiv-zu"')) {
  console.log("Lessons 11-15 already exist.");
  process.exit(0);
}

const data = [
{
id:"a2-infinitiv-zu",
title:"A2.11 – Infinitiv mit zu",
intro:"German मध्ये एका verb नंतर दुसरी कृती सांगताना zu + infinitive वापरतात. इच्छा, प्रयत्न, योजना आणि निर्णय सांगताना हा प्रकार महत्त्वाचा आहे.",
rules:[
"Infinitiv म्हणजे verb चे मूळ रूप: lernen, machen, gehen.",
"सामान्य verbs सोबत zu infinitive च्या आधी येतो: Ich hoffe, Deutsch zu lernen.",
"Separable verbs मध्ये zu prefix आणि verb यांच्या मध्ये येतो: einzukaufen → einzukaufen.",
"Modal verbs नंतर zu वापरत नाहीत: Ich kann schwimmen.",
"haben/sein + zu आणि um...zu यांचे वेगळे उपयोग आहेत.",
"um...zu चा अर्थ 'करण्यासाठी' असा होतो.",
"Ich habe vor, in Deutschland zu studieren = माझा जर्मनीमध्ये शिकण्याचा विचार आहे.",
"काही verbs: versuchen, vergessen, hoffen, planen, beginnen."
],
examples:[
["Ich hoffe, Deutsch zu lernen.","मला जर्मन शिकण्याची आशा आहे.","इख होफे डॉइच त्सू लेअरनेन"],
["Er versucht, pünktlich zu kommen.","तो वेळेवर येण्याचा प्रयत्न करतो.","एअर फेरझूख्ट प्यून्टलिश त्सू कोमेन"],
["Ich habe vor, in Deutschland zu studieren.","माझा जर्मनीमध्ये शिकण्याचा विचार आहे.","इख हाबे फोर इन डॉइचलांट त्सू श्टुडिरेन"],
["Sie vergisst, die Tür abzuschließen.","ती दरवाजा लॉक करायला विसरते.","झी फेरगीस्ट डी ट्युअर आपत्सुश्लीसेन"],
["Wir planen, ein Haus zu kaufen.","आम्ही घर खरेदी करण्याची योजना आखतो.","वीअर प्लानेन आइन हाउस त्सू काउफेन"],
["Ich lerne Deutsch, um in Deutschland zu arbeiten.","जर्मनीमध्ये काम करण्यासाठी मी जर्मन शिकतो.","इख लेअर्ने डॉइच उम इन डॉइचलांट त्सू आर्बायटन"],
["Er beginnt, ein Buch zu lesen.","तो पुस्तक वाचायला सुरुवात करतो.","एअर बेगिन्ट आइन बूख त्सू लेझन"],
["Ich habe keine Zeit, fernzusehen.","माझ्याकडे टीव्ही पाहण्यासाठी वेळ नाही.","इख हाबे काइने त्साइट फेअरनत्सुजेएन"]
],
quiz:[
{q:"Infinitiv mit zu मध्ये काय वापरतात?",options:["zu + infinitive","nur Partizip II","फक्त adjective"],a:0,why:"Zu infinitive च्या आधी येतो."},
{q:"Ich hoffe, Deutsch ___ lernen.",options:["zu","bin","habe"],a:0,why:"Hoffen नंतर zu lernen."},
{q:"Modal verbs नंतर zu वापरतात का?",options:["नाही","नेहमी","फक्त plural मध्ये"],a:0,why:"Ich kann schwimmen – zu नाही."},
{q:"um...zu चा अर्थ?",options:["करण्यासाठी","कारण","काल"],a:0,why:"Purpose सांगण्यासाठी um...zu."},
{q:"Einkaufen मध्ये zu कुठे?",options:["einzukaufen","zu einkaufen","einkaufenzu"],a:0,why:"Separable verb मध्ये prefix आणि verb मध्ये zu."},
{q:"Versuchen म्हणजे?",options:["प्रयत्न करणे","विसरणे","झोपणे"],a:0,why:"Versuchen = to try."},
{q:"Ich plane, Deutsch ___ lernen.",options:["zu","bin","habe"],a:0,why:"Planen नंतर zu lernen."},
{q:"Ich kann Deutsch sprechen या वाक्यात zu का नाही?",options:["Modal verb आहे","भूतकाळ आहे","प्रश्न आहे"],a:0,why:"Modal verb + infinitive, zu शिवाय."},
{q:"Vergessen म्हणजे?",options:["विसरणे","शिकणे","खरेदी करणे"],a:0,why:"Vergessen = to forget."},
{q:"Infinitiv चे उदाहरण कोणते?",options:["lernen","gelernt","lernte"],a:0,why:"Lernen हे infinitive आहे."}
]
},
{
id:"a2-konjunktiv-ii",
title:"A2.12 – Konjunktiv II Basics",
intro:"Konjunktiv II चा वापर नम्र विनंती, कल्पना, इच्छा आणि काल्पनिक परिस्थिती व्यक्त करण्यासाठी होतो.",
rules:[
"würde + infinitive हा सामान्य pattern आहे.",
"Ich würde reisen = मी प्रवास केला असता.",
"könnte = करू शकलो असतो; müsste = करावे लागले असते.",
"hätte = असते; wäre = असतो/असते.",
"नम्र विनंती: Könnten Sie mir helfen?",
"इच्छा: Ich hätte gern einen Kaffee.",
"काल्पनिक परिस्थिती: Wenn ich reich wäre, würde ich reisen.",
"würde वाक्यात conjugate होते; infinitive शेवटी येतो."
],
examples:[
["Ich würde gern nach Berlin reisen.","मला बर्लिनला प्रवास करायला आवडेल.","इख वुर्डे गेअरन नाख बेर्लीन रायझन"],
["Könnten Sie mir bitte helfen?","आपण कृपया मला मदत करू शकाल का?","कॉन्टन झी मीर बिटे हेल्फेन"],
["Ich hätte gern einen Kaffee.","मला एक कॉफी हवी आहे.","इख हेत्ते गेअरन आयनन काफे"],
["Wenn ich Zeit hätte, würde ich Deutsch lernen.","माझ्याकडे वेळ असता तर मी जर्मन शिकलो असतो.","वेन इख त्साइट हेत्ते वुर्डे इख डॉइच लेअरनेन"],
["Er wäre gern Arzt.","त्याला डॉक्टर व्हायला आवडले असते.","एअर वेअरे गेअरन आर्ट्स्ट"],
["Wir könnten morgen kommen.","आम्ही उद्या येऊ शकलो असतो.","वीअर कॉन्टन मॉर्गन कोमेन"],
["An deiner Stelle würde ich üben.","तुझ्या जागी असतो तर मी सराव केला असता.","आन डायनर श्टेले वुर्डे इख यूबेन"],
["Dürfte ich hier sitzen?","मी इथे बसू शकतो का?","ड्यूर्फ्टे इख हीअर झित्सन"]
],
quiz:[
{q:"Konjunktiv II कशासाठी वापरतात?",options:["नम्र विनंती व कल्पना","फक्त वर्तमान","फक्त आदेश"],a:0,why:"कल्पना, इच्छा आणि नम्र विनंतीसाठी."},
{q:"Würde नंतर काय येते?",options:["Infinitive","Partizip II","Article"],a:0,why:"Würde + infinitive."},
{q:"Könnte म्हणजे?",options:["शकले असते","केले आहे","करणार आहे"],a:0,why:"Könnte = could."},
{q:"Hätte म्हणजे?",options:["असते","आहे","होते"],a:0,why:"Hätte हे haben चे Konjunktiv II रूप."},
{q:"Wäre हे कोणत्या verb चे रूप?",options:["sein","haben","machen"],a:0,why:"Wäre हे sein चे रूप."},
{q:"नम्र विनंती कोणती?",options:["Könnten Sie helfen?","Du hilfst.","Ich half."],a:0,why:"Könnten Sie ही polite request आहे."},
{q:"Ich würde reisen मध्ये reisen कुठे?",options:["शेवटी","सुरुवातीला","subject आधी"],a:0,why:"Infinitive शेवटी येतो."},
{q:"Ich hätte gern म्हणजे?",options:["मला हवे आहे","मी गेलो","मी झोपतो"],a:0,why:"विनम्र इच्छा व्यक्त होते."},
{q:"Wenn ich reich ___, würde ich reisen.",options:["wäre","bin","war"],a:0,why:"काल्पनिक परिस्थितीत wäre."},
{q:"Würde हा कोणत्या verb शी संबंधित आहे?",options:["werden","sein","haben"],a:0,why:"Würde हे werden चे Konjunktiv II रूप."}
]
},
{
id:"a2-passive",
title:"A2.13 – Passiv Voice Basics",
intro:"Passive Voice मध्ये कृती करणाऱ्यापेक्षा कृती किंवा तिचा परिणाम महत्त्वाचा असतो.",
rules:[
"Present passive ची रचना: werden + Partizip II.",
"Das Auto wird repariert = कार दुरुस्त केली जात आहे.",
"Passive मध्ये मूळ object हे subject बनते.",
"Partizip II वाक्याच्या शेवटी येतो.",
"कृती करणारा व्यक्ती von + Dativ ने सांगता येतो.",
"Die E-Mail wird vom Lehrer geschrieben.",
"werden चे रूप: werde, wirst, wird, werden, werdet, werden.",
"Passive आणि Active यातील फरक समजून घ्या."
],
examples:[
["Das Auto wird repariert.","कार दुरुस्त केली जात आहे.","दास आउटो विर्ट रेपरिएर्ट"],
["Der Brief wird geschrieben.","पत्र लिहिले जात आहे.","डेर ब्रीफ विर्ट गेश्रीबेन"],
["Das Essen wird gekocht.","जेवण बनवले जात आहे.","दास एसन विर्ट गेकोख्ट"],
["Die Tür wird geöffnet.","दरवाजा उघडला जात आहे.","डी ट्युअर विर्ट गेओफनेट"],
["Das Haus wird gebaut.","घर बांधले जात आहे.","दास हाउस विर्ट गेबाउट"],
["Die E-Mail wird vom Lehrer geschrieben.","ई-मेल शिक्षकांकडून लिहिला जात आहे.","डी ई-मेल विर्ट फोम लेअरर गेश्रीबेन"],
["Die Bücher werden verkauft.","पुस्तके विकली जात आहेत.","डी ब्युखर वेअर्डन फेरकाउफ्ट"],
["Der Computer wird repariert.","कॉम्प्युटर दुरुस्त केला जात आहे.","डेर कॉम्प्युटर विर्ट रेपरिएर्ट"]
],
quiz:[
{q:"Present passive ची रचना?",options:["werden + Partizip II","haben + infinitive","sein + adjective"],a:0,why:"werden + Partizip II."},
{q:"Das Auto ___ repariert.",options:["wird","haben","ist"],a:0,why:"Das Auto सोबत wird."},
{q:"Passive मध्ये काय महत्त्वाचे?",options:["कृती","फक्त कर्ता","फक्त वेळ"],a:0,why:"कृतीवर भर असतो."},
{q:"लिहिले जात आहे म्हणजे?",options:["wird geschrieben","hat schreiben","wird schreiben"],a:0,why:"Passive present = wird geschrieben."},
{q:"Plural subject सोबत werden चे रूप?",options:["werden","wird","werde"],a:0,why:"Plural subject सोबत werden."},
{q:"Von नंतर कोणती case?",options:["Dativ","Akkusativ","Nominativ"],a:0,why:"Von हा Dativ preposition आहे."},
{q:"Die Tür wird ___ .",options:["geöffnet","öffnen","öffnet"],a:0,why:"Partizip II = geöffnet."},
{q:"Passive मध्ये Partizip II कुठे?",options:["शेवटी","नेहमी सुरुवातीला","subject आधी"],a:0,why:"Partizip II शेवटी."},
{q:"Das Haus wird gebaut म्हणजे?",options:["घर बांधले जात आहे","घर विकत घेतले","घर पडले"],a:0,why:"Gebaut = बांधले जात आहे."},
{q:"werden चे तृतीय पुरुष एकवचन रूप?",options:["wird","werde","wirst"],a:0,why:"Er/sie/es wird."}
]
},
{
id:"a2-indirect-questions",
title:"A2.14 – Indirekte Fragen",
intro:"Indirect questions म्हणजे अप्रत्यक्ष प्रश्न. नम्रपणे माहिती विचारण्यासाठी आणि संभाषणात प्रश्न जोडण्यासाठी त्यांचा वापर होतो.",
rules:[
"Direct: Wo ist der Bahnhof?",
"Indirect: Können Sie mir sagen, wo der Bahnhof ist?",
"W-question असताना तोच प्रश्नशब्द वापरतात.",
"Yes/No question साठी ob वापरतात.",
"Indirect question मध्ये conjugated verb शेवटी जातो.",
"प्रश्न मुख्य वाक्याचा भाग असल्यास शेवटी प्रश्नचिन्ह येते.",
"Ich weiß nicht, wann er kommt = तो कधी येतो हे मला माहीत नाही.",
"कृपया, सांगू शकाल का? Können Sie mir sagen...?"
],
examples:[
["Können Sie mir sagen, wo der Bahnhof ist?","रेल्वे स्टेशन कुठे आहे हे सांगू शकाल का?","कॉनन झी मीर झागन वो डेर बानहोफ इस्त"],
["Ich weiß nicht, wann der Zug kommt.","ट्रेन कधी येते हे मला माहीत नाही.","इख वाइस निश्ट वान डेर त्सूक कॉम्ट"],
["Kannst du mir sagen, ob er heute arbeitet?","तो आज काम करतो का हे सांगशील का?","कान्स्ट डू मीर झागन ओब एअर हॉयटे आर्बायटेट"],
["Weißt du, wo Maria wohnt?","मारिया कुठे राहते हे तुला माहीत आहे का?","वाइस्ट डू वो मारिया वोन्ट"],
["Ich möchte wissen, warum du Deutsch lernst.","तू जर्मन का शिकतोस हे मला जाणून घ्यायचे आहे.","इख म्योक्टे विसन वारुम डू डॉइच लेअर्न्स्ट"],
["Können Sie mir sagen, wie spät es ist?","किती वाजले आहेत हे सांगू शकाल का?","कॉनन झी मीर झागन वी श्पेट एस इस्त"],
["Er fragt, ob wir morgen kommen.","आम्ही उद्या येणार का असे तो विचारतो.","एअर फ्राक्ट ओब वीअर मॉर्गन कोमेन"],
["Ich weiß nicht, wo mein Schlüssel liegt.","माझी चावी कुठे आहे हे मला माहीत नाही.","इख वाइस निश्ट वो माइन श्ल्यूसल लीग्ट"]
],
quiz:[
{q:"Yes/No indirect question साठी कोणता शब्द?",options:["ob","weil","denn"],a:0,why:"Ob = whether/if."},
{q:"Indirect question मध्ये verb कुठे?",options:["शेवटी","दुसऱ्या स्थानी","सुरुवातीला"],a:0,why:"Indirect clause मध्ये verb शेवटी."},
{q:"Wo ist er? याचे indirect रूप?",options:["Ich weiß, wo er ist.","Ich weiß, wo ist er.","Ich weiß er wo ist."],a:0,why:"Wo er ist – verb शेवटी."},
{q:"Wann म्हणजे?",options:["कधी","कुठे","का"],a:0,why:"Wann = when."},
{q:"Warum म्हणजे?",options:["का","कधी","कसा"],a:0,why:"Warum = why."},
{q:"Ob चा अर्थ?",options:["का/की नाही हे","कारण","जेव्हा"],a:0,why:"Ob = whether."},
{q:"Ich weiß nicht, wo er ___ .",options:["wohnt","er wohnt","wohnen"],a:0,why:"Wohnt शेवटी."},
{q:"नम्र प्रश्नाची सुरुवात?",options:["Können Sie mir sagen...","Du musst...","Geh weg..."],a:0,why:"Können Sie mir sagen ही polite phrase आहे."},
{q:"Wie spät ist es? म्हणजे?",options:["किती वाजले?","कुठे आहे?","किती पैसे?"],a:0,why:"Wie spät = किती वाजले."},
{q:"Indirect questions कशासाठी?",options:["नम्रपणे माहिती विचारण्यासाठी","आज्ञा देण्यासाठी","तुलना करण्यासाठी"],a:0,why:"Indirect questions अधिक नम्र असतात."}
]
},
{
id:"a2-comparison",
title:"A2.15 – Adjektive steigern",
intro:"Adjective comparison वापरून दोन किंवा अधिक व्यक्ती, वस्तू किंवा ठिकाणांची तुलना करता येते.",
rules:[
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
examples:[
["Mein Bruder ist älter als ich.","माझा भाऊ माझ्यापेक्षा मोठा आहे.","माइन ब्रूडर इस्त एल्टर आल्स इख"],
["Deutsch ist schwieriger als Englisch.","जर्मन इंग्रजीपेक्षा कठीण आहे.","डॉइच इस्त श्विरीगर आल्स इंग्लिश"],
["Sie ist am schnellsten.","ती सर्वात वेगवान आहे.","झी इस्त आम श्नेल्स्टन"],
["Dieses Buch ist besser.","हे पुस्तक अधिक चांगले आहे.","डीझेस बूख इस्त बेसर"],
["Er arbeitet so fleißig wie sein Bruder.","तो त्याच्या भावाइतकाच मेहनतीने काम करतो.","एअर आर्बायटेट झो फ्लायसिश वी झाइन ब्रूडर"],
["Ich trinke lieber Tee als Kaffee.","मला कॉफीपेक्षा चहा अधिक आवडतो.","इख ट्रिंके लीबर टे आल्स काफे"],
["Das ist das teuerste Auto.","ही सर्वात महाग कार आहे.","दास इस्त दास टॉयअर्स्टे आउटो"],
["Heute ist es kälter als gestern.","आज कालपेक्षा थंडी जास्त आहे.","हॉयटे इस्त एस केल्टर आल्स गेस्टर्न"]
],
quiz:[
{q:"Schnell चे comparative?",options:["schneller","schnellste","schnell"],a:0,why:"Schnell → schneller."},
{q:"Gut चे comparative?",options:["besser","guter","gutest"],a:0,why:"Gut → besser."},
{q:"Superlative मध्ये schnell?",options:["am schnellsten","schneller","schnell"],a:0,why:"Am schnellsten."},
{q:"तुलना करताना कोणता शब्द?",options:["als","weil","dass"],a:0,why:"Comparative + als."},
{q:"समानता दाखवणारी रचना?",options:["so...wie","größer als","am besten"],a:0,why:"So...wie = as...as."},
{q:"Viel चे comparative?",options:["mehr","viele","am viel"],a:0,why:"Viel → mehr."},
{q:"Gern चे comparative?",options:["lieber","gerner","am gern"],a:0,why:"Gern → lieber."},
{q:"Alt चे comparative?",options:["älter","alterer","am alt"],a:0,why:"Alt → älter."},
{q:"Heute ist es ___ als gestern.",options:["kälter","am kältesten","kalt"],a:0,why:"Als सोबत comparative."},
{q:"Am besten कोणत्या adjective चे superlative?",options:["gut","schnell","alt"],a:0,why:"Gut → besser → am besten."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("A2 lessons 11-15 added successfully.");

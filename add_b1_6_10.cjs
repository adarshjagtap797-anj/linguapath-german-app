const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b1-n-declension"')) {
  console.log("B1 lessons 6-10 already exist.");
  process.exit(0);
}

const data = [
{
id:"b1-n-declension",
title:"B1.6 – N-Deklination",
intro:"German मधील काही masculine nouns वेगळ्या पद्धतीने बदलतात. Nominativ सोडून इतर cases मध्ये त्यांच्या शेवटी -n किंवा -en येते. याला N-Deklination म्हणतात.",
rules:[
"N-Deklination प्रामुख्याने masculine nouns मध्ये आढळते.",
"Nominativ singular मध्ये noun चे मूळ रूप राहते: der Student.",
"Akkusativ, Dativ आणि Genitiv singular मध्ये -n किंवा -en येते: den Studenten, dem Studenten, des Studenten.",
"Plural मध्येही अनेकदा -en वापरतात: die Studenten.",
"सामान्य उदाहरणे: der Junge, der Kollege, der Kunde, der Mensch.",
"der Herr चे रूप: den Herrn, dem Herrn, des Herrn.",
"der Name चे Genitiv रूप: des Namens.",
"Article आणि noun ending दोन्ही एकत्र लक्षात ठेवा."
],
examples:[
["Der Student lernt Deutsch.","तो विद्यार्थी जर्मन शिकतो.","डेर श्टुडेंट लेअर्न्ट डॉइच"],
["Ich sehe den Studenten.","मी त्या विद्यार्थ्याला पाहतो.","इख झेए डेन श्टुडेंटन"],
["Ich helfe dem Studenten.","मी त्या विद्यार्थ्याला मदत करतो.","इख हेल्फे डेम श्टुडेंटन"],
["Das Buch des Studenten ist interessant.","त्या विद्यार्थ्याचे पुस्तक मनोरंजक आहे.","दास बूख डेस श्टुडेंटन इस्त इंटरेसांट"],
["Der Junge spielt Fußball.","तो मुलगा फुटबॉल खेळतो.","डेर युंगे श्पील्ट फूसबॉल"],
["Ich kenne den Jungen.","मी त्या मुलाला ओळखतो.","इख केने डेन युंगन"],
["Die Frau spricht mit dem Kollegen.","ती त्या सहकाऱ्याशी बोलते.","डी फ्राउ श्प्रिख्ट मिट डेम कोलेगन"],
["Der Name des Herrn ist Müller.","त्या गृहस्थांचे नाव म्युलर आहे.","डेर नामे डेस हेर्न इस्त म्युलर"]
],
quiz:[
{q:"N-Deklination प्रामुख्याने कोणत्या nouns मध्ये?",options:["Masculine","Feminine","Neuter"],a:0,why:"N-Deklination प्रामुख्याने masculine nouns मध्ये असते."},
{q:"Nominativ मध्ये योग्य रूप?",options:["der Student","der Studenten","dem Student"],a:0,why:"Nominativ मध्ये मूळ रूप Student."},
{q:"Akkusativ: Ich sehe ___ Studenten.",options:["den","dem","der"],a:0,why:"Akkusativ masculine article den."},
{q:"Dativ: Ich helfe ___ Studenten.",options:["dem","den","der"],a:0,why:"Helfen + Dativ: dem Studenten."},
{q:"Genitiv: das Buch ___ Studenten.",options:["des","dem","den"],a:0,why:"Genitiv masculine: des Studenten."},
{q:"N-Deklination मधील योग्य plural?",options:["die Studenten","die Student","die Studentens"],a:0,why:"Plural: die Studenten."},
{q:"der Herr चे Akkusativ रूप?",options:["den Herrn","den Herr","dem Herr"],a:0,why:"Herr चे रूप den Herrn."},
{q:"N-Deklination मधील कोणता noun?",options:["der Junge","das Auto","die Lampe"],a:0,why:"Junge हा N-Deklination noun आहे."},
{q:"der Name चे Genitiv रूप?",options:["des Namens","des Namen","dem Name"],a:0,why:"Name चे Genitiv रूप des Namens."},
{q:"Ich spreche mit ___ Kollegen.",options:["dem","den","der"],a:0,why:"Mit + Dativ: dem Kollegen."}
]
},
{
id:"b1-partizip-adjectives",
title:"B1.7 – Partizip I & II als Adjektive",
intro:"Partizip I आणि Partizip II यांचा adjective म्हणून वापर करून व्यक्ती किंवा वस्तूचे वर्णन करता येते. त्यामुळे वाक्य अधिक माहितीपूर्ण बनते.",
rules:[
"Partizip I ची रचना: Infinitiv + d. उदाहरण: lachen → lachend.",
"Partizip I चालू असलेली कृती किंवा active meaning दाखवते.",
"Der lachende Mann = हसणारा माणूस.",
"Partizip II पूर्ण झालेली कृती किंवा passive meaning दाखवू शकते.",
"Das geschriebene Wort = लिहिलेला शब्द.",
"Adjective म्हणून वापरल्यास Partizip ला adjective endings लागतात.",
"Definite article नंतर: der lesende Student, die geschriebene Nachricht.",
"Partizip I आणि II चा अर्थ संदर्भानुसार समजून घ्यावा."
],
examples:[
["Der lachende Mann ist mein Vater.","हसणारा माणूस माझे वडील आहेत.","डेर लाखेंडे मान इस्त माइन फाटर"],
["Das spielende Kind ist glücklich.","खेळणारे मूल आनंदी आहे.","दास श्पीलेंडे किंट इस्त ग्ल्यूक्लिश"],
["Die wartenden Menschen sind müde.","वाट पाहणारे लोक थकले आहेत.","डी वार्टेंडन मेंशन झिंट म्यूडे"],
["Der lesende Student sitzt hier.","वाचणारा विद्यार्थी इथे बसला आहे.","डेर लेझेंडे श्टुडेंट झित्स्ट हीअर"],
["Das geschriebene Wort ist richtig.","लिहिलेला शब्द बरोबर आहे.","दास गेश्रीबेने वॉर्ट इस्त रिख्टिश"],
["Die geöffnete Tür ist alt.","उघडलेला दरवाजा जुना आहे.","डी गेओफनेटे ट्युअर इस्त आल्ट"],
["Der gekaufte Computer ist teuer.","खरेदी केलेला कॉम्प्युटर महाग आहे.","डेर गेकाउफ्टे कॉम्प्युटर इस्त टॉयअर"],
["Die singenden Kinder sind laut.","गाणारी मुले मोठ्याने आवाज करतात.","डी झिंगेंडन किंडर झिंट लाउट"]
],
quiz:[
{q:"Partizip I ची रचना?",options:["Infinitiv + d","ge + t नेहमी","haben + infinitive"],a:0,why:"Lachen → lachend."},
{q:"Partizip I सामान्यतः काय दाखवते?",options:["चालू कृती","पूर्ण झालेली कृतीच","भविष्यकाळ"],a:0,why:"Partizip I active किंवा चालू कृती दाखवते."},
{q:"Lachen चे Partizip I?",options:["lachend","gelacht","lacht"],a:0,why:"Lachen + d = lachend."},
{q:"Partizip II कशासाठी वापरतात?",options:["पूर्ण झालेली कृती किंवा passive अर्थ","फक्त प्रश्न","फक्त भविष्य"],a:0,why:"Partizip II पूर्ण कृती किंवा passive meaning दाखवू शकते."},
{q:"Geschrieben कोणत्या verb चे Partizip II?",options:["schreiben","schwimmen","schlafen"],a:0,why:"Schreiben → geschrieben."},
{q:"Der ___ Mann. (lachen)",options:["lachende","lachender","gelacht"],a:0,why:"Definite article नंतर lachende."},
{q:"Die ___ Tür. (öffnen)",options:["geöffnete","öffnende","geöffnet"],a:0,why:"Partizip II adjective: die geöffnete Tür."},
{q:"Spielend कोणत्या प्रकारचे Partizip?",options:["Partizip I","Partizip II","Perfekt"],a:0,why:"Spielen → spielend."},
{q:"Gekauft कोणत्या प्रकारचे Partizip?",options:["Partizip II","Partizip I","Infinitiv"],a:0,why:"Kaufen → gekauft."},
{q:"Adjective म्हणून वापरल्यास Partizip ला काय लागू होते?",options:["Adjective endings","फक्त plural","काहीच नाही"],a:0,why:"Article, gender आणि case नुसार ending बदलते."}
]
},
{
id:"b1-futur-tenses",
title:"B1.8 – Futur I & Futur II",
intro:"Futur I भविष्यातील कृती, अंदाज किंवा हेतू दाखवते. Futur II भविष्यातील एखाद्या वेळेपर्यंत कृती पूर्ण झालेली असेल हे सांगते.",
rules:[
"Futur I ची रचना: werden + Infinitiv.",
"Ich werde lernen = मी शिकेन.",
"Futur I अंदाजासाठीही वापरतात: Er wird zu Hause sein.",
"Futur II ची रचना: werden + Partizip II + haben/sein.",
"Bis morgen werde ich die Arbeit beendet haben = उद्यापर्यंत मी काम पूर्ण केलेले असेल.",
"Perfekt प्रमाणे haben किंवा sein योग्य निवडावे.",
"Futur II भविष्यातील पूर्ण झालेली कृती किंवा भूतकाळाबद्दल अंदाज व्यक्त करू शकते.",
"werden चे रूप subject नुसार बदलते."
],
examples:[
["Ich werde morgen lernen.","मी उद्या अभ्यास करेन.","इख वेअर्डे मॉर्गन लेअर्नेन"],
["Sie wird bald kommen.","ती लवकरच येईल.","झी विर्ट बाल्ट कोमेन"],
["Wir werden in Deutschland studieren.","आम्ही जर्मनीमध्ये शिकू.","वीअर वेअर्डेन इन डॉइचलांट श्टुडिरेन"],
["Er wird jetzt zu Hause sein.","तो आता घरी असावा.","एअर विर्ट येट्स्ट त्सू हाउझे झाइन"],
["Bis Freitag werde ich das Buch gelesen haben.","शुक्रवारपर्यंत मी पुस्तक वाचून पूर्ण केलेले असेल.","बिस फ्रायटाक वेअर्डे इख दास बूख गेलेझन हाबेन"],
["Sie wird die Prüfung bestanden haben.","तिने परीक्षा पास केलेली असेल.","झी विर्ट डी प्र्यूफुंग बेश्टांडन हाबेन"],
["Wir werden angekommen sein.","आम्ही पोहोचलेलो असू.","वीअर वेअर्डेन आन्गेकोमेन झाइन"],
["Bis morgen wirst du die Aufgabe erledigt haben.","उद्यापर्यंत तू काम पूर्ण केलेले असेल.","बिस मॉर्गन विर्स्ट डू डी आउफगाबे एरलेडिग्ट हाबेन"]
],
quiz:[
{q:"Futur I ची रचना?",options:["werden + Infinitiv","haben + Partizip II","sein + adjective"],a:0,why:"Futur I = werden + Infinitiv."},
{q:"Futur II ची रचना?",options:["werden + Partizip II + haben/sein","werden + noun","hatte + infinitive"],a:0,why:"Futur II मध्ये Partizip II आणि haben/sein येते."},
{q:"Ich ___ morgen lernen.",options:["werde","wird","werden"],a:0,why:"Ich सोबत werde."},
{q:"Er ___ bald kommen.",options:["wird","werde","werden"],a:0,why:"Er सोबत wird."},
{q:"Futur I कशासाठी वापरतात?",options:["भविष्य आणि अंदाज","फक्त भूतकाळ","फक्त आज्ञा"],a:0,why:"भविष्यातील कृती किंवा अंदाज."},
{q:"Futur II मध्ये Partizip II कुठे?",options:["haben/sein च्या आधी","सुरुवातीला","subject आधी"],a:0,why:"Partizip II नंतर haben/sein येते."},
{q:"Ich werde das Buch gelesen ___.",options:["haben","werden","bin"],a:0,why:"Lesen सोबत Futur II मध्ये haben."},
{q:"Wir werden angekommen ___.",options:["sein","haben","werden"],a:0,why:"Ankommen सोबत sein."},
{q:"Bis morgen म्हणजे?",options:["उद्यापर्यंत","कालपर्यंत","आत्ताच"],a:0,why:"Bis morgen = by tomorrow."},
{q:"Futur II कोणती कल्पना दाखवते?",options:["भविष्यात पूर्ण झालेली कृती","सध्या सुरू कृती","आज्ञा"],a:0,why:"Future deadline पर्यंत पूर्ण झालेली कृती."}
]
},
{
id:"b1-obwohl-trotzdem-waehrend",
title:"B1.9 – Obwohl, Trotzdem & Während",
intro:"हे शब्द दोन कल्पनांमधील विरोध किंवा एकाच वेळी घडणाऱ्या घटना दाखवतात. योग्य शब्द आणि word order समजणे महत्त्वाचे आहे.",
rules:[
"obwohl म्हणजे जरी/असे असूनही. हे subordinate clause तयार करते.",
"obwohl clause मध्ये conjugated verb शेवटी येतो.",
"trotzdem म्हणजे तरीसुद्धा. हे adverb आहे; यानंतर verb लगेच येतो.",
"Obwohl es regnet, gehe ich spazieren.",
"Es regnet. Trotzdem gehe ich spazieren.",
"während म्हणजे दरम्यान किंवा जेव्हा; temporal subordinate clause मध्ये verb शेवटी येतो.",
"Während ich lerne, hört mein Bruder Musik.",
"obwohl आणि trotzdem यांचा अर्थ जवळचा असला तरी sentence structure वेगळा आहे."
],
examples:[
["Obwohl ich müde bin, lerne ich Deutsch.","मी थकलो असलो तरी जर्मन शिकतो.","ओबवोल इख म्यूडे बिन लेअर्ने इख डॉइच"],
["Es regnet. Trotzdem gehen wir spazieren.","पाऊस पडतोय. तरीही आम्ही फिरायला जातो.","एस रेग्नेट ट्रोट्सडेम गेहेन वीअर श्पात्सीरेन"],
["Obwohl er krank ist, arbeitet er.","तो आजारी असूनही काम करतो.","ओबवोल एअर क्रांक इस्त आर्बायटेट एअर"],
["Sie hat wenig Zeit. Trotzdem hilft sie mir.","तिच्याकडे कमी वेळ आहे. तरीही ती मला मदत करते.","झी हाट वेनिश त्साइट ट्रोट्सडेम हिल्फ्ट झी मीर"],
["Während ich koche, hört er Musik.","मी स्वयंपाक करत असताना तो संगीत ऐकतो.","वेअरेंड इख कोखे ह्योअर्ट एअर मुझीक"],
["Während die Kinder spielen, liest die Mutter.","मुले खेळत असताना आई वाचते.","वेअरेंड डी किंडर श्पीलेन लीस्ट डी मुटर"],
["Obwohl das Auto alt ist, funktioniert es gut.","कार जुनी असूनही ती चांगली चालते.","ओबवोल दास आउटो आल्ट इस्त फुंकत्सियोनिएर्ट एस गूट"],
["Ich bin müde. Trotzdem mache ich meine Hausaufgaben.","मी थकलो आहे. तरीही गृहपाठ करतो.","इख बिन म्यूडे ट्रोट्सडेम माखे इख माइने हाउसआउफगाबेन"]
],
quiz:[
{q:"Obwohl चा अर्थ?",options:["जरी","म्हणून","आधी"],a:0,why:"Obwohl = although."},
{q:"Obwohl clause मध्ये verb कुठे?",options:["शेवटी","दुसऱ्या स्थानी","सुरुवातीला"],a:0,why:"Obwohl subordinate clause मध्ये verb शेवटी."},
{q:"Trotzdem चा अर्थ?",options:["तरीसुद्धा","कारण","जेव्हा"],a:0,why:"Trotzdem = nevertheless."},
{q:"Trotzdem नंतर सामान्यतः काय येते?",options:["Verb","Article","Partizip II नेहमी"],a:0,why:"Trotzdem नंतर verb second position मध्ये येतो."},
{q:"Während चा अर्थ?",options:["दरम्यान/जेव्हा","मुळे","पण"],a:0,why:"Während = while/during."},
{q:"योग्य वाक्य कोणते?",options:["Obwohl ich müde bin, lerne ich.","Obwohl ich bin müde, lerne ich.","Obwohl müde ich bin, lerne ich."],a:0,why:"Obwohl clause मध्ये bin शेवटी."},
{q:"Es regnet. ___ gehe ich raus.",options:["Trotzdem","Obwohl","Weil"],a:0,why:"Trotzdem स्वतंत्र main clause मध्ये वापरतात."},
{q:"Während ich lerne, ___ mein Bruder Musik.",options:["hört","hören","hörst"],a:0,why:"Main clause मध्ये hört दुसऱ्या स्थानी."},
{q:"Obwohl आणि trotzdem यांच्यात फरक?",options:["Sentence structure वेगळी","दोन्ही नेहमी verb शेवटी ठेवतात","दोन्ही फक्त प्रश्न आहेत"],a:0,why:"Obwohl subordinate clause, trotzdem main clause."},
{q:"Although साठी German शब्द?",options:["obwohl","trotzdem","während"],a:0,why:"Although = obwohl."}
]
},
{
id:"b1-damit-um-zu",
title:"B1.10 – Damit & Um...zu",
intro:"एखादी कृती कोणत्या उद्देशाने केली जाते हे सांगण्यासाठी damit आणि um...zu वापरतात. दोन्हीचा अर्थ 'करण्यासाठी' असा होऊ शकतो.",
rules:[
"um...zu चा वापर सामान्यतः दोन्ही clauses मध्ये subject समान असताना करतात.",
"Ich lerne Deutsch, um in Deutschland zu studieren.",
"dass/um...zu मध्ये infinitive clause च्या शेवटी zu + infinitive येते.",
"damit वापरून वेगळा subject असला तरी उद्देश सांगता येतो.",
"Ich helfe dir, damit du die Aufgabe verstehst.",
"damit clause मध्ये conjugated verb शेवटी येतो.",
"Separable verbs मध्ये zu मधे येते: aufzuräumen, einzukaufen.",
"damit आणि um...zu वापरताना कोण कृती करतो हे तपासा."
],
examples:[
["Ich lerne Deutsch, um in Deutschland zu studieren.","जर्मनीमध्ये शिकण्यासाठी मी जर्मन शिकतो.","इख लेअर्ने डॉइच उम इन डॉइचलांट त्सू श्टुडिरेन"],
["Sie spart Geld, um ein Auto zu kaufen.","कार खरेदी करण्यासाठी ती पैसे वाचवते.","झी श्पार्ट गेल्ट उम आइन आउटो त्सू काउफेन"],
["Ich gehe früh schlafen, um morgen fit zu sein.","उद्या ताजेतवाने राहण्यासाठी मी लवकर झोपतो.","इख गेहे फ्र्यू श्लाफेन उम मॉर्गन फिट त्सू झाइन"],
["Ich helfe dir, damit du die Aufgabe verstehst.","तुला काम समजावे म्हणून मी मदत करतो.","इख हेल्फे दीअर दामिट डू डी आउफगाबे फेरश्टेस्ट"],
["Die Mutter spricht langsam, damit das Kind sie versteht.","मुलाला समजावे म्हणून आई हळू बोलते.","डी मुटर श्प्रिख्ट लांगझाम दामिट दास किंट झी फेरश्टेट"],
["Er arbeitet viel, um Geld zu verdienen.","पैसे कमावण्यासाठी तो खूप काम करतो.","एअर आर्बायटेट फील उम गेल्ट त्सू फेरडीनन"],
["Ich schreibe es auf, damit ich es nicht vergesse.","मी ते लिहून ठेवतो, जेणेकरून विसरणार नाही.","इख श्रायबे एस आउफ दामिट इख एस निश्ट फेरगेसे"],
["Wir fahren früh los, damit wir pünktlich ankommen.","वेळेवर पोहोचण्यासाठी आम्ही लवकर निघतो.","वीअर फारन फ्र्यू लोस दामिट वीअर प्यून्टलिश आन्कोमेन"]
],
quiz:[
{q:"um...zu चा उपयोग कशासाठी?",options:["उद्देश सांगण्यासाठी","भूतकाळ सांगण्यासाठी","तुलना करण्यासाठी"],a:0,why:"um...zu purpose दाखवते."},
{q:"um...zu सामान्यतः कधी वापरतात?",options:["दोन्ही clauses चा subject समान असताना","दोन्ही subject वेगळे असताना नेहमी","फक्त प्रश्नात"],a:0,why:"Same subject असल्यास um...zu योग्य."},
{q:"damit कधी वापरू शकतो?",options:["Subject वेगळे असतानाही","फक्त subject समान असेल तेव्हा","फक्त भूतकाळात"],a:0,why:"damit वेगळ्या subject सोबत वापरता येते."},
{q:"damit clause मध्ये verb कुठे?",options:["शेवटी","दुसऱ्या स्थानी","सुरुवातीला"],a:0,why:"damit subordinate clause तयार करते."},
{q:"Ich lerne, um Deutsch ___ sprechen.",options:["zu","bin","habe"],a:0,why:"um + zu + infinitive."},
{q:"'जेणेकरून' यासाठी कोणता शब्द?",options:["damit","aber","denn"],a:0,why:"damit = so that."},
{q:"Ich helfe dir, damit du ___ .",options:["lernst","du lernst","lernen"],a:0,why:"damit clause मध्ये lernst शेवटी."},
{q:"Einkaufen मध्ये zu कुठे येते?",options:["einzukaufen","zu einkaufen","einkaufen zu"],a:0,why:"Separable verb मध्ये zu prefix आणि verb मध्ये."},
{q:"उद्देश दाखवणारे वाक्य कोणते?",options:["Ich spare, um ein Auto zu kaufen.","Ich bin gestern müde.","Das Auto ist rot."],a:0,why:"um ein Auto zu kaufen उद्देश दाखवते."},
{q:"damit आणि um...zu दोन्ही काय दाखवतात?",options:["उद्देश","फक्त वेळ","फक्त कारण"],a:0,why:"दोन्ही purpose व्यक्त करतात."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B1 lessons 6-10 added successfully.");

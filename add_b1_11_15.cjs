const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b1-genitiv-prepositions"')) {
  console.log("B1 lessons 11-15 already exist.");
  process.exit(0);
}

const data = [
{
id:"b1-genitiv-prepositions",
title:"B1.11 – Genitiv Präpositionen",
intro:"काही German prepositions नंतर Genitiv case वापरतात. या lesson मध्ये कारण, विरोध, वेळ आणि मालकी दाखवणाऱ्या prepositions शिकू.",
rules:[
"wegen = मुळे. Formal German मध्ये wegen + Genitiv वापरतात.",
"trotz = असूनही. उदाहरण: trotz des Regens.",
"während = दरम्यान. उदाहरण: während des Unterrichts.",
"innerhalb = आतल्या कालावधीत किंवा मर्यादेत.",
"außerhalb = बाहेर किंवा मर्यादेबाहेर.",
"Masculine आणि neuter Genitiv मध्ये des + noun ending -s/-es येते.",
"Feminine आणि plural Genitiv मध्ये der वापरतात.",
"रोजच्या बोलण्यात काही ठिकाणी Dativ ऐकायला मिळतो; परीक्षेसाठी standard Genitiv लक्षात ठेवा."
],
examples:[
["Wegen des Regens bleiben wir zu Hause.","पावसामुळे आम्ही घरी राहतो.","वेगन डेस रेगन्स ब्लाइबेन वीअर त्सू हाउझे"],
["Trotz des schlechten Wetters gehen wir spazieren.","खराब हवामान असूनही आम्ही फिरायला जातो.","ट्रोट्स डेस श्लेख्टन वेटर्स गेहेन वीअर श्पात्सीरेन"],
["Während des Unterrichts ist das Handy aus.","वर्गादरम्यान मोबाईल बंद असतो.","वेअरेंड डेस उन्टररिख्ट्स इस्त दास हेंडी आउस"],
["Innerhalb eines Monats muss ich die Arbeit beenden.","एका महिन्याच्या आत मला काम पूर्ण करावे लागेल.","इनरहाल्ब आयनेस मोनाट्स मुस इख डी आर्बाइट बेएंडन"],
["Außerhalb der Stadt ist es ruhig.","शहराबाहेर शांतता आहे.","आउस्सरहाल्ब देर श्टाट इस्त एस रूइश"],
["Wegen meiner Prüfung kann ich nicht kommen.","माझ्या परीक्षेमुळे मी येऊ शकत नाही.","वेगन माइनर प्र्यूफुंग कान इख निश्ट कोमेन"],
["Trotz seiner Krankheit arbeitet er.","त्याच्या आजारपणानंतरही तो काम करतो.","ट्रोट्स झाइनर क्रांकहाइट आर्बायटेट एअर"],
["Während der Ferien besuchen wir unsere Familie.","सुट्ट्यांदरम्यान आम्ही आमच्या कुटुंबाला भेटतो.","वेअरेंड देर फेरीन बेझूखन वीअर उनझरे फामिलिए"]
],
quiz:[
{q:"wegen चा अर्थ?",options:["मुळे","दरम्यान","बाहेर"],a:0,why:"wegen = because of."},
{q:"trotz चा अर्थ?",options:["असूनही","आधी","साठी"],a:0,why:"trotz = despite."},
{q:"während चा अर्थ?",options:["दरम्यान","मुळे","नंतर"],a:0,why:"während = during."},
{q:"wegen ___ Regens.",options:["des","dem","den"],a:0,why:"Regen masculine Genitiv: des Regens."},
{q:"während ___ Ferien.",options:["der","des","dem"],a:0,why:"Ferien plural Genitiv: der Ferien."},
{q:"innerhalb म्हणजे?",options:["आतल्या मर्यादेत","बाहेर","असूनही"],a:0,why:"innerhalb = within."},
{q:"außerhalb म्हणजे?",options:["बाहेर","दरम्यान","मुळे"],a:0,why:"außerhalb = outside."},
{q:"trotz ___ Krankheit.",options:["der","des","dem"],a:0,why:"Krankheit feminine Genitiv: der Krankheit."},
{q:"Genitiv masculine/neuter मध्ये कोणता article?",options:["des","der","dem"],a:0,why:"Masculine आणि neuter Genitiv: des."},
{q:"योग्य वाक्य कोणते?",options:["Wegen des Wetters bleibe ich hier.","Wegen dem Wetter bleibe ich hier.","Wegen den Wetter bleibe ich hier."],a:0,why:"Standard written German मध्ये wegen + Genitiv."}
]
},
{
id:"b1-prepositional-adverbs",
title:"B1.12 – Präpositionaladverbien",
intro:"darauf, damit, daran, worauf आणि womit हे शब्द preposition आणि da/wo यांच्या मदतीने तयार होतात. वस्तू किंवा कल्पनांबद्दल बोलताना ते खूप उपयोगी आहेत.",
rules:[
"da + preposition वापरून आधी उल्लेख केलेल्या वस्तू किंवा गोष्टीचा संदर्भ देतात.",
"darauf = त्यावर किंवा त्याची वाट पाहणे; daran = त्याबद्दल/त्याची आठवण.",
"वस्तूंसाठी preposition आधी da- वापरतात; व्यक्तींसाठी सामान्यतः preposition + pronoun वापरतात.",
"दोन स्वर एकत्र आल्यास मध्ये r येतो: darauf, daran, darüber.",
"प्रश्न विचारताना wo + preposition वापरतात: worauf, woran, womit.",
"व्यक्तीबद्दल विचारताना: Auf wen? Mit wem? An wen?",
"Ich freue mich darauf = मी त्यासाठी उत्सुक आहे.",
"प्रत्येक verb सोबत कोणती preposition येते हे शिकणे आवश्यक आहे."
],
examples:[
["Ich freue mich darauf.","मी त्यासाठी उत्सुक आहे.","इख फ्रॉए मिख दाराउफ"],
["Worauf wartest du?","तू कशाची वाट पाहतोस?","वोराउफ वार्टेस्ट डू"],
["Ich denke daran.","मी त्याबद्दल विचार करतो.","इख डेंके दारान"],
["Woran denkst du?","तू कशाबद्दल विचार करतोस?","वोरान डेंक्स्ट डू"],
["Er interessiert sich dafür.","त्याला त्यात रस आहे.","एअर इंटरेसिएर्ट झिश दाफ्युअर"],
["Wofür interessierst du dich?","तुला कशात रस आहे?","वोफ्युअर इंटरेसिएर्स्ट डू डिश"],
["Ich spreche darüber.","मी त्याबद्दल बोलतो.","इख श्प्रेखे डार्यूबर"],
["Womit schreibst du?","तू कशाने लिहितोस?","वोमिट श्रायब्स्ट डू"]
],
quiz:[
{q:"Worauf हा कोणत्या प्रकारचा शब्द?",options:["प्रश्नार्थक Präpositionaladverb","Article","Verb"],a:0,why:"Wo + auf = worauf."},
{q:"darauf म्हणजे?",options:["त्यावर/त्यासाठी","त्याच्यासोबत","काल"],a:0,why:"darauf = on it / about it, संदर्भानुसार."},
{q:"Woran denkst du? म्हणजे?",options:["तू कशाबद्दल विचार करतोस?","तू कुठे जातोस?","तू कोणाला पाहतोस?"],a:0,why:"woran = about what."},
{q:"da + auf याचे रूप?",options:["darauf","daauf","dauf"],a:0,why:"स्वरांमध्ये r येतो."},
{q:"व्यक्तीबद्दल 'कोणाची वाट पाहतोस?' कसे विचाराल?",options:["Auf wen wartest du?","Worauf wartest du?","Damit wartest du?"],a:0,why:"व्यक्तीसाठी auf wen."},
{q:"Womit म्हणजे?",options:["कशाने/कशासोबत","कुठे","कधी"],a:0,why:"womit = with what."},
{q:"Ich denke ___ . (an die Prüfung)",options:["daran","darauf","damit"],a:0,why:"denken an → daran."},
{q:"Wofür चा अर्थ?",options:["कशासाठी","कुठे","कशामुळे"],a:0,why:"wofür = for what."},
{q:"Mit wem spricht er? हा प्रश्न कोणाबद्दल आहे?",options:["व्यक्ती","वस्तू","वेळ"],a:0,why:"Mit wem व्यक्तीसाठी वापरतात."},
{q:"Ich freue mich ___ .",options:["darauf","worauf","woran"],a:0,why:"sich freuen auf → darauf."}
]
},
{
id:"b1-nomen-verb",
title:"B1.13 – Nomen-Verb-Verbindungen",
intro:"German मध्ये काही nouns आणि verbs एकत्र ठरावीक अर्थ देतात. अशा जोड्यांना Nomen-Verb-Verbindungen म्हणतात. Formal writing आणि परीक्षांमध्ये त्यांचा उपयोग होतो.",
rules:[
"eine Entscheidung treffen = निर्णय घेणे.",
"einen Antrag stellen = अर्ज सादर करणे.",
"Angst haben vor + Dativ = कशाची भीती वाटणे.",
"Interesse haben an + Dativ = कशात रस असणे.",
"eine Frage stellen = प्रश्न विचारणे.",
"Rücksicht nehmen auf + Akkusativ = विचार/काळजी घेणे.",
"zur Verfügung stehen = उपलब्ध असणे.",
"शब्दशः भाषांतर करण्याऐवजी पूर्ण phrase एकत्र लक्षात ठेवा."
],
examples:[
["Ich muss eine Entscheidung treffen.","मला एक निर्णय घ्यावा लागेल.","इख मुस आयने एंटशायडुंग ट्रेफेन"],
["Sie stellt einen Antrag.","ती अर्ज सादर करते.","झी श्टेल्ट आयनन आन्ट्राक"],
["Ich habe Angst vor Hunden.","मला कुत्र्यांची भीती वाटते.","इख हाबे आंग्स्ट फोर हुंडन"],
["Er hat Interesse an Musik.","त्याला संगीतामध्ये रस आहे.","एअर हाट इंटरेसे आन मुझीक"],
["Der Student stellt eine Frage.","विद्यार्थी एक प्रश्न विचारतो.","डेर श्टुडेंट श्टेल्ट आयने फ्रागे"],
["Bitte nehmen Sie Rücksicht auf andere.","कृपया इतरांचा विचार करा.","बिटे नेमेन झी र्यूकझिख्ट आउफ आंडरे"],
["Der Raum steht uns zur Verfügung.","ती खोली आमच्यासाठी उपलब्ध आहे.","डेर राउम श्टेट उन्स त्सुर फेरफ्यूगुंग"],
["Wir nehmen an einem Kurs teil.","आम्ही एका कोर्समध्ये भाग घेतो.","वीअर नेमेन आन आयनेम कुर्स टाइल"]
],
quiz:[
{q:"eine Entscheidung ___ म्हणजे निर्णय घेणे.",options:["treffen","machen","geben"],a:0,why:"योग्य phrase: eine Entscheidung treffen."},
{q:"अर्ज सादर करणे?",options:["einen Antrag stellen","Angst haben","Frage nehmen"],a:0,why:"einen Antrag stellen."},
{q:"Angst haben vor नंतर कोणती case?",options:["Dativ","Akkusativ","Genitiv"],a:0,why:"vor + Dativ येथे वापरले आहे."},
{q:"Interesse haben ___ Musik.",options:["an","auf","für"],a:0,why:"Interesse haben an."},
{q:"प्रश्न विचारणे म्हणजे?",options:["eine Frage stellen","eine Frage treffen","eine Frage nehmen"],a:0,why:"eine Frage stellen."},
{q:"Rücksicht nehmen ___ andere.",options:["auf","mit","von"],a:0,why:"Rücksicht nehmen auf + Akkusativ."},
{q:"zur Verfügung stehen म्हणजे?",options:["उपलब्ध असणे","निर्णय घेणे","भीती वाटणे"],a:0,why:"zur Verfügung stehen = be available."},
{q:"योग्य phrase कोणती?",options:["Interesse an Musik haben","Interesse auf Musik haben","Interesse mit Musik haben"],a:0,why:"Interesse an ही योग्य जोड आहे."},
{q:"eine Entscheidung treffen चा अर्थ?",options:["निर्णय घेणे","प्रश्न विचारणे","अर्ज भरणे"],a:0,why:"Entscheidung treffen = make a decision."},
{q:"Nomen-Verb-Verbindungen कशा शिकाव्यात?",options:["पूर्ण phrase म्हणून","फक्त noun म्हणून","फक्त article म्हणून"],a:0,why:"Verb आणि noun एकत्र लक्षात ठेवणे उपयोगी."}
]
},
{
id:"b1-two-part-conjunctions",
title:"B1.14 – Zweiteilige Konnektoren",
intro:"दोन भाग असलेले conjunctions दोन कल्पना किंवा पर्याय जोडतात. ते वाक्य अधिक स्पष्ट आणि प्रभावी बनवतात.",
rules:[
"sowohl ... als auch = दोन्ही ... आणि.",
"entweder ... oder = एकतर ... किंवा.",
"weder ... noch = ना ... ना.",
"nicht nur ... sondern auch = केवळ ... नाही तर ... सुद्धा.",
"zwar ... aber = जरी ... पण.",
"je ... desto/umso = जितके ... तितके.",
"या जोड्यांमधील दोन्ही भाग योग्य ठिकाणी वापरणे महत्त्वाचे आहे.",
"je ... desto मध्ये तुलनेचा अर्थ व्यक्त होतो."
],
examples:[
["Ich spreche sowohl Deutsch als auch Englisch.","मी जर्मन आणि इंग्रजी दोन्ही बोलतो.","इख श्प्रेखे झोवोल डॉइच आल्स आउख इंग्लिश"],
["Entweder fahren wir mit dem Bus oder mit dem Zug.","आम्ही एकतर बसने किंवा ट्रेनने जाऊ.","एंटवेडर फारन वीअर मिट डेम बुस ओडर मिट डेम त्सूक"],
["Er trinkt weder Kaffee noch Tee.","तो ना कॉफी पितो ना चहा.","एअर ट्रिंक्ट वेडर काफे नोख टे"],
["Sie ist nicht nur klug, sondern auch freundlich.","ती केवळ हुशार नाही तर मैत्रीपूर्णही आहे.","झी इस्त निश्ट नूर क्लूक झोनडर्न आउख फ्रॉइंटलिश"],
["Das Hotel ist zwar teuer, aber sehr schön.","हॉटेल महाग आहे, पण खूप सुंदर आहे.","दास होटेल इस्त त्वार टॉयअर आबेर झेअर श्योन"],
["Je mehr du übst, desto besser wirst du.","तू जितका जास्त सराव करशील तितका चांगला होशील.","ये मेअर डू यूब्स्ट डेस्टो बेसर विर्स्ट डू"],
["Sowohl meine Mutter als auch mein Vater arbeiten.","माझी आई आणि वडील दोघेही काम करतात.","झोवोल माइने मुटर आल्स आउख माइन फाटर आर्बायटन"],
["Ich möchte entweder Wasser oder Saft trinken.","मला एकतर पाणी किंवा ज्यूस प्यायचा आहे.","इख म्योक्टे एंटवेडर वासर ओडर झाफ्ट ट्रिंकेन"]
],
quiz:[
{q:"sowohl ... als auch चा अर्थ?",options:["दोन्ही ... आणि","ना ... ना","एकतर ... किंवा"],a:0,why:"दोन्ही गोष्टी सांगण्यासाठी."},
{q:"entweder ... oder म्हणजे?",options:["एकतर ... किंवा","जरी ... पण","दोन्ही ... आणि"],a:0,why:"दोन पर्यायांपैकी एक."},
{q:"weder ... noch म्हणजे?",options:["ना ... ना","दोन्ही ... आणि","म्हणून"],a:0,why:"दोन्ही गोष्टी नाकारणे."},
{q:"nicht nur ... sondern auch म्हणजे?",options:["केवळ नाही तर ... सुद्धा","एकतर किंवा","कारण"],a:0,why:"दुसरी गोष्टही जोडते."},
{q:"zwar ... aber चा अर्थ?",options:["जरी ... पण","ना ... ना","जितके ... तितके"],a:0,why:"विरोध दाखवते."},
{q:"je ... desto म्हणजे?",options:["जितके ... तितके","कारण","आधी ... नंतर"],a:0,why:"प्रमाणानुसार तुलना."},
{q:"योग्य जोड कोणती?",options:["weder Kaffee noch Tee","weder Kaffee aber Tee","sowohl Kaffee noch Tee"],a:0,why:"weder ... noch ही योग्य जोडी."},
{q:"Sowohl Deutsch ___ Englisch.",options:["als auch","oder","noch"],a:0,why:"sowohl ... als auch."},
{q:"Entweder Bus ___ Zug.",options:["oder","als auch","noch"],a:0,why:"entweder ... oder."},
{q:"Je mehr du lernst, ___ besser wirst du.",options:["desto","aber","weder"],a:0,why:"je ... desto ही योग्य जोडी."}
]
},
{
id:"b1-sentence-connectors",
title:"B1.15 – Satzverbindungen: Deshalb, Deswegen, Daher & Sonst",
intro:"हे शब्द कारण, परिणाम किंवा पर्याय जोडण्यासाठी वापरतात. बोलताना आणि लिहिताना वाक्यांचा flow चांगला होतो.",
rules:[
"deshalb = त्यामुळे. परिणाम दाखवतो.",
"deswegen = त्या कारणामुळे. Deshalb प्रमाणेच वापर.",
"daher = म्हणून/त्यामुळे; थोडे formal.",
"sonst = नाहीतर; एखाद्या परिणामाची सूचना देतो.",
"या adverbs नंतर main clause मध्ये verb लगेच येतो.",
"Es regnet. Deshalb bleibe ich zu Hause.",
"Ich bin krank. Daher kann ich nicht kommen.",
"Beeil dich, sonst verpasst du den Bus."
],
examples:[
["Ich bin krank. Deshalb bleibe ich zu Hause.","मी आजारी आहे. त्यामुळे घरी राहतो.","इख बिन क्रांक डेशहाल्ब ब्लाइबे इख त्सू हाउझे"],
["Es regnet. Deswegen nehmen wir ein Taxi.","पाऊस पडतोय. त्यामुळे आम्ही टॅक्सी घेतो.","एस रेग्नेट डेसवेगन नेमेन वीअर आइन टॅक्सी"],
["Der Zug hat Verspätung. Daher warten wir.","ट्रेन उशिरा आहे. म्हणून आम्ही वाट पाहतो.","डेर त्सूक हाट फेरश्पेटुंग दाहेर वार्टेन वीअर"],
["Lerne regelmäßig, sonst vergisst du alles.","नियमित अभ्यास कर, नाहीतर तू सर्व विसरशील.","लेअर्ने रेगेलमेसिश झोन्स्ट फेरगिस्ट डू आलेस"],
["Ich habe morgen eine Prüfung. Deshalb lerne ich heute.","उद्या माझी परीक्षा आहे. त्यामुळे आज अभ्यास करतो.","इख हाबे मॉर्गन आयने प्र्यूफुंग डेशहाल्ब लेअर्ने इख हॉयटे"],
["Sie hatte keine Zeit. Deswegen kam sie nicht.","तिच्याकडे वेळ नव्हता. त्यामुळे ती आली नाही.","झी हाटे काइने त्साइट डेसवेगन काम झी निश्ट"],
["Es ist schon spät. Daher gehen wir jetzt.","आता खूप उशीर झाला आहे. म्हणून आपण आता जातो.","एस इस्त शोन श्पेट दाहेर गेहेन वीअर येट्स्ट"],
["Beeil dich, sonst wird der Bus wegfahren.","घाई कर, नाहीतर बस निघून जाईल.","बायआइल डिश झोन्स्ट विर्ट डेर बुस वेगफारेन"]
],
quiz:[
{q:"deshalb चा अर्थ?",options:["त्यामुळे","तरीसुद्धा","दरम्यान"],a:0,why:"deshalb = therefore."},
{q:"deswegen चा अर्थ?",options:["त्या कारणामुळे","जरी","आधी"],a:0,why:"deswegen = for that reason."},
{q:"daher चा अर्थ?",options:["म्हणून/त्यामुळे","पण","कधी"],a:0,why:"daher = therefore."},
{q:"sonst चा अर्थ?",options:["नाहीतर","कारण","दोन्ही"],a:0,why:"sonst = otherwise."},
{q:"Deshalb नंतर verb कुठे?",options:["लगेच पुढे","शेवटी","कधीच नाही"],a:0,why:"Deshalb नंतर main clause मध्ये verb दुसऱ्या स्थानी येतो."},
{q:"योग्य वाक्य कोणते?",options:["Ich bin müde. Deshalb schlafe ich.","Ich bin müde. Deshalb ich schlafe.","Ich bin müde. Deshalb schlafe ich bin."],a:0,why:"Deshalb + verb + subject."},
{q:"Beeil dich, ___ verpasst du den Bus.",options:["sonst","deshalb","daher"],a:0,why:"Sonst = नाहीतर."},
{q:"Deswegen आणि deshalb यांचा अर्थ?",options:["जवळजवळ समान","पूर्णपणे विरुद्ध","एक प्रश्नशब्द"],a:0,why:"दोन्ही परिणाम किंवा कारणाचा संदर्भ देतात."},
{q:"Es ist spät. ___ gehen wir.",options:["Deshalb","Obwohl","Während"],a:0,why:"परिणाम दाखवण्यासाठी deshalb."},
{q:"Daher हा कोणत्या प्रकारचा connector?",options:["Adverb","Article","Modal verb"],a:0,why:"Daher हा sentence adverb आहे."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B1 lessons 11-15 added successfully.");

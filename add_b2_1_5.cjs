const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b2-passiv-ersatzformen"')) {
  console.log("B2 lessons 1-5 already exist.");
  process.exit(0);
}

const data = [
{
id:"b2-passiv-ersatzformen",
title:"B2.1 – Passiv Ersatzformen",
intro:"German मध्ये Passive चा अर्थ देण्यासाठी काही वेगळ्या रचना वापरतात. त्यामुळे formal writing आणि बोलणे अधिक natural होते.",
rules:[
"sein + zu + Infinitiv = एखादी गोष्ट करणे आवश्यक किंवा शक्य आहे.",
"Das Problem ist zu lösen = समस्या सोडवायची आहे.",
"sich lassen + Infinitiv = एखादी गोष्ट करता येणे.",
"Das Buch lässt sich leicht lesen = हे पुस्तक सहज वाचता येते.",
"-bar आणि -lich endings असलेली adjectives क्षमता किंवा शक्यता दाखवू शकतात.",
"Die Aufgabe ist machbar = हे काम करता येण्यासारखे आहे.",
"bekommen/kriegen + Partizip II काही वाक्यांत प्राप्तकर्त्याला केंद्रस्थानी ठेवतात.",
"योग्य रचना निवडताना वाक्याचा अर्थ आणि context लक्षात घ्या."
],
examples:[
["Die Aufgabe ist leicht zu lösen.","हे काम सहज सोडवता येण्यासारखे आहे.","डी आउफगाबे इस्त लाइख्ट त्सू ल्योजेन"],
["Das Problem lässt sich nicht vermeiden.","ही समस्या टाळता येत नाही.","दास प्रोब्लेम लेस्ट झिश निश्ट फेरमायडन"],
["Der Text ist gut zu verstehen.","हा मजकूर चांगल्या प्रकारे समजण्यासारखा आहे.","डेर टेक्स्ट इस्त गूट त्सू फेरश्टेएन"],
["Die Tür lässt sich nicht öffnen.","हा दरवाजा उघडता येत नाही.","डी ट्यूअर लेस्ट झिश निश्ट ऑफनेन"],
["Diese Maschine ist einfach zu bedienen.","हे मशीन वापरण्यास सोपे आहे.","डीझे मशिने इस्त आइन्फाख त्सू बेडीनन"],
["Die Entscheidung ist noch zu treffen.","निर्णय अजून घ्यायचा आहे.","डी एंटशायडुंग इस्त नोख त्सू ट्रेफेन"],
["Der Bericht lässt sich online herunterladen.","हा अहवाल ऑनलाइन डाउनलोड करता येतो.","डेर बेरिख्ट लेस्ट झिश ऑनलाइन हेरउन्टरलाडन"],
["Die Lösung ist machbar.","हा उपाय शक्य आहे.","डी ल्योजुंग इस्त माखबार"]
],
quiz:[
{q:"sein + zu + Infinitiv कशासाठी वापरतात?",options:["Passive अर्थासाठी","फक्त भविष्यकाळासाठी","प्रश्न विचारण्यासाठी"],a:0,why:"sein + zu + Infinitiv गरज किंवा शक्यता दाखवतो."},
{q:"Das Problem ist ___ lösen.",options:["zu","mit","bei"],a:0,why:"sein + zu + Infinitiv."},
{q:"sich lassen + Infinitiv चा अर्थ?",options:["करता येणे","करणे आवश्यक नसणे","भूतकाळ"],a:0,why:"ही रचना शक्यता दाखवते."},
{q:"Die Tür lässt sich öffnen म्हणजे?",options:["दरवाजा उघडता येतो","दरवाजा बंद आहे","दरवाजा उघडला होता"],a:0,why:"lässt sich öffnen = can be opened."},
{q:"machbar चा अर्थ?",options:["करता येण्यासारखे","अशक्य","महाग"],a:0,why:"machbar = doable."},
{q:"योग्य वाक्य कोणते?",options:["Der Text ist zu verstehen.","Der Text ist verstehen zu.","Der Text zu ist verstehen."],a:0,why:"ist + zu + Infinitiv."},
{q:"Die Aufgabe lässt sich ___ lösen.",options:["leicht","leichte","leichter"],a:0,why:"leicht हे adverb म्हणून वापरले आहे."},
{q:"sein + zu + Infinitiv कोणता अर्थ देऊ शकतो?",options:["आवश्यकता किंवा शक्यता","फक्त इच्छा","फक्त तुलना"],a:0,why:"context नुसार must be किंवा can be."},
{q:"herunterladen म्हणजे?",options:["डाउनलोड करणे","अपलोड करणे","मिटवणे"],a:0,why:"herunterladen = download."},
{q:"योग्य अर्थ निवडा: Diese Maschine ist zu bedienen.",options:["हे मशीन वापरायचे आहे/वापरता येते","हे मशीन विकायचे आहे","हे मशीन बंद आहे"],a:0,why:"sein + zu + Infinitiv संदर्भानुसार गरज किंवा शक्यता दाखवतो."}
]
},
{
id:"b2-konjunktiv1-indirekte-rede",
title:"B2.2 – Konjunktiv I: Indirekte Rede",
intro:"एखाद्या व्यक्तीने सांगितलेली गोष्ट स्वतःच्या शब्दांत सांगताना Indirekte Rede वापरतात. News reports आणि formal German मध्ये याचा उपयोग होतो.",
rules:[
"Konjunktiv I हा दुसऱ्याचे बोलणे थेट quote न करता सांगण्यासाठी वापरतात.",
"er sagt, er sei krank = तो म्हणतो की तो आजारी आहे.",
"sein चे Konjunktiv I: ich sei, du seiest, er sei, wir seien, ihr seiet, sie seien.",
"haben चे Konjunktiv I: ich habe, du habest, er habe, wir haben, ihr habet, sie haben.",
"Regular verbs मध्ये अनेकदा Konjunktiv I आणि Indicative सारखे दिसतात.",
"रूप स्पष्ट नसेल तर ambiguity टाळण्यासाठी Konjunktiv II वापरला जाऊ शकतो.",
"Indirect speech मध्ये dass वापरल्यास subordinate clause मध्ये verb शेवटी येतो.",
"Reported speech मध्ये pronouns आणि वेळ/ठिकाणाचे शब्द context नुसार बदलू शकतात."
],
examples:[
["Er sagt, er sei krank.","तो म्हणतो की तो आजारी आहे.","एअर झाक्ट एअर झाय क्रांक"],
["Sie erklärt, sie habe keine Zeit.","ती सांगते की तिच्याकडे वेळ नाही.","झी एरक्लेअर्ट झी हाबे काइने त्साइट"],
["Der Lehrer sagt, die Prüfung beginne morgen.","शिक्षक सांगतात की परीक्षा उद्या सुरू होईल.","डेर लेअरर झाक्ट डी प्र्यूफुंग बेगिने मॉर्गन"],
["Der Sprecher berichtet, die Lage sei schwierig.","वक्ते सांगतात की परिस्थिती कठीण आहे.","डेर श्प्रेखर बेरिख्टेट डी लागे झाय श्वीयरिश"],
["Er behauptet, er habe nichts gesehen.","तो दावा करतो की त्याने काहीही पाहिले नाही.","एअर बेहाउप्टेट एअर हाबे निख्ट्स गेझेन"],
["Maria sagt, sie könne morgen kommen.","मारिया सांगते की ती उद्या येऊ शकते.","मारिया झाक्ट झी क्योनने मॉर्गन कोमेन"],
["Der Minister erklärt, die Regierung arbeite daran.","मंत्री सांगतात की सरकार त्यावर काम करत आहे.","डेर मिनिस्टर एरक्लेअर्ट डी रेगिरुंग आर्बाइते दारान"],
["Er sagt, dass er müde sei.","तो सांगतो की तो थकलेला आहे.","एअर झाक्ट दास एअर म्यूडे झाय"]
],
quiz:[
{q:"Konjunktiv I चा मुख्य उपयोग?",options:["Indirect speech","फक्त आज्ञा","फक्त भविष्य"],a:0,why:"दुसऱ्याचे बोलणे report करण्यासाठी."},
{q:"sein चे er रूप?",options:["sei","ist","war"],a:0,why:"Konjunktiv I: er sei."},
{q:"haben चे er रूप?",options:["habe","hat","hatte"],a:0,why:"Konjunktiv I: er habe."},
{q:"Er sagt, er ___ krank.",options:["sei","ist","war"],a:0,why:"Indirect speech मध्ये sei."},
{q:"Sie erklärt, sie ___ keine Zeit.",options:["habe","hat","hatte"],a:0,why:"habe हे Konjunktiv I रूप आहे."},
{q:"dass वापरल्यावर subordinate clause मध्ये verb कुठे?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"dass clause मध्ये conjugated verb शेवटी."},
{q:"Indirekte Rede म्हणजे?",options:["दुसऱ्याचे बोलणे अप्रत्यक्षपणे सांगणे","थेट प्रश्न","आज्ञा"],a:0,why:"Reported speech."},
{q:"er könne मध्ये कोणते verb आहे?",options:["können","müssen","sein"],a:0,why:"könne हे können चे Konjunktiv I रूप."},
{q:"News reports मध्ये Konjunktiv I का वापरतात?",options:["माहिती दुसऱ्याने सांगितली आहे हे दाखवण्यासाठी","भविष्य सांगण्यासाठी","आज्ञा देण्यासाठी"],a:0,why:"Reported speech दर्शवतो."},
{q:"योग्य वाक्य कोणते?",options:["Er sagt, er sei müde.","Er sagt, er sei müde ist.","Er sagt, sei er müde."],a:0,why:"Indirect speech ची योग्य रचना."}
]
},
{
id:"b2-nominalisierung",
title:"B2.3 – Nominalisierung",
intro:"German मध्ये verb किंवा adjective चे noun मध्ये रूपांतर करणे म्हणजे Nominalisierung. Formal writing आणि academic German मध्ये याचा खूप उपयोग होतो.",
rules:[
"Verbs चे nouns बनवताना अनेकदा das + capital letter वापरतात: lesen → das Lesen.",
"Nominalized verbs नेहमी capital letter ने लिहितात.",
"Adjectives चे nominalization करताना adjective सुद्धा capital letter ने लिहितात.",
"die Arbeitslosen = बेरोजगार लोक; das Gute = चांगली गोष्ट.",
"Prepositions नंतर nominalized verbs आल्यास article लागू शकतो: beim Lernen.",
"zum + Infinitiv nominalization: zum Essen, zum Arbeiten.",
"Nominalisierung मुळे formal आणि compact sentences तयार होतात.",
"Verb-based sentence आणि noun-based sentence दोन्हींचा अर्थ जवळजवळ समान असू शकतो."
],
examples:[
["Das Lesen macht mir Spaß.","वाचन करायला मला मजा येते.","दास लेझन माख्ट मीर श्पास"],
["Beim Lernen höre ich Musik.","अभ्यास करताना मी संगीत ऐकतो.","बाइम लेर्नन ह्योर इख मुझीक"],
["Das Schwimmen ist gesund.","पोहणे आरोग्यासाठी चांगले आहे.","दास श्विमेन इस्त गेझुंट"],
["Nach dem Essen gehen wir spazieren.","जेवणानंतर आम्ही फिरायला जातो.","नाख डेम एसन गेहेन वीअर श्पात्सीरेन"],
["Das Gute an der Idee ist ihre Einfachheit.","या कल्पनेतील चांगली गोष्ट म्हणजे तिचा साधेपणा.","दास गूटे आन देर इडे इस्त इरे आइन्फाखहाइट"],
["Die Arbeitslosen suchen neue Möglichkeiten.","बेरोजगार लोक नवीन संधी शोधतात.","डी आर्बाइट्सलोजेन झूखन नॉयए म्योक्लिशकाइटन"],
["Zum Arbeiten brauche ich einen Computer.","काम करण्यासाठी मला संगणकाची गरज आहे.","त्सुम आर्बायटन ब्राउखे इख आयनन कम्प्यूटर"],
["Das Rauchen ist hier verboten.","येथे धूम्रपान करण्यास मनाई आहे.","दास राउखन इस्त हीअर फेरबोटन"]
],
quiz:[
{q:"Nominalisierung म्हणजे?",options:["Verb किंवा adjective चे noun बनवणे","Noun चे verb बनवणे","प्रश्न तयार करणे"],a:0,why:"शब्दाचे noun मध्ये रूपांतर."},
{q:"lesen चे nominalized रूप?",options:["das Lesen","der lesen","die gelesen"],a:0,why:"das Lesen."},
{q:"Nominalized words कसे लिहितात?",options:["Capital letter ने","नेहमी small letter ने","फक्त italic"],a:0,why:"German nouns capital ने सुरू होतात."},
{q:"Beim Lernen म्हणजे?",options:["अभ्यास करताना","अभ्यास करण्यापूर्वी","अभ्यासानंतर"],a:0,why:"beim = bei dem."},
{q:"schwimmen चे nominalized रूप?",options:["das Schwimmen","der Schwimmt","die Schwamm"],a:0,why:"das Schwimmen."},
{q:"zum चे full form?",options:["zu dem","zu der","zu den"],a:0,why:"zum = zu dem."},
{q:"Das Gute मध्ये Gute कसे लिहितात?",options:["Capital letter ने","small letter ने","सगळे lowercase"],a:0,why:"Nominalized adjective capital ने."},
{q:"Das Rauchen ist verboten म्हणजे?",options:["धूम्रपान करण्यास मनाई आहे","धूम्रपान करणे आवश्यक आहे","धूम्रपान सुरू आहे"],a:0,why:"Rauchen हे nominalized verb आहे."},
{q:"Nach dem Essen चा अर्थ?",options:["जेवणानंतर","जेवणापूर्वी","जेवताना"],a:0,why:"nach = after."},
{q:"Nominalisierung चा उपयोग कुठे जास्त होतो?",options:["Formal आणि academic writing","फक्त slang मध्ये","फक्त प्रश्नांमध्ये"],a:0,why:"Formal German मध्ये compact sentences साठी."}
]
},
{
id:"b2-partizipialkonstruktionen",
title:"B2.4 – Partizipialkonstruktionen",
intro:"Partizip I आणि Partizip II वापरून noun बद्दल अधिक माहिती कमी शब्दांत देता येते. Written German मध्ये ही रचना उपयोगी आहे.",
rules:[
"Partizip I: Infinitiv + d. उदाहरण: lachen → lachend.",
"Partizip I चालू असलेली क्रिया किंवा active meaning दाखवतो.",
"Partizip II अनेकदा पूर्ण झालेली क्रिया किंवा passive meaning दाखवतो.",
"Partizip adjective म्हणून वापरल्यास adjective endings लागू होतात.",
"der lachende Mann = हसणारा माणूस.",
"das geschriebene Wort = लिहिलेला शब्द.",
"लांब relative clause कमी शब्दांत सांगण्यासाठी participle construction वापरता येते.",
"Partizipialattribute मुख्यतः written आणि formal German मध्ये आढळतात."
],
examples:[
["Der lachende Mann ist mein Bruder.","हसणारा माणूस माझा भाऊ आहे.","डेर लाखेन्डे मान इस्त माइन ब्रूडर"],
["Die wartenden Gäste sind ungeduldig.","वाट पाहणारे पाहुणे अधीर आहेत.","डी वार्टेन्डन गेस्टे झिंट उनगेडुल्डिश"],
["Das gestohlene Fahrrad wurde gefunden.","चोरीला गेलेली सायकल सापडली.","दास गेश्टोलेने फाराट वुर्डे गेफुंडन"],
["Die auf dem Tisch liegenden Bücher gehören mir.","टेबलावर ठेवलेली पुस्तके माझी आहेत.","डी आउफ डेम टिश लीगेन्डन ब्यूखर गेह्योरन मीर"],
["Der gut vorbereitete Vortrag war interessant.","चांगल्या प्रकारे तयार केलेले भाषण मनोरंजक होते.","डेर गूट फोरबेरेइटेटे फोरट्राक वार इंटरेसांट"],
["Die im Ausland lebenden Studenten lernen Deutsch.","परदेशात राहणारे विद्यार्थी जर्मन शिकतात.","डी इम आउस्लांड लेबेन्डन श्टुडेंटन लेर्नन डॉइच"],
["Ein schwer verständlicher Text braucht eine Erklärung.","कठीण समजणाऱ्या मजकुराला स्पष्टीकरणाची गरज असते.","आइन श्वेर फेरश्टेंडलिशर टेक्स्ट ब्राउख्ट आयने एरक्लेअरुंग"],
["Die gestern veröffentlichte Nachricht war wichtig.","काल प्रकाशित झालेली बातमी महत्त्वाची होती.","डी गेस्टर्न फेरऑफेन्टलिश्टे नाखरिख्ट वार विख्टिश"]
],
quiz:[
{q:"Partizip I कसे तयार होते?",options:["Infinitiv + d","ge + verb","haben + verb"],a:0,why:"उदा. lachen → lachend."},
{q:"Partizip I कोणता अर्थ दाखवतो?",options:["चालू/active क्रिया","नेहमी future","फक्त आदेश"],a:0,why:"Active किंवा चालू क्रिया."},
{q:"Partizip II अनेकदा काय दाखवतो?",options:["पूर्ण झालेली किंवा passive क्रिया","फक्त प्रश्न","फक्त इच्छा"],a:0,why:"उदा. geschrieben, gestohlen."},
{q:"lachen चे Partizip I?",options:["lachend","gelacht","lachte"],a:0,why:"lachen + d = lachend."},
{q:"Der ___ Mann.",options:["lachende","lachend","gelacht"],a:0,why:"Nominativ masculine definite article नंतर lachende."},
{q:"gestohlen चा अर्थ?",options:["चोरी केलेला","हसणारा","लिहिणारा"],a:0,why:"stehlen चे Partizip II."},
{q:"Partizipialattribute कशासाठी वापरतात?",options:["Noun बद्दल अधिक माहिती देण्यासाठी","फक्त प्रश्न विचारण्यासाठी","काळ बदलण्यासाठी"],a:0,why:"Noun चे वर्णन करतात."},
{q:"wartend कोणत्या verb पासून?",options:["warten","werden","wissen"],a:0,why:"warten → wartend."},
{q:"Das geschriebene Wort मध्ये geschrieben काय आहे?",options:["Partizip II","Partizip I","Infinitiv"],a:0,why:"schreiben चे Partizip II."},
{q:"Partizipialattribute कोणत्या German मध्ये जास्त आढळतात?",options:["Formal written German","फक्त slang","फक्त spoken greetings"],a:0,why:"लिखित आणि formal भाषेत अधिक वापर."}
]
},
{
id:"b2-komplexe-konnektoren",
title:"B2.5 – Komplexe Konnektoren",
intro:"B2 स्तरावर कारण, विरोध, अट, परिणाम आणि मर्यादा अधिक अचूकपणे सांगण्यासाठी advanced connectors वापरतात.",
rules:[
"sofern = जर / या अटीवर की.",
"zumal = विशेषतः कारण.",
"indem = अशा प्रकारे की / करून.",
"wohingegen = याउलट; दोन गोष्टींचा विरोध दाखवतो.",
"wenngleich = जरी; obwohl प्रमाणे formal connector.",
"je nachdem = परिस्थितीनुसार.",
"ohne dass = असे न होता की; subordinate clause मध्ये verb शेवटी.",
"सर्व subordinate connectors नंतर conjugated verb शेवटी येतो."
],
examples:[
["Sofern du Zeit hast, können wir uns treffen.","तुझ्याकडे वेळ असेल तर आपण भेटू शकतो.","जोफेर्न डू त्साइट हास्ट क्योनन वीअर उन्स ट्रेफेन"],
["Ich bleibe zu Hause, zumal ich krank bin.","मी घरी राहतो, विशेषतः कारण मी आजारी आहे.","इख ब्लाइबे त्सू हाउझे त्सुमाल इख क्रांक बिन"],
["Man lernt eine Sprache, indem man regelmäßig übt.","नियमित सराव करून भाषा शिकता येते.","मान लेर्न्ट आयने श्प्राखे इंडेम मान रेगेलमेसिश यूब्ट"],
["Mein Bruder liebt Fußball, wohingegen ich Tennis bevorzuge.","माझ्या भावाला फुटबॉल आवडतो, याउलट मला टेनिस जास्त आवडते.","माइन ब्रूडर लीप्ट फूसबाल वोहिंगेगेन इख टेनिस बेफोरत्सूगे"],
["Wenngleich die Aufgabe schwierig ist, werde ich sie lösen.","काम कठीण असले तरी मी ते सोडवेन.","वेनग्लाइख डी आउफगाबे श्वीयरिश इस्त वेर्डे इख झी ल्योजेन"],
["Je nachdem, wie das Wetter ist, fahren wir ans Meer.","हवामान कसे आहे त्यानुसार आम्ही समुद्राकडे जाऊ.","ये नाखडेम वी दास वेटर इस्त फारन वीअर आनस मेअर"],
["Er ging, ohne dass er sich verabschiedete.","निरोप न देता तो निघून गेला.","एअर गिंग ओने दास एअर झिश फेरआबशीडेटे"],
["Sie verbesserte ihre Deutschkenntnisse, indem sie jeden Tag las.","दररोज वाचन करून तिने तिचे जर्मन सुधारले.","झी फेरबेसरटे इरे डॉइचकेन्टनिसे इंडेम झी येडन टाक लास"]
],
quiz:[
{q:"sofern चा अर्थ?",options:["जर / या अटीवर","विशेषतः कारण","याउलट"],a:0,why:"sofern = provided that."},
{q:"zumal चा अर्थ?",options:["विशेषतः कारण","जरी","नाहीतर"],a:0,why:"zumal कारण अधिक ठळक करतो."},
{q:"indem चा अर्थ?",options:["करून / अशा प्रकारे","याउलट","तरीसुद्धा"],a:0,why:"indem पद्धत किंवा मार्ग दाखवतो."},
{q:"wohingegen कशासाठी वापरतात?",options:["विरोध दाखवण्यासाठी","कारण सांगण्यासाठी","वेळ सांगण्यासाठी"],a:0,why:"दोन गोष्टींची तुलना किंवा विरोध."},
{q:"wenngleich चा अर्थ?",options:["जरी","जर","म्हणून"],a:0,why:"Formal obwohl सारखा connector."},
{q:"je nachdem चा अर्थ?",options:["परिस्थितीनुसार","त्यामुळे","त्यापूर्वी"],a:0,why:"depending on."},
{q:"ohne dass नंतर verb कुठे?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"Subordinate clause मध्ये verb शेवटी."},
{q:"Man lernt, ___ man übt.",options:["indem","wohingegen","zumal"],a:0,why:"indem पद्धत दाखवतो."},
{q:"___ du Zeit hast, ruf mich an.",options:["Sofern","Wohingegen","Zumal"],a:0,why:"Sofern = if/provided that."},
{q:"Advanced connectors चा उपयोग कशासाठी?",options:["अधिक अचूक आणि गुंतागुंतीचे विचार जोडण्यासाठी","फक्त greetings साठी","फक्त nouns तयार करण्यासाठी"],a:0,why:"B2 मध्ये complex ideas जोडण्यासाठी."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B2 lessons 1-5 added successfully.");

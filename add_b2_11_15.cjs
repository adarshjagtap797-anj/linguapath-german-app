const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b2-declension-advanced"')) {
  console.log("B2 lessons 11-15 already exist.");
  process.exit(0);
}

const data = [
{
id:"b2-declension-advanced",
title:"B2.11 – Erweiterte Deklination",
intro:"German मध्ये adjective आणि noun चे endings article, gender, number आणि case नुसार बदलतात. B2 मध्ये mixed आणि complex noun phrases समजणे महत्त्वाचे आहे.",
rules:[
"Definite article नंतर adjective ला weak ending लागते: der interessante Film.",
"Indefinite article नंतर adjective ला mixed ending लागते: ein interessanter Film.",
"Article नसताना adjective ला strong ending लागते: frischer Kaffee.",
"Plural Dativ मध्ये noun ला अनेकदा -n लागते: mit den neuen Kollegen.",
"Genitiv masculine आणि neuter singular मध्ये noun ला अनेकदा -(e)s लागते.",
"Adjective endings ठरवताना article आधीच gender, number आणि case दाखवतो का हे पाहा.",
"mehrere, viele आणि einige सारख्या शब्दांनंतर adjective endings लक्षात घ्या.",
"एकाच noun phrase मध्ये अनेक adjectives असतील तर सर्व adjectives योग्य ending घेतात."
],
examples:[
["Der interessante Vortrag dauerte zwei Stunden.","मनोरंजक भाषण दोन तास चालले.","डेर इंटरेसांटे फोरट्राक डाउअर्टे त्स्वाय श्टुंडन"],
["Ich habe einen interessanten Artikel gelesen.","मी एक मनोरंजक लेख वाचला.","इख हाबे आयनन इंटरेसांटन आर्टिकल गेलेझन"],
["Frisches Gemüse ist gesund.","ताज्या भाज्या आरोग्यासाठी चांगल्या आहेत.","फ्रिशेस गेम्यूझे इस्त गेझुंट"],
["Mit den neuen Kollegen arbeite ich gern.","नवीन सहकाऱ्यांसोबत मला काम करायला आवडते.","मिट डेन नॉयएन कोलेगन आर्बाइते इख गेर्न"],
["Wegen des starken Regens blieb die Straße leer.","जोरदार पावसामुळे रस्ता रिकामा राहिला.","वेगेन डेस श्टार्कन रेगन्स ब्लाइप डी श्ट्रासे लेअर"],
["Sie trägt ein elegantes schwarzes Kleid.","तिने एक आकर्षक काळा ड्रेस घातला आहे.","झी ट्रेग्ट आइन एलेगांटेस श्वार्त्सेस क्लाइड"],
["Viele internationale Studenten besuchen den Kurs.","अनेक आंतरराष्ट्रीय विद्यार्थी हा कोर्स करतात.","फीले इंटरनात्सिओनाले श्टुडेंटन बेझूखन डेन कुर्स"],
["Die Meinung erfahrener Fachleute ist wichtig.","अनुभवी तज्ज्ञांचे मत महत्त्वाचे आहे.","डी मायनुंग एरफारेनर फाखलॉयटे इस्त विख्टिश"]
],
quiz:[
{q:"Definite article नंतर सामान्यतः कोणते adjective ending येते?",options:["Weak ending","Strong ending","Infinitive"],a:0,why:"Der interessante Film मध्ये -e ending आहे."},
{q:"Ein ___ Film.",options:["interessanter","interessante","interessanten"],a:0,why:"Masculine Nominativ मध्ये mixed ending -er."},
{q:"___ Kaffee ist lecker.",options:["Frischer","Frische","Frischen"],a:0,why:"Article नसताना masculine Nominativ strong ending -er."},
{q:"mit den neuen ___",options:["Kollegen","Kollege","Kolleg"],a:0,why:"Dativ plural मध्ये अनेक nouns ला -n लागते."},
{q:"Wegen des stark___ Regens.",options:["en","e","er"],a:0,why:"Genitiv masculine adjective ending -en."},
{q:"Adjective ending कशावर अवलंबून असते?",options:["Gender, number आणि case","फक्त tense","फक्त pronunciation"],a:0,why:"तीनही गोष्टी महत्त्वाच्या आहेत."},
{q:"Sie trägt ein ___ Kleid.",options:["elegantes","eleganter","elegante"],a:0,why:"Neuter Akkusativ indefinite article नंतर -es."},
{q:"Viele international___ Studenten.",options:["e","en","er"],a:0,why:"Plural मध्ये viele नंतर adjective ending -e."},
{q:"Adjective endings चा उपयोग काय?",options:["Noun phrase मधील grammatical माहिती दाखवणे","फक्त काळ बदलणे","प्रश्न तयार करणे"],a:0,why:"Gender, number आणि case ओळखण्यास मदत होते."},
{q:"योग्य वाक्य निवडा.",options:["Die neuen Bücher sind interessant.","Die neue Bücher sind interessant.","Die neuen Buch sind interessant."],a:0,why:"Bücher plural असल्यामुळे die neuen योग्य आहे."}
]
},
{
id:"b2-word-order",
title:"B2.12 – Komplexe Wortstellung",
intro:"German मध्ये वाक्यातील शब्दांचा क्रम अर्थावर आणि emphasis वर परिणाम करतो. B2 मध्ये मुख्य वाक्य, subordinate clause आणि अनेक objects असलेली वाक्ये योग्य प्रकारे तयार करणे महत्त्वाचे आहे.",
rules:[
"Main clause मध्ये conjugated verb सामान्यतः दुसऱ्या position वर असतो.",
"Subordinate clause मध्ये conjugated verb शेवटी येतो.",
"Subordinate clause आधी आल्यास main clause मध्ये verb लगेच येतो.",
"दोन objects असताना pronouns अनेकदा nouns आधी येतात.",
"Time, manner आणि place यांचा सामान्य क्रम: Temporal, Kausal, Modal, Lokal.",
"एखाद्या शब्दावर emphasis देण्यासाठी तो वाक्याच्या सुरुवातीला आणता येतो; verb दुसऱ्या position वर राहतो.",
"Infinitive आणि participle असलेल्या रचनांमध्ये verb cluster शेवटी येऊ शकतो.",
"Word order बदलताना प्रत्येक clause मधील conjugated verb ची position तपासा."
],
examples:[
["Morgen werde ich meiner Schwester das Buch geben.","उद्या मी माझ्या बहिणीला पुस्तक देईन.","मॉर्गन वेर्डे इख मायनर श्वेस्टर दास बुख गेबन"],
["Weil ich müde bin, gehe ich früh schlafen.","मी थकलो असल्यामुळे लवकर झोपायला जातो.","वाइल इख म्यूडे बिन गेहे इख फ्र्यू श्लाफन"],
["Ich habe gestern wegen des Wetters zu Hause gearbeitet.","काल हवामानामुळे मी घरी काम केले.","इख हाबे गेस्टर्न वेगेन डेस वेटर्स त्सू हाउझे गेआर्बायटेट"],
["Den Bericht hat meine Kollegin bereits geschrieben.","तो अहवाल माझ्या सहकाऱ्याने आधीच लिहिला आहे.","डेन बेरिख्ट हाट मायने कोलेगिन बेराइट्स गेश्रीबन"],
["Wenn du Zeit hast, können wir gemeinsam lernen.","तुझ्याकडे वेळ असेल तर आपण एकत्र अभ्यास करू शकतो.","वेन डू त्साइट हास्ट क्योनन वीअर गेमेंझाम लेर्नन"],
["Heute möchte ich besonders viel üben.","आज मला विशेषतः खूप सराव करायचा आहे.","हॉयटे म्योष्टे इख बेजोन्डर्स फील यूबन"],
["Ich glaube, dass er uns morgen besuchen wird.","मला वाटते की तो उद्या आम्हाला भेटायला येईल.","इख ग्लाउबे दास एअर उन्स मॉर्गन बेझूखन वीर्ड"],
["Das Geschenk hat sie ihrem Bruder gestern gegeben.","तिने काल तिच्या भावाला भेटवस्तू दिली.","दास गेशेंक हाट झी आयरेम ब्रूडर गेस्टर्न गेगेबन"]
],
quiz:[
{q:"Main clause मध्ये conjugated verb सामान्यतः कुठे असतो?",options:["दुसऱ्या position वर","शेवटी","नेहमी सुरुवातीला"],a:0,why:"German main clause मध्ये verb-second rule असतो."},
{q:"Subordinate clause मध्ये verb कुठे येतो?",options:["शेवटी","दुसऱ्या position वर","सुरुवातीला"],a:0,why:"Subordinate clause मध्ये verb शेवटी येतो."},
{q:"Subordinate clause आधी आल्यास main clause कसा सुरू होतो?",options:["Verb ने","Subject नेच","Infinitive ने"],a:0,why:"उदा. Weil ich müde bin, gehe ich schlafen."},
{q:"सामान्य क्रम कोणता?",options:["Temporal – Kausal – Modal – Lokal","Lokal – Modal – Temporal – Kausal","Modal – Lokal – Kausal – Temporal"],a:0,why:"हा सामान्य TeKaMoLo क्रम आहे."},
{q:"Den Bericht hat meine Kollegin geschrieben. Verb कोणते?",options:["hat","Bericht","geschrieben"],a:0,why:"hat हे conjugated verb दुसऱ्या position वर आहे."},
{q:"dass clause मध्ये verb कुठे?",options:["शेवटी","सुरुवातीला","दुसऱ्या position वर"],a:0,why:"dass subordinate conjunction आहे."},
{q:"Emphasis साठी एखादा शब्द सुरुवातीला आणल्यास verb कुठे राहतो?",options:["दुसऱ्या position वर","शेवटी","तिसऱ्या position वर"],a:0,why:"Verb-second rule कायम राहतो."},
{q:"Heute ___ ich besonders viel üben.",options:["möchte","möchten","möchtest"],a:0,why:"ich सोबत möchte योग्य आहे."},
{q:"Word order तपासताना सर्वात महत्त्वाचे काय?",options:["प्रत्येक clause मधील verb position","फक्त noun चा gender","फक्त article चा रंग"],a:0,why:"German word order मध्ये verb position महत्त्वाची आहे."},
{q:"योग्य वाक्य निवडा.",options:["Ich glaube, dass er morgen kommt.","Ich glaube, dass kommt er morgen.","Ich glaube, dass er kommt morgen."],a:0,why:"dass clause मध्ये kommt शेवटी येतो."}
]
},
{
id:"b2-passive-tenses",
title:"B2.13 – Passiv in verschiedenen Zeiten",
intro:"Passive voice मध्ये काम करणाऱ्या व्यक्तीपेक्षा काम किंवा कृती महत्त्वाची असते. B2 मध्ये वेगवेगळ्या काळांमध्ये Passive तयार करणे शिकूया.",
rules:[
"Präsens Passiv: werden + Partizip II.",
"Präteritum Passiv: wurde/wurden + Partizip II.",
"Perfekt Passiv: sein + Partizip II + worden.",
"Plusquamperfekt Passiv: war/waren + Partizip II + worden.",
"Futur I Passiv: werden + Partizip II + werden.",
"कृती करणारी व्यक्ती von + Dativ ने सांगता येते.",
"साधन किंवा माध्यम durch + Akkusativ ने सांगता येते.",
"werden चे योग्य tense आणि subject नुसार रूप निवडणे आवश्यक आहे."
],
examples:[
["Der Brief wird heute geschrieben.","पत्र आज लिहिले जात आहे.","डेर ब्रीफ वीर्ड हॉयटे गेश्रीबन"],
["Das Haus wurde 1990 gebaut.","हे घर 1990 मध्ये बांधले गेले.","दास हाउस वुर्डे नॉयनत्सेनहंडर्टनॉयनत्सिश गेबाट"],
["Die Aufgabe ist bereits erledigt worden.","काम आधीच पूर्ण केले गेले आहे.","डी आउफगाबे इस्त बेराइट्स एरलेडिश्ट वोरडन"],
["Der Vertrag war vorher unterschrieben worden.","करार आधीच स्वाक्षरी करून पूर्ण झाला होता.","डेर फेरट्राक वार फोरहेर उन्टरश्रीबन वोरडन"],
["Die Ergebnisse werden morgen veröffentlicht werden.","निकाल उद्या प्रकाशित केले जातील.","डी एरगेबनिसे वेर्डन मॉर्गन फेरऑफेन्टलिश्ट वेर्डन"],
["Das Gebäude wird von einer bekannten Architektin entworfen.","ही इमारत एका प्रसिद्ध वास्तुविशारदाकडून डिझाइन केली जात आहे.","दास गेबहॉयडे वीर्ड फोन आयनर बेकांटन आर्खिटेक्टिन एंटवोर्फन"],
["Die Straße wurde durch den Sturm beschädigt.","वादळामुळे रस्ता खराब झाला.","डी श्ट्रासे वुर्डे डुर्ख डेन श्टुर्म बेशेडिश्ट"],
["Die Dokumente sind gestern verschickt worden.","कागदपत्रे काल पाठवली गेली आहेत.","डी डॉक्युमेंटे झिंट गेस्टर्न फेरशिक्ट वोरडन"]
],
quiz:[
{q:"Präsens Passiv ची रचना?",options:["werden + Partizip II","haben + Infinitiv","sein + Infinitiv"],a:0,why:"उदा. wird geschrieben."},
{q:"Präteritum Passiv मध्ये कोणते रूप?",options:["wurde/wurden","ist/ sind","hat/ haben"],a:0,why:"Präteritum मध्ये wurde किंवा wurden."},
{q:"Perfekt Passiv ची योग्य रचना?",options:["sein + Partizip II + worden","haben + Partizip II","werden + Infinitiv"],a:0,why:"उदा. ist geschrieben worden."},
{q:"Plusquamperfekt Passiv मध्ये काय वापरतात?",options:["war/waren + Partizip II + worden","wird + Partizip II","hat + Infinitiv"],a:0,why:"उदा. war gebaut worden."},
{q:"Futur I Passiv ची रचना?",options:["werden + Partizip II + werden","sein + Partizip II","haben + Infinitiv"],a:0,why:"उदा. wird gemacht werden."},
{q:"Von + Dativ काय दाखवतो?",options:["कृती करणारी व्यक्ती","वेळ","उद्देश"],a:0,why:"von einer Person = by someone."},
{q:"durch + Akkusativ काय दाखवू शकतो?",options:["साधन किंवा कारण","मालकी","फक्त व्यक्ती"],a:0,why:"durch den Sturm = वादळामुळे."},
{q:"Der Brief ___ geschrieben.",options:["wird","werden","worden"],a:0,why:"Der Brief singular असल्यामुळे wird."},
{q:"Die Dokumente sind verschickt ___.",options:["worden","werden","wurde"],a:0,why:"Perfekt Passiv मध्ये worden वापरतात."},
{q:"Passive voice मध्ये कशावर भर असतो?",options:["कृती किंवा परिणामावर","फक्त कर्त्यावर","फक्त वेळेवर"],a:0,why:"Passive मध्ये action किंवा affected object महत्त्वाचे असते."}
]
},
{
id:"b2-prepositional-verbs-advanced",
title:"B2.14 – Fortgeschrittene Verben mit Präpositionen",
intro:"काही German verbs ठरावीक prepositions सोबत वापरले जातात. त्या preposition नंतर कोणता case येतो हे लक्षात ठेवणे B2 साठी महत्त्वाचे आहे.",
rules:[
"sich auseinandersetzen mit + Dativ = एखाद्या विषयाचा सखोल विचार करणे.",
"verfügen über + Akkusativ = एखादी गोष्ट उपलब्ध असणे किंवा मालकी असणे.",
"abhängen von + Dativ = एखाद्यावर अवलंबून असणे.",
"sich beziehen auf + Akkusativ = एखाद्या गोष्टीचा संदर्भ देणे.",
"bestehen aus + Dativ = कशापासून बनलेले असणे.",
"warnen vor + Dativ = सावध करणे.",
"sich bemühen um + Akkusativ = प्रयत्न करणे.",
"वस्तू किंवा संकल्पनेबद्दल विचारताना worauf, womit, wovon वापरता येतात; व्यक्तीसाठी preposition + wen/wem वापरतात."
],
examples:[
["Wir müssen uns mit diesem Thema auseinandersetzen.","आपल्याला या विषयाचा सखोल विचार करावा लागेल.","वीअर म्युसन उन्स मिट डीझेम टेमा आउसआइनांडरझेट्सन"],
["Das Unternehmen verfügt über moderne Technologien.","या कंपनीकडे आधुनिक तंत्रज्ञान उपलब्ध आहे.","दास उन्टरनेमन फेरफ्यूग्ट यूबर मॉडर्ने टेक्नोलोजियन"],
["Der Erfolg hängt von deiner Vorbereitung ab.","यश तुझ्या तयारीवर अवलंबून आहे.","डेर एरफोल्ग हेंग्ट फोन डाइनर फोरबेरेइटुंग आप"],
["Diese Aussage bezieht sich auf den letzten Bericht.","हे विधान शेवटच्या अहवालाचा संदर्भ देते.","डीझे आउसझागे बेत्सीट झिश आउफ डेन लेट्सटन बेरिख्ट"],
["Das Team besteht aus fünf erfahrenen Mitarbeitern.","या टीममध्ये पाच अनुभवी कर्मचारी आहेत.","दास टीम बेश्टेट आउस फ्यून्फ एरफारेनन मिटआर्बायटन"],
["Die Polizei warnte die Menschen vor dem Sturm.","पोलिसांनी लोकांना वादळाबद्दल सावध केले.","डी पोलित्साई वार्नटे डी मेंशन फोर डेम श्टुर्म"],
["Sie bemüht sich um eine bessere Lösung.","ती अधिक चांगला उपाय शोधण्याचा प्रयत्न करते.","झी बेम्यूट झिश उम आयने बेसरे ल्योजुंग"],
["Worauf wartest du eigentlich?","तू नेमकी कशाची वाट पाहत आहेस?","वोराउफ वार्टेस्ट डू आइगेंटलिश"]
],
quiz:[
{q:"sich auseinandersetzen ___",options:["mit + Dativ","auf + Akkusativ","von + Dativ"],a:0,why:"mit diesem Thema योग्य आहे."},
{q:"verfügen ___",options:["über + Akkusativ","mit + Dativ","bei + Dativ"],a:0,why:"verfügen über etwas."},
{q:"abhängen ___",options:["von + Dativ","für + Akkusativ","an + Akkusativ"],a:0,why:"abhängen von etwas."},
{q:"sich beziehen ___",options:["auf + Akkusativ","mit + Dativ","bei + Dativ"],a:0,why:"sich beziehen auf etwas."},
{q:"bestehen ___",options:["aus + Dativ","für + Akkusativ","über + Akkusativ"],a:0,why:"bestehen aus fünf Teilen."},
{q:"warnen ___",options:["vor + Dativ","auf + Akkusativ","mit + Dativ"],a:0,why:"vor dem Sturm."},
{q:"sich bemühen ___",options:["um + Akkusativ","von + Dativ","bei + Dativ"],a:0,why:"sich bemühen um etwas."},
{q:"वस्तूबद्दल 'कशाची वाट पाहतोस?' विचारताना?",options:["Worauf","Wem","Wer"],a:0,why:"warten auf etwas → worauf."},
{q:"Der Erfolg hängt ___ deiner Arbeit ab.",options:["von","über","um"],a:0,why:"abhängen von."},
{q:"Verb + preposition शिकताना काय लक्षात ठेवावे?",options:["Preposition आणि त्याचा case","फक्त verb चा अर्थ","फक्त spelling"],a:0,why:"दोन्ही एकत्र शिकणे गरजेचे आहे."}
]
},
{
id:"b2-futur-ii-assumptions",
title:"B2.15 – Futur II & Vermutungen",
intro:"Futur II चा उपयोग भविष्यकाळातील एखादे काम पूर्ण झालेले असेल हे सांगण्यासाठी आणि भूतकाळाबद्दल अंदाज व्यक्त करण्यासाठी होतो.",
rules:[
"Futur II: werden + Partizip II + haben/sein.",
"उदा. Ich werde die Arbeit beendet haben = मी काम पूर्ण केलेले असेल.",
"भूतकाळाबद्दल अंदाज: Er wird schon angekommen sein = तो बहुतेक पोहोचला असेल.",
"बहुतेक transitive verbs सोबत haben वापरतात.",
"हालचाल किंवा state change दाखवणाऱ्या अनेक verbs सोबत sein वापरतात.",
"Futur II मध्ये werden हे conjugated verb दुसऱ्या position वर येते.",
"Partizip II आणि haben/sein हे वाक्याच्या शेवटी येतात.",
"wohl किंवा vermutlich सारखे शब्द अंदाज अधिक स्पष्ट करू शकतात."
],
examples:[
["Bis morgen werde ich den Bericht geschrieben haben.","उद्यापर्यंत मी अहवाल लिहून पूर्ण केलेला असेल.","बिस मॉर्गन वेर्डे इख डेन बेरिख्ट गेश्रीबन हाबन"],
["Sie wird die Prüfung bestanden haben.","तिने परीक्षा पास केली असेल.","झी वीर्ड डी प्र्यूफुंग बेश्टांडन हाबन"],
["Er wird schon nach Hause gegangen sein.","तो बहुतेक घरी गेला असेल.","एअर वीर्ड शोन नाख हाउझे गेगांगेन झाइन"],
["Bis nächste Woche werden wir das Projekt abgeschlossen haben.","पुढच्या आठवड्यापर्यंत आपण प्रोजेक्ट पूर्ण केलेला असेल.","बिस नेक्स्टे वोखे वेर्डन वीअर दास प्रोजेक्ट आपगेशलॉसन हाबन"],
["Die Gäste werden vermutlich angekommen sein.","पाहुणे बहुतेक पोहोचले असतील.","डी गेस्टे वेर्डन फेरमूटलिश आनगेकॉमन झाइन"],
["Er wird den Termin vergessen haben.","तो भेटीची वेळ विसरला असेल.","एअर वीर्ड डेन टेर्मीन फेरगेसन हाबन"],
["Bis heute Abend werde ich alles vorbereitet haben.","आज संध्याकाळपर्यंत मी सर्व तयारी पूर्ण केलेली असेल.","बिस हॉयटे आबंट वेर्डे इख आलेस फोरबेरेइटेट हाबन"],
["Sie wird den Zug verpasst haben.","तिची ट्रेन चुकली असेल.","झी वीर्ड डेन त्सूक फेरपास्ट हाबन"]
],
quiz:[
{q:"Futur II ची रचना?",options:["werden + Partizip II + haben/sein","haben + Infinitiv","sein + Präsens"],a:0,why:"Futur II मध्ये werden, Partizip II आणि haben/sein वापरतात."},
{q:"Futur II कोणता अर्थ दाखवू शकतो?",options:["भविष्यात पूर्ण झालेली कृती किंवा अंदाज","फक्त वर्तमान","फक्त आज्ञा"],a:0,why:"Future completion आणि past assumption."},
{q:"Ich werde die Arbeit beendet ___.",options:["haben","bin","werden"],a:0,why:"beenden सोबत haben."},
{q:"Er wird nach Hause gegangen ___.",options:["sein","haben","werden"],a:0,why:"gehen सोबत sein."},
{q:"Futur II मध्ये werden कुठे येते?",options:["Main clause मध्ये दुसऱ्या position वर","नेहमी शेवटी","नेहमी सुरुवातीला"],a:0,why:"Conjugated werden verb-second position वर येते."},
{q:"Partizip II कुठे येतो?",options:["वाक्याच्या शेवटच्या verb group मध्ये","नेहमी सुरुवातीला","दुसऱ्या position वर"],a:0,why:"Partizip II आणि haben/sein शेवटी येतात."},
{q:"Er wird angekommen sein म्हणजे?",options:["तो बहुतेक पोहोचला असेल","तो पोहोचत आहे","तो पोहोचणार नाही"],a:0,why:"भूतकाळातील घटनेबद्दल अंदाज."},
{q:"vermutlich चा अर्थ?",options:["बहुधा / शक्यतो","नक्कीच","कधीच नाही"],a:0,why:"vermutlich = probably."},
{q:"Bis morgen werde ich alles ___ haben.",options:["erledigt","erledigen","erledige"],a:0,why:"Futur II मध्ये Partizip II: erledigt."},
{q:"Futur II मध्ये haben की sein हे कशावर ठरते?",options:["मुख्य verb च्या auxiliary नियमांवर","फक्त subject च्या gender वर","फक्त वाक्याच्या लांबीवर"],a:0,why:"Verb कोणत्या auxiliary सोबत वापरतात त्यानुसार निवड होते."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B2 lessons 11-15 added successfully.");

const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b2-relative-complex"')) {
  console.log("B2 lessons 6-10 already exist.");
  process.exit(0);
}

const data = [
{
id:"b2-relative-complex",
title:"B2.6 – Komplexe Relativsätze",
intro:"B2 मध्ये relative clauses अधिक complex होतात. Prepositions, was, worüber आणि wer यांचा वापर करून व्यक्ती किंवा वस्तूंबद्दल अचूक माहिती देता येते.",
rules:[
"Relative pronoun चा gender आणि number मुख्य noun वर अवलंबून असतो.",
"Relative clause मधील verb शेवटी येतो.",
"Preposition + relative pronoun वापरतात: mit dem, über die, auf das.",
"Was हे alles, etwas, nichts आणि superlative नंतर वापरता येते.",
"Wer हा अनिश्चित व्यक्तीसाठी वापरला जातो: Wer viel übt, macht Fortschritte.",
"wo(r) + preposition वस्तूंबद्दल प्रश्न किंवा संबंध दाखवते: worüber, womit.",
"Relative pronoun चे case हे relative clause मधील त्याच्या कामावर ठरते.",
"Relative clause comma ने वेगळा केला जातो."
],
examples:[
["Das ist der Kollege, mit dem ich zusammenarbeite.","हा तो सहकारी आहे ज्याच्यासोबत मी काम करतो.","दास इस्त डेर कोलेगे मिट डेम इख त्सुझामेनआर्बाइते"],
["Die Frage, über die wir sprechen, ist wichtig.","ज्या प्रश्नाबद्दल आपण बोलत आहोत तो महत्त्वाचा आहे.","डी फ्रागे यूबर डी वीअर श्प्रेखन इस्त विख्टिश"],
["Alles, was du sagst, ist interessant.","तू जे काही सांगतोस ते मनोरंजक आहे.","आलेस वास डू झाक्स्ट इस्त इंटरेसांट"],
["Das ist das Beste, was ich je erlebt habe.","मी आजपर्यंत अनुभवलेली ही सर्वात चांगली गोष्ट आहे.","दास इस्त दास बेस्टे वास इख ये एरलेप्ट हाबे"],
["Wer regelmäßig trainiert, wird stärker.","जो नियमित सराव करतो तो अधिक मजबूत होतो.","वेअर रेगेलमेसिश ट्रेनिअर्ट वीर्ड श्टेर्कर"],
["Ich weiß nicht, worüber sie sich ärgert.","ती कशाबद्दल रागावली आहे हे मला माहीत नाही.","इख वाइस निश्ट वोऱ्यूबर झी झिश एरगर्ट"],
["Der Mann, dessen Auto gestohlen wurde, ist mein Nachbar.","ज्याची कार चोरीला गेली तो माणूस माझा शेजारी आहे.","डेर मान डेसेन आउटो गेश्टोलन वुर्डे इस्त माइन नाखबार"],
["Die Mitarbeiterin, der ich geholfen habe, bedankt sich.","ज्या महिला कर्मचाऱ्याला मी मदत केली तिने आभार मानले.","डी मिटआर्बायटेरिन देर इख गेहोल्फन हाबे बेडांक्ट झिश"]
],
quiz:[
{q:"Relative clause मधील verb कुठे येतो?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"Relative clause मध्ये conjugated verb शेवटी येतो."},
{q:"Relative pronoun चे gender कशावर ठरते?",options:["मुख्य noun वर","क्रियापदावर","वाक्याच्या लांबीवर"],a:0,why:"Gender आणि number मुख्य noun वर अवलंबून असतात."},
{q:"Alles, ___ du sagst, ist gut.",options:["was","wer","wem"],a:0,why:"Alles नंतर was वापरतात."},
{q:"Wer viel übt, ___ Fortschritte.",options:["macht","machen","machst"],a:0,why:"Wer हा singular अर्थाने वापरला जातो."},
{q:"Preposition + relative pronoun चे उदाहरण?",options:["mit dem","mit wer","mit was der"],a:0,why:"व्यक्तीसाठी mit dem योग्य आहे."},
{q:"Worüber चा अर्थ?",options:["कशाबद्दल","कोणासोबत","कशासाठी"],a:0,why:"worüber = about what."},
{q:"Relative clause कशाने वेगळा करतात?",options:["Comma","Colon","Question mark"],a:0,why:"German मध्ये relative clause आधी comma येतो."},
{q:"Der Mann, ___ Auto gestohlen wurde.",options:["dessen","dem","den"],a:0,why:"मालकी दाखवण्यासाठी dessen."},
{q:"Ich weiß nicht, ___ sie sich ärgert.",options:["worüber","womit","wohin"],a:0,why:"ärgern über etwas; worüber = कशाबद्दल."},
{q:"Relative clause चा उपयोग?",options:["Noun बद्दल अधिक माहिती देण्यासाठी","फक्त आदेश देण्यासाठी","फक्त काळ बदलण्यासाठी"],a:0,why:"Relative clause noun चे वर्णन करतो."}
]
},
{
id:"b2-infinitiv-advanced",
title:"B2.7 – Erweiterte Infinitivkonstruktionen",
intro:"Infinitivkonstruktionen वापरून German मध्ये विचार अधिक compact आणि formal पद्धतीने मांडता येतात. um...zu, ohne...zu आणि anstatt...zu यांचा योग्य वापर महत्त्वाचा आहे.",
rules:[
"um...zu = एखादे काम करण्याच्या उद्देशाने.",
"ohne...zu = एखादी गोष्ट न करता.",
"anstatt...zu = एखादी गोष्ट करण्याऐवजी.",
"zu + Infinitiv मध्ये zu हे infinitive च्या आधी येते.",
"Separable verbs मध्ये zu prefix आणि verb यांच्या मध्ये येते: einzukaufen → einzukaufen.",
"Modal verbs सोबत दुसरा infinitive आल्यास सामान्यतः zu वापरत नाही.",
"Ich hoffe, die Prüfung zu bestehen = मला परीक्षा पास होण्याची आशा आहे.",
"Infinitiv construction चा subject मुख्य वाक्याच्या subject सारखाच असणे सामान्य आहे; subject वेगळा असल्यास dass clause अधिक योग्य असतो."
],
examples:[
["Ich lerne Deutsch, um in Deutschland zu studieren.","जर्मनीमध्ये शिक्षण घेण्यासाठी मी जर्मन शिकतो.","इख लेर्ने डॉइच उम इन डॉइचलांड त्सू श्टुडिअरन"],
["Sie ging, ohne sich zu verabschieden.","निरोप न घेता ती निघून गेली.","झी गिंग ओने झिश त्सू फेरआबशीडन"],
["Anstatt zu lernen, spielte er Videospiele.","अभ्यास करण्याऐवजी तो व्हिडिओ गेम खेळला.","अन्श्टाट त्सू लेर्नन श्पील्टे एअर वीडिओश्पीले"],
["Ich hoffe, bald eine Antwort zu bekommen.","मला लवकर उत्तर मिळण्याची आशा आहे.","इख होफे बाल्ट आयने आंटवोर्ट त्सू बेकॉमन"],
["Er hat vergessen, die Tür abzuschließen.","तो दरवाजाला कुलूप लावायला विसरला.","एअर हाट फेरगेसन डी ट्यूअर आप्त्सुश्लीसन"],
["Sie versucht, ihre Aussprache zu verbessern.","ती तिचे उच्चार सुधारण्याचा प्रयत्न करते.","झी फेरझूख्ट इरे आउसश्प्राखे त्सू फेरबेसर्न"],
["Es ist wichtig, regelmäßig zu üben.","नियमित सराव करणे महत्त्वाचे आहे.","एस इस्त विख्टिश रेगेलमेसिश त्सू यूबन"],
["Er ging, ohne ein Wort zu sagen.","एक शब्दही न बोलता तो निघून गेला.","एअर गिंग ओने आइन वॉर्ट त्सू झागन"]
],
quiz:[
{q:"um...zu कशासाठी वापरतात?",options:["उद्देश दाखवण्यासाठी","विरोध दाखवण्यासाठी","भूतकाळासाठी"],a:0,why:"um...zu = in order to."},
{q:"ohne...zu चा अर्थ?",options:["न करता","करण्यासाठी","केल्यानंतर"],a:0,why:"ohne...zu = without doing."},
{q:"anstatt...zu चा अर्थ?",options:["करण्याऐवजी","करण्यासाठी","कारण"],a:0,why:"anstatt...zu = instead of doing."},
{q:"Ich lerne Deutsch, ___ in Berlin zu arbeiten.",options:["um","ohne","anstatt"],a:0,why:"काम करण्याचा उद्देश आहे."},
{q:"Separable verb einkaufen मध्ये zu कुठे येते?",options:["einzukaufen","zu einkaufen","einkaufen zu"],a:0,why:"Prefix आणि verb मध्ये zu येते."},
{q:"Modal verb सोबत दुसरा infinitive आल्यास?",options:["सामान्यतः zu लागत नाही","नेहमी zu लागते","verb काढून टाकतात"],a:0,why:"उदा. Ich kann schwimmen."},
{q:"Es ist wichtig, Deutsch ___ lernen.",options:["zu","mit","bei"],a:0,why:"zu lernen योग्य आहे."},
{q:"Sie ging, ohne ___ verabschieden.",options:["sich zu","zu sich","sich"],a:0,why:"Reflexive pronoun + zu + infinitive."},
{q:"Anstatt ___, spielte er.",options:["zu lernen","lernen zu","lernt"],a:0,why:"anstatt zu + infinitive."},
{q:"Infinitivkonstruktion चा फायदा?",options:["वाक्य compact बनते","नेहमी प्रश्न बनतो","noun plural होतो"],a:0,why:"विचार कमी शब्दांत मांडता येतो."}
]
},
{
id:"b2-advanced-conjunctions",
title:"B2.8 – Erweiterte Konjunktionen",
intro:"Advanced conjunctions वापरून अट, मर्यादा, विरोध आणि कारण अधिक अचूकपणे सांगता येते. Formal writing आणि discussions मध्ये त्यांचा उपयोग होतो.",
rules:[
"sofern = जर / या अटीवर.",
"falls = जर असे झाले तर; शक्यता असलेली अट.",
"solange = जोपर्यंत.",
"während = जेव्हा किंवा याउलट, context नुसार.",
"wohingegen = याउलट; दोन गोष्टींमधील विरोध.",
"zumal = विशेषतः कारण.",
"so dass / sodass = असा परिणाम की.",
"Subordinate conjunction नंतर conjugated verb शेवटी येतो."
],
examples:[
["Falls du Hilfe brauchst, kannst du mich anrufen.","तुला मदत हवी असल्यास तू मला फोन करू शकतोस.","फाल्स डू हिल्फे ब्राउख्स्ट कांस्ट डू मिख आनरूफन"],
["Solange du übst, wirst du Fortschritte machen.","जोपर्यंत तू सराव करशील तोपर्यंत तुझी प्रगती होईल.","झोलांगे डू यूब्स्ट वीर्स्ट डू फोर्टश्रीटे माखन"],
["Während ich koche, hört mein Bruder Musik.","मी स्वयंपाक करत असताना माझा भाऊ संगीत ऐकतो.","वेरेन्ड इख कोखे ह्योर्ट माइन ब्रूडर मुझीक"],
["Er arbeitet sorgfältig, wohingegen sein Kollege sehr schnell arbeitet.","तो काळजीपूर्वक काम करतो, तर त्याचा सहकारी खूप वेगाने काम करतो.","एअर आर्बायटेट झॉर्गफेल्टिश वोहिंगेगेन झाइन कोलेगे झेअर श्नेल आर्बायटेट"],
["Wir nehmen einen Regenschirm mit, zumal es stark regnet.","आम्ही छत्री घेऊन जातो, विशेषतः कारण जोरात पाऊस पडतो.","वीअर नेमन आयनन रेगेन्शिर्म मिट त्सुमाल एस श्टार्क रेग्नेट"],
["Die Erklärung war so klar, dass alle sie verstanden.","स्पष्टीकरण इतके स्पष्ट होते की सर्वांना ते समजले.","डी एरक्लेअरुंग वार जो क्लार दास आले झी फेरश्टांडन"],
["Sofern alle zustimmen, beginnen wir morgen.","सर्वांनी मान्य केल्यास आपण उद्या सुरुवात करू.","जोफेर्न आले त्सूश्टिमन बेगिनन वीअर मॉर्गन"],
["Er blieb ruhig, obwohl die Situation schwierig war.","परिस्थिती कठीण असूनही तो शांत राहिला.","एअर ब्लाइप रूइश ओबवोल डी झितुआत्सिओन श्वीयरिश वार"]
],
quiz:[
{q:"falls चा अर्थ?",options:["जर असे झाले तर","विशेषतः कारण","जोपर्यंत"],a:0,why:"falls = if / in case."},
{q:"solange चा अर्थ?",options:["जोपर्यंत","याउलट","म्हणून"],a:0,why:"solange = as long as."},
{q:"während कोणता अर्थ देऊ शकतो?",options:["जेव्हा / याउलट","फक्त कारण","फक्त उद्देश"],a:0,why:"Context नुसार while किंवा whereas."},
{q:"wohingegen कशासाठी?",options:["विरोधासाठी","उद्देशासाठी","वेळेसाठी"],a:0,why:"दोन गोष्टींची तुलना किंवा विरोध."},
{q:"zumal चा अर्थ?",options:["विशेषतः कारण","जर","जोपर्यंत"],a:0,why:"कारण अधिक ठळक करतो."},
{q:"sodass चा अर्थ?",options:["असा परिणाम की","करण्याऐवजी","जर"],a:0,why:"Result clause जोडतो."},
{q:"Subordinate conjunction नंतर verb कुठे?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"Subordinate clause मध्ये verb शेवटी."},
{q:"___ du Zeit hast, besuch mich.",options:["Falls","Wohingegen","Zumal"],a:0,why:"Falls = जर वेळ असेल तर."},
{q:"___ ich lerne, hört meine Schwester Musik.",options:["Während","Sodass","Zumal"],a:0,why:"Während = while."},
{q:"Advanced conjunctions कशासाठी?",options:["Complex विचार जोडण्यासाठी","फक्त greetings साठी","फक्त nouns साठी"],a:0,why:"B2 मध्ये विचार अधिक अचूकपणे जोडतात."}
]
},
{
id:"b2-causal-concessive-consecutive",
title:"B2.9 – Kausale, Konzessive & Konsekutive Sätze",
intro:"कारण, विरोध आणि परिणाम दाखवणारी वाक्यरचना B2 मध्ये महत्त्वाची आहे. कारण आणि परिणाम यांमधील फरक समजून घेणे गरजेचे आहे.",
rules:[
"da आणि weil कारण सांगतात; subordinate clause मध्ये verb शेवटी येतो.",
"denn कारण सांगतो; denn नंतर सामान्य word order राहतो.",
"obwohl आणि obgleich विरोध दाखवतात; verb शेवटी येतो.",
"trotzdem आणि dennoch मुख्य वाक्य जोडतात; त्यानंतर verb लगेच येतो.",
"sodass / so ... dass परिणाम दाखवतात.",
"deshalb, daher आणि folglich परिणाम सांगतात; त्यानंतर verb लगेच येतो.",
"wegen + Genitiv कारण दाखवतो.",
"संदर्भानुसार योग्य connector निवडणे महत्त्वाचे आहे."
],
examples:[
["Da ich krank bin, bleibe ich zu Hause.","मी आजारी असल्यामुळे घरी राहतो.","दा इख क्रांक बिन ब्लाइबे इख त्सू हाउझे"],
["Ich bleibe zu Hause, denn ich bin krank.","मी घरी राहतो, कारण मी आजारी आहे.","इख ब्लाइबे त्सू हाउझे डेन इख बिन क्रांक"],
["Obwohl es regnet, gehen wir spazieren.","पाऊस पडत असूनही आम्ही फिरायला जातो.","ओबवोल एस रेग्नेट गेहेन वीअर श्पात्सीरेन"],
["Es regnet stark, trotzdem gehen wir hinaus.","जोरात पाऊस पडतो, तरीही आम्ही बाहेर जातो.","एस रेग्नेट श्टार्क ट्रोट्सडेम गेहेन वीअर हिनाउस"],
["Er sprach so leise, dass niemand ihn hörte.","तो इतक्या हळू आवाजात बोलला की कोणी त्याला ऐकले नाही.","एअर श्प्राख जो लाइझे दास नीमान्ट ईन ह्योर्टे"],
["Sie hat viel geübt, deshalb spricht sie sicherer.","तिने खूप सराव केला, त्यामुळे ती अधिक आत्मविश्वासाने बोलते.","झी हाट फील गेयूब्ट डेसहाल्प श्प्रिख्ट झी झिखरर"],
["Wegen des Staus kamen wir zu spät.","वाहतूक कोंडीमुळे आम्ही उशिरा पोहोचलो.","वेगेन डेस श्टाउस कामेन वीअर त्सू श्पेट"],
["Obgleich die Aufgabe schwierig war, löste er sie.","काम कठीण असूनही त्याने ते सोडवले.","ओबग्लाइख डी आउफगाबे श्वीयरिश वार ल्योज्टे एअर झी"]
],
quiz:[
{q:"da आणि weil काय दाखवतात?",options:["कारण","परिणाम","विरोध"],a:0,why:"दोन्ही causal conjunctions आहेत."},
{q:"denn नंतर word order कसा असतो?",options:["Normal main-clause order","Verb शेवटी","Verb सुरुवातीला"],a:0,why:"denn coordinating conjunction आहे."},
{q:"obwohl चा अर्थ?",options:["जरी","म्हणून","कारण"],a:0,why:"obwohl विरोध दाखवतो."},
{q:"trotzdem नंतर verb कुठे येतो?",options:["लगेच दुसऱ्या स्थानी","शेवटी","सुरुवातीला"],a:0,why:"Trotzdem + verb + subject."},
{q:"sodass काय दाखवतो?",options:["परिणाम","कारण","अट"],a:0,why:"sodass result clause जोडतो."},
{q:"deshalb चा अर्थ?",options:["त्यामुळे","जरी","जोपर्यंत"],a:0,why:"deshalb परिणाम दाखवतो."},
{q:"wegen कोणत्या case सोबत वापरतात?",options:["Genitiv","Nominativ","फक्त Dativ"],a:0,why:"Standard formal German मध्ये wegen + Genitiv."},
{q:"___ ich müde bin, arbeite ich weiter.",options:["Obwohl","Deshalb","Denn"],a:0,why:"जरी थकलो असलो तरी काम करतो."},
{q:"Es gab einen Stau, ___ kamen wir spät.",options:["deshalb","obwohl","weil"],a:0,why:"परिणाम दाखवण्यासाठी deshalb."},
{q:"कारण आणि परिणाम यांत फरक का महत्त्वाचा?",options:["योग्य connector निवडण्यासाठी","plural बनवण्यासाठी","pronunciation बदलण्यासाठी"],a:0,why:"अर्थ स्पष्ट ठेवण्यासाठी."}
]
},
{
id:"b2-modalpartikeln",
title:"B2.10 – Modalpartikeln",
intro:"doch, ja, eben, halt, wohl आणि mal हे छोटे शब्द German बोलणे अधिक natural बनवतात. त्यांचा अर्थ context, आवाज आणि परिस्थितीनुसार बदलतो.",
rules:[
"doch एखाद्या नकाराला विरोध किंवा आठवण करून देण्यासाठी वापरतात.",
"ja आधीच माहीत असलेली किंवा स्पष्ट गोष्ट दाखवू शकतो.",
"eben आणि halt एखादी गोष्ट स्वीकारणे किंवा ती तशीच आहे हे दाखवतात.",
"wohl अंदाज किंवा अनिश्चितता दाखवू शकतो.",
"mal विनंती मृदू किंवा casual बनवू शकतो.",
"Modal particles मुळे वाक्याचा basic अर्थ बदलत नाही; बोलण्याचा tone बदलतो.",
"हे शब्द spoken German मध्ये जास्त वापरले जातात.",
"योग्य अर्थ समजण्यासाठी पूर्ण context ऐकणे आवश्यक आहे."
],
examples:[
["Komm doch mit!","अरे, तूही सोबत चल ना!","कॉम दोख मिट"],
["Das weißt du ja schon.","हे तुला आधीपासूनच माहीत आहे.","दास वाइस्ट डू या शोन"],
["So ist das eben.","हे असंच आहे.","जो इस्त दास एबन"],
["Dann machen wir es halt morgen.","मग आपण ते उद्या करूया.","दान माखन वीअर एस हाल्ट मॉर्गन"],
["Er ist wohl noch unterwegs.","बहुतेक तो अजून रस्त्यात आहे.","एअर इस्त वोल नोख उन्टरवेग्स"],
["Schau mal, wie schön das ist!","जरा बघ, हे किती सुंदर आहे!","शाउ माल वी शोन दास इस्त"],
["Kannst du mir mal helfen?","तू मला जरा मदत करू शकशील का?","कांस्ट डू मीर माल हेल्फन"],
["Das ist doch unglaublich!","अरे, हे तर अविश्वसनीय आहे!","दास इस्त दोख उनग्लाउप्लिश"]
],
quiz:[
{q:"doch कोणता भाव दाखवू शकतो?",options:["विरोध किंवा आठवण","फक्त भविष्य","फक्त कारण"],a:0,why:"doch नकाराला विरोध किंवा जोर देऊ शकतो."},
{q:"ja modal particle म्हणून काय दाखवू शकतो?",options:["आधीच माहीत असलेली गोष्ट","भविष्यकाळ","plural"],a:0,why:"ja common knowledge दाखवू शकतो."},
{q:"eben आणि halt साधारण काय दाखवतात?",options:["स्वीकार किंवा परिस्थिती तशीच आहे","प्रश्न","आज्ञा"],a:0,why:"एखादी गोष्ट स्वीकारण्याचा tone."},
{q:"wohl चा modal अर्थ?",options:["बहुतेक / अंदाज","नक्कीच","कधीच नाही"],a:0,why:"wohl uncertainty किंवा assumption दाखवतो."},
{q:"mal विनंतीला कसे बनवू शकतो?",options:["अधिक मृदू आणि casual","अधिक कठोर","भूतकाळात"],a:0,why:"Kannst du mir mal helfen? ही मृदू विनंती आहे."},
{q:"Modalpartikeln कुठे जास्त वापरतात?",options:["Spoken German","फक्त गणितात","फक्त नामांमध्ये"],a:0,why:"बोलण्यात tone natural करण्यासाठी."},
{q:"Komm doch mit! चा भाव?",options:["सोबत ये ना!","कधीही येऊ नको","तू आला होतास"],a:0,why:"doch invitation ला जोर देतो."},
{q:"Das weißt du ja schon म्हणजे?",options:["हे तुला आधीच माहीत आहे","तुला काहीच माहीत नाही","तू उद्या शिकशील"],a:0,why:"ja आधीच माहीत असलेली गोष्ट दाखवतो."},
{q:"Er ist wohl unterwegs म्हणजे?",options:["बहुतेक तो रस्त्यात आहे","तो नक्की घरी आहे","तो कधीच जाणार नाही"],a:0,why:"wohl अंदाज दाखवतो."},
{q:"Modal particles चा अर्थ कशावर अवलंबून असतो?",options:["Context आणि tone","फक्त spelling","फक्त noun gender"],a:0,why:"परिस्थिती आणि बोलण्याचा tone महत्त्वाचा आहे."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B2 lessons 6-10 added successfully.");

const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");

const marker = '\n];\n\nexport default function Grammar()';
if (!s.includes(marker)) {
  console.log("Insertion point not found. No changes made.");
  process.exit(1);
}
if (s.includes('id: "a2-modal-past"')) {
  console.log("Lessons 6-10 already exist.");
  process.exit(0);
}

const data = [
{
id:"a2-modal-past",
title:"A2.6 – Modal Verbs im Präteritum",
intro:"Modal verbs चा भूतकाळ सांगण्यासाठी Präteritum रूप वापरतात. बोलण्यात आणि लिखाणात ही रूपे महत्त्वाची आहेत.",
rules:[
"können → konnte = शकत होतो",
"müssen → musste = करणे आवश्यक होते",
"wollen → wollte = इच्छा होती",
"dürfen → durfte = परवानगी होती",
"sollen → sollte = करायला हवे होते",
"mögen → mochte = आवडत होते",
"Modal verb conjugate होतो आणि मुख्य infinitive शेवटी येतो.",
"ich konnte, du konntest, er konnte, wir konnten, ihr konntet, sie konnten."
],
examples:[
["Ich konnte gestern nicht kommen.","मी काल येऊ शकलो नाही.","इख कॉन्टे गेस्टर्न निश्ट कोमेन"],
["Wir mussten früh aufstehen.","आम्हाला लवकर उठावे लागले.","वीअर मुस्तेन फ्र्यू आउफश्टेएन"],
["Sie wollte Ärztin werden.","तिला डॉक्टर व्हायचे होते.","झी व्होल्टे एअर्ट्स्टिन वेअर्डन"],
["Durftest du länger bleiben?","तुला जास्त वेळ थांबण्याची परवानगी होती का?","डूर्फ्टेस्ट डू लेंगर ब्लायबेन"],
["Er sollte mehr Wasser trinken.","त्याने जास्त पाणी प्यायला हवे होते.","एअर झोल्टे मेअर वासर ट्रिंकेन"],
["Ich mochte als Kind Schokolade.","लहानपणी मला चॉकलेट आवडायचे.","इख मॉक्टे आल्स किंट शोकलाडे"],
["Konntet ihr die Aufgabe lösen?","तुम्ही प्रश्न सोडवू शकलात का?","कॉंटेट ईअर डी आउफगाबे लोझन"],
["Meine Schwester musste arbeiten.","माझ्या बहिणीला काम करावे लागले.","मायने श्वेस्टर मुस्ते आर्बायटन"]
],
quiz:[
{q:"Können चे Präteritum?",options:["konnte","gekonnt","könnte"],a:0,why:"Können → konnte."},
{q:"Müssen चे Präteritum?",options:["musste","gemusst","müsste"],a:0,why:"Müssen → musste."},
{q:"Ich ___ gestern lernen.",options:["musste","müssen","gemusst"],a:0,why:"Ich सोबत musste."},
{q:"Wollen चे रूप?",options:["wollte","gewollt","willte"],a:0,why:"Wollen → wollte."},
{q:"Durfte म्हणजे काय?",options:["परवानगी होती","शक्य होते","आवडले"],a:0,why:"Durfte म्हणजे was allowed."},
{q:"Modal verb सोबत मुख्य verb कुठे?",options:["शेवटी infinitive","सुरुवातीला","काढून टाकतात"],a:0,why:"मुख्य infinitive शेवटी येतो."},
{q:"Wir ___ früh gehen.",options:["konnten","konnte","könnt"],a:0,why:"Wir सोबत konnten."},
{q:"Sollte म्हणजे काय?",options:["करायला हवे होते","केले आहे","करणार आहे"],a:0,why:"Sollte हे sollen चे past रूप."},
{q:"Ich mochte Tee म्हणजे?",options:["मला चहा आवडायचा","मला चहा हवा आहे","मी चहा बनवला"],a:0,why:"Mochte = आवडत होते."},
{q:"Du ___ nicht rauchen.",options:["durftest","durfte","dürfen"],a:0,why:"Du सोबत durftest."}
]
},
{
id:"a2-reflexive-advanced",
title:"A2.7 – Reflexive Verben Advanced",
intro:"Reflexive verbs मध्ये कृती पुन्हा subject कडेच परत येते. दैनंदिन दिनक्रम, भावना आणि वैयक्तिक कृती सांगताना त्यांचा वापर होतो.",
rules:[
"Reflexive pronouns: mich, dich, sich, uns, euch, sich.",
"Ich wasche mich = मी स्वतःला धुतो.",
"Du wäschst dich = तू स्वतःला धुतोस.",
"Sie interessiert sich für Musik = तिला संगीतामध्ये रस आहे.",
"काही verbs सोबत Akkusativ reflexive pronoun वापरतात.",
"शरीराचा भाग object असेल तर Dativ pronoun वापरता येतो: Ich wasche mir die Hände.",
"Reflexive pronoun साधारण conjugated verb नंतर येतो."
],
examples:[
["Ich interessiere mich für Deutsch.","मला जर्मनमध्ये रस आहे.","इख इंटरेसिरे मिष फ्युअर डॉइच"],
["Du erinnerst dich an den Urlaub.","तुला सुट्टीची आठवण येते.","डू एरिनरस्ट डिष आन डेन ऊरलाउब"],
["Er freut sich auf das Wochenende.","तो weekend ची आतुरतेने वाट पाहतो.","एअर फ्रॉइट ज़िष आउफ दास वोखनएंडे"],
["Wir treffen uns um acht Uhr.","आम्ही आठ वाजता भेटतो.","वीअर ट्रेफेन उन्स उम आख्ट ऊअर"],
["Sie fühlt sich heute müde.","तिला आज थकल्यासारखे वाटते.","झी फ्यूल्ट ज़िष हॉयटे म्यूडे"],
["Ich wasche mir die Hände.","मी माझे हात धुतो.","इख वाशे मीर डी हेंडे"],
["Ihr müsst euch beeilen.","तुम्हाला घाई करावी लागेल.","ईअर म्यूस्ट ओयख बेआयलेन"],
["Er kann sich gut konzentrieren.","तो चांगले लक्ष केंद्रित करू शकतो.","एअर कान ज़िष गूट कॉन्सेंट्रिरेन"]
],
quiz:[
{q:"Ich wasche ___.",options:["mich","dich","sich"],a:0,why:"Ich सोबत mich."},
{q:"Du erinnerst ___ .",options:["mich","dich","uns"],a:1,why:"Du सोबत dich."},
{q:"Wir treffen ___.",options:["euch","uns","sich"],a:1,why:"Wir सोबत uns."},
{q:"Er freut ___ .",options:["sich","mich","dich"],a:0,why:"Er सोबत sich."},
{q:"Ich wasche ___ die Hände.",options:["mir","mich","mein"],a:0,why:"शरीराचा भाग object असल्याने Dativ mir."},
{q:"Reflexive verb मध्ये काय असते?",options:["Reflexive pronoun","फक्त adjective","फक्त article"],a:0,why:"Reflexive pronoun वापरतात."},
{q:"Euch कोणासोबत वापरतात?",options:["ihr","ich","er"],a:0,why:"Ihr सोबत euch."},
{q:"Sie interessiert sich ___ Musik.",options:["für","mit","bei"],a:0,why:"Sich interessieren für."},
{q:"Mich कोणासोबत वापरतात?",options:["ich","du","wir"],a:0,why:"Ich सोबत mich."},
{q:"Beeilen म्हणजे काय?",options:["घाई करणे","वाचणे","झोपणे"],a:0,why:"Sich beeilen म्हणजे घाई करणे."}
]
},
{
id:"a2-relative-clauses",
title:"A2.8 – Relativsätze",
intro:"Relative clauses एखाद्या व्यक्ती किंवा वस्तूबद्दल अधिक माहिती देतात. Relative pronoun चा वापर करून दोन वाक्ये जोडता येतात.",
rules:[
"Der Mann, der dort steht, ist mein Vater.",
"Relative pronoun चे gender आणि number आधीच्या noun वर अवलंबून असतात.",
"Relative clause मध्ये conjugated verb शेवटी जातो.",
"Nominativ: der, die, das, die.",
"Akkusativ: den, die, das, die.",
"Dativ: dem, der, dem, denen.",
"Comma वापरून relative clause वेगळा दाखवतात."
],
examples:[
["Das ist der Mann, der hier arbeitet.","हा तो पुरुष आहे जो इथे काम करतो.","दास इस्त डेर मान डेर हीअर आर्बायटेट"],
["Die Frau, die Deutsch spricht, ist nett.","जर्मन बोलणारी स्त्री प्रेमळ आहे.","डी फ्राऊ डी डॉइच श्प्रिश्ट इस्त नेट"],
["Das Kind, das dort spielt, ist mein Bruder.","तिथे खेळणारे मूल माझा भाऊ आहे.","दास किंट दास डॉर्ट श्पील्ट इस्त माइन ब्रूडर"],
["Ich kenne den Mann, den du suchst.","तू शोधत असलेल्या पुरुषाला मी ओळखतो.","इख केने डेन मान डेन डू झूख्स्ट"],
["Das ist die Lehrerin, der ich danke.","ही ती शिक्षिका आहे जिचे मी आभार मानतो.","दास इस्त डी लेअररीन देर इख डांके"],
["Das Buch, das ich lese, ist interessant.","मी वाचत असलेले पुस्तक मनोरंजक आहे.","दास बूख दास इख लेझे इस्त इंटरेसांट"],
["Die Leute, die hier wohnen, sind freundlich.","इथे राहणारे लोक मैत्रीपूर्ण आहेत.","डी लॉयटे डी हीअर वोनेन झिंट फ्रॉइंटलिश"],
["Der Freund, mit dem ich lerne, ist fleißig.","ज्या मित्रासोबत मी शिकतो तो मेहनती आहे.","डेर फ्रॉइंट मिट डेम इख लेअर्ने इस्त फ्लायसिश"]
],
quiz:[
{q:"Relative clause मध्ये verb कुठे?",options:["शेवटी","पहिल्या स्थानी","दुसऱ्या स्थानी"],a:0,why:"Relative clause मध्ये verb शेवटी येतो."},
{q:"Der Mann, ___ hier wohnt.",options:["der","den","dem"],a:0,why:"Der Mann हा Nominativ masculine आहे."},
{q:"Die Frau, ___ ich sehe.",options:["die","der","den"],a:0,why:"Akkusativ feminine मध्ये die."},
{q:"Das Kind, ___ dort spielt.",options:["das","dem","den"],a:0,why:"Neuter Nominativ मध्ये das."},
{q:"Relative clause आधी कोणते चिन्ह?",options:[",","?","!"],a:0,why:"Comma वापरतात."},
{q:"Akkusativ masculine relative pronoun?",options:["den","dem","der"],a:0,why:"Akkusativ masculine = den."},
{q:"Dativ masculine relative pronoun?",options:["dem","den","das"],a:0,why:"Dativ masculine = dem."},
{q:"Relative pronoun कशावर अवलंबून असतो?",options:["Gender, number आणि case","फक्त वेळ","फक्त व्यक्तीचे नाव"],a:0,why:"Noun आणि clause मधील grammatical role महत्त्वाचा."},
{q:"Das Buch, ___ ich lese.",options:["das","dem","der"],a:0,why:"Buch हे Akkusativ neuter आहे."},
{q:"Relative clause काय करतो?",options:["अधिक माहिती देतो","भविष्य दाखवतो","आज्ञा देतो"],a:0,why:"तो noun बद्दल माहिती वाढवतो."}
]
},
{
id:"a2-subordinate-clauses",
title:"A2.9 – Nebensätze",
intro:"Subordinate clause मुख्य वाक्यावर अवलंबून असतो. weil, dass, wenn सारख्या शब्दांनंतर verb शेवटी जातो.",
rules:[
"Nebensatz मध्ये conjugated verb शेवटी येतो.",
"weil = कारण / कारण की.",
"dass = की.",
"wenn = जेव्हा / जर.",
"मुख्य वाक्य आधी किंवा subordinate clause आधी येऊ शकते.",
"Subordinate clause आधी आल्यास मुख्य वाक्यात verb लगेच पुढे येतो.",
"उदा. Weil ich krank bin, bleibe ich zu Hause."
],
examples:[
["Ich bleibe zu Hause, weil ich krank bin.","मी घरी राहतो कारण मी आजारी आहे.","इख ब्लायबे त्सू हाउझे वाइल इख क्रांक बिन"],
["Ich weiß, dass du Deutsch lernst.","मला माहीत आहे की तू जर्मन शिकतोस.","इख वाइस दास डू डॉइच लेअर्न्स्ट"],
["Wenn ich Zeit habe, lese ich.","माझ्याकडे वेळ असेल तेव्हा मी वाचतो.","वेन इख त्साइट हाबे लेझे इख"],
["Sie sagt, dass sie müde ist.","ती सांगते की ती थकली आहे.","झी झाक्ट दास झी म्यूडे इस्त"],
["Er lernt viel, weil er eine Prüfung hat.","त्याची परीक्षा असल्यामुळे तो खूप अभ्यास करतो.","एअर लेअर्न्ट फील वाइल एअर आयने प्र्यूफुंग हाट"],
["Wenn es regnet, bleiben wir drinnen.","पाऊस पडल्यास आम्ही आत राहतो.","वेन एस रेग्नेट ब्लायबेन वीअर ड्रिनेन"],
["Ich hoffe, dass du kommst.","तू येशील अशी मला आशा आहे.","इख होफे दास डू कोम्स्ट"],
["Weil der Zug spät ist, warten wir.","ट्रेन उशिरा असल्यामुळे आम्ही थांबतो.","वाइल डेर त्सूक श्पेट इस्त वार्टेन वीअर"]
],
quiz:[
{q:"Nebensatz मध्ये verb कुठे?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"Subordinate clause मध्ये verb शेवटी."},
{q:"Weil म्हणजे?",options:["कारण","पण","आणि"],a:0,why:"Weil = because."},
{q:"Dass म्हणजे?",options:["की","कधी","कुठे"],a:0,why:"Dass = that."},
{q:"Wenn म्हणजे?",options:["जेव्हा / जर","म्हणून","तरी"],a:0,why:"Wenn = when/if."},
{q:"Ich weiß, dass du ___ .",options:["kommst","du kommst","kommen"],a:0,why:"Conjugated verb clause च्या शेवटी."},
{q:"Weil ich krank ___ .",options:["bin","ich bin","sein"],a:0,why:"Bin शेवटी."},
{q:"Subordinate clause आधी आल्यास main clause मध्ये काय?",options:["Verb लगेच subject आधी","Verb शेवटी","Verb नाही"],a:0,why:"Weil ich krank bin, bleibe ich..."},
{q:"Ich bleibe hier, weil ich Zeit ___.",options:["habe","ich habe","haben"],a:0,why:"Habe clause च्या शेवटी."},
{q:"Dass clause कशासाठी?",options:["विचार/माहिती जोडण्यासाठी","आज्ञा देण्यासाठी","तुलना करण्यासाठी"],a:0,why:"Dass clause content सांगतो."},
{q:"Weil, dass, wenn हे काय आहेत?",options:["Subordinating conjunctions","Articles","Pronouns"],a:0,why:"हे subordinate clause सुरू करतात."}
]
},
{
id:"a2-weil-dass-wenn",
title:"A2.10 – Weil, Dass und Wenn",
intro:"हे तीन conjunctions जर्मन संभाषणात खूप महत्त्वाचे आहेत. त्यांचा अर्थ आणि verb position वेगळ्या उदाहरणांतून समजून घ्या.",
rules:[
"WEIL कारण सांगतो: Ich lerne, weil ich eine Prüfung habe.",
"DASS एखादा विचार किंवा माहिती जोडतो: Ich glaube, dass er kommt.",
"WENN वेळ किंवा अट सांगतो: Wenn ich Zeit habe, komme ich.",
"या तिन्ही शब्दांनंतरच्या clause मध्ये verb शेवटी जातो.",
"Wenn clause सुरुवातीला आल्यास main clause मध्ये verb subject च्या आधी येतो.",
"Weil आणि denn दोन्ही कारण दाखवतात; पण denn नंतर सामान्य word order राहतो.",
"Dass आणि das वेगळे आहेत: dass conjunction, das article/pronoun."
],
examples:[
["Ich lerne Deutsch, weil ich in Deutschland studieren möchte.","मी जर्मनीमध्ये शिकू इच्छितो म्हणून जर्मन शिकतो.","इख लेअर्ने डॉइच वाइल इख इन डॉइचलांट श्टुडिरेन म्योक्टे"],
["Ich denke, dass Deutsch interessant ist.","मला वाटते की जर्मन मनोरंजक आहे.","इख डेंके दास डॉइच इंटरेसांट इस्त"],
["Wenn ich frei bin, besuche ich dich.","मी मोकळा असेन तेव्हा तुला भेटेन.","वेन इख फ्राय बिन बेझूखे इख डिष"],
["Sie bleibt zu Hause, weil sie arbeitet.","ती घरी राहते कारण ती काम करते.","झी ब्लायप्ट त्सू हाउझे वाइल झी आर्बायटेट"],
["Er sagt, dass er morgen kommt.","तो सांगतो की तो उद्या येईल.","एअर झाक्ट दास एअर मॉर्गन कॉम्ट"],
["Wenn du übst, wirst du besser.","तू सराव केलास तर अधिक चांगला होशील.","वेन डू यूप्स्ट विर्स्ट डू बेसर"],
["Ich bin froh, dass du hier bist.","तू इथे आहेस याचा मला आनंद आहे.","इख बिन फ्रॉ दास डू हीअर बिस्ट"],
["Weil der Bus nicht kommt, nehme ich ein Taxi.","बस येत नसल्यामुळे मी टॅक्सी घेतो.","वाइल डेर बुस निश्ट कॉम्ट नेमे इख आइन टॅक्सी"]
],
quiz:[
{q:"कारण दाखवणारा शब्द?",options:["weil","dass","wenn"],a:0,why:"Weil = because."},
{q:"माहिती/विचार जोडणारा शब्द?",options:["dass","wenn","weil"],a:0,why:"Dass = that."},
{q:"अट किंवा वेळ दाखवणारा शब्द?",options:["wenn","dass","weil"],a:0,why:"Wenn = if/when."},
{q:"Weil clause मध्ये verb कुठे?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"Subordinate clause verb शेवटी."},
{q:"Ich glaube, dass er ___ .",options:["kommt","er kommt","kommen"],a:0,why:"Kommt शेवटी."},
{q:"Wenn ich Zeit habe, ___ ich dich.",options:["besuche","ich besuche","besuchen"],a:0,why:"Main clause मध्ये verb आधी येतो."},
{q:"Dass आणि das यातील योग्य विधान?",options:["दोन्ही वेगळे आहेत","दोन्ही नेहमी सारखे","दोन्ही verbs आहेत"],a:0,why:"Dass conjunction; das article/pronoun."},
{q:"Denn नंतर word order कसा?",options:["सामान्य main clause","verb शेवटी","verb नाही"],a:0,why:"Denn subordinating conjunction नाही."},
{q:"Ich bleibe, weil ich müde ___.",options:["bin","ich bin","sein"],a:0,why:"Bin शेवटी."},
{q:"Wenn es kalt ist, ___ wir zu Hause.",options:["bleiben","wir bleiben","bleibt"],a:0,why:"Main clause मध्ये bleiben आधी."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("A2 lessons 6-10 added.");

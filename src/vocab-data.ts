export type Word = {
  german: string;
  pronunciation: string;
  marathi: string;
  example?: string;
};

export type Topic = {
  id: string;
  title: string;
  germanTitle: string;
  description: string;
  words: Word[];
};

const word = (german: string, pronunciation: string, marathi: string, example?: string): Word => ({ german, pronunciation, marathi, ...(example ? { example } : {}) });
const topic = (id: string, title: string, germanTitle: string, description: string, words: Word[]): Topic => ({ id, title, germanTitle, description, words });

export const vocabularyTopics: Topic[] = [
  topic("days", "Days of the Week", "Wochentage", "आठवड्यातील सात दिवस", [
    word("Montag", "मोन-टाक", "सोमवार", "Am Montag lerne ich Deutsch."),
    word("Dienstag", "डीन्स-टाक", "मंगळवार"), word("Mittwoch", "मिट-वॉख", "बुधवार"),
    word("Donnerstag", "डोनर्स-टाक", "गुरुवार"), word("Freitag", "फ्राय-टाक", "शुक्रवार"),
    word("Samstag", "झाम्स-टाक", "शनिवार"), word("Sonntag", "झोन-टाक", "रविवार")
  ]),
  topic("months", "Months", "Monate", "वर्षातील बारा महिने", [
    word("Januar", "यानुआर", "जानेवारी"), word("Februar", "फेब्रुआर", "फेब्रुवारी"),
    word("März", "मेर्त्स", "मार्च"), word("April", "आप्रिल", "एप्रिल"),
    word("Mai", "माय", "मे"), word("Juni", "यूनी", "जून"), word("Juli", "यूली", "जुलै"),
    word("August", "आऊगुस्ट", "ऑगस्ट"), word("September", "झेप्टेंबर", "सप्टेंबर"),
    word("Oktober", "ऑक्टोबर", "ऑक्टोबर"), word("November", "नोव्हेंबर", "नोव्हेंबर"),
    word("Dezember", "डे-त्सेंबर", "डिसेंबर")
  ]),
  topic("seasons", "Seasons & Weather", "Jahreszeiten und Wetter", "ऋतू आणि हवामान", [
    word("der Frühling", "फ्र्यू-लिंग", "वसंत ऋतू"), word("der Sommer", "झोमर", "उन्हाळा"),
    word("der Herbst", "हेरप्स्ट", "शरद ऋतू"), word("der Winter", "विंटर", "हिवाळा"),
    word("das Wetter", "वेटर", "हवामान"), word("die Sonne", "झोने", "सूर्य"),
    word("der Regen", "रेगन", "पाऊस"), word("der Schnee", "श्ने", "बर्फ"),
    word("der Wind", "विंट", "वारा"), word("die Wolke", "व्होल्के", "ढग"),
    word("heiß", "हाइस", "गरम"), word("kalt", "काल्ट", "थंड"),
    word("sonnig", "झोनिक", "उन्हाळी / सूर्यप्रकाशित"), word("bewölkt", "बेवेल्क्ट", "ढगाळ")
  ]),
  topic("numbers", "Numbers", "Zahlen", "मोजणी, संख्या आणि उपयोगी आकडे", [
    ...["null|नुल|शून्य","eins|आइन्स|एक","zwei|त्स्वाय|दोन","drei|ड्राय|तीन","vier|फीअर|चार","fünf|फ्यूनफ|पाच","sechs|झेक्स|सहा","sieben|झीबन|सात","acht|आख्ट|आठ","neun|नॉयन|नऊ","zehn|त्सेन|दहा","elf|एल्फ|अकरा","zwölf|त्स्वेल्फ|बारा","dreizehn|ड्राय-त्सेन|तेरा","vierzehn|फीअर-त्सेन|चौदा","fünfzehn|फ्यूनफ-त्सेन|पंधरा","sechzehn|झेख-त्सेन|सोळा","siebzehn|झीप-त्सेन|सतरा","achtzehn|आख्ट-त्सेन|अठरा","neunzehn|नॉयन-त्सेन|एकोणीस","zwanzig|त्स्वान-त्सिक|वीस","dreißig|ड्राय-सिक|तीस","vierzig|फीअर-त्सिक|चाळीस","fünfzig|फ्यूनफ-त्सिक|पन्नास","sechzig|झेख-त्सिक|साठ","siebzig|झीप-त्सिक|सत्तर","achtzig|आख्ट-त्सिक|ऐंशी","neunzig|नॉयन-त्सिक|नव्वद","hundert|हुंडर्ट|शंभर","tausend|ताऊझंट|हजार","eine Million|आयने मिल्योन|दहा लाख"].map(x => { const [g,p,m] = x.split("|"); return word(g,p,m); })
  ]),
  topic("family", "Family Members", "Familie", "कुटुंबातील नाती", [
    word("die Familie", "दी फामिलिये", "कुटुंब"), word("die Mutter", "दी मुटर", "आई"),
    word("der Vater", "डेर फाटर", "वडील"), word("die Eltern", "दी एल्टर्न", "आई-वडील"),
    word("der Bruder", "डेर ब्रूडर", "भाऊ"), word("die Schwester", "दी श्वेस्टर", "बहीण"),
    word("der Sohn", "डेर झोन", "मुलगा"), word("die Tochter", "दी टॉख्टर", "मुलगी"),
    word("der Großvater", "डेर ग्रोसफाटर", "आजोबा"), word("die Großmutter", "दी ग्रोसमुटर", "आजी"),
    word("der Onkel", "डेर ओन्केल", "काका / मामा"), word("die Tante", "दी टांटे", "काकू / मावशी"),
    word("der Cousin", "डेर कुज़ॅं", "चुलत / मामे भाऊ"), word("die Cousine", "दी कुज़ीने", "चुलत / मामे बहीण"),
    word("das Kind", "दास किंट", "मूल"), word("die Geschwister", "दी गेश्विस्टर", "भावंडे")
  ]),
  topic("colors", "Colours", "Farben", "रंगांची नावे", [
    word("rot", "रोट", "लाल"), word("blau", "ब्लाऊ", "निळा"), word("grün", "ग्र्यून", "हिरवा"),
    word("gelb", "गेल्प", "पिवळा"), word("schwarz", "श्वार्त्स", "काळा"), word("weiß", "वाइस", "पांढरा"),
    word("orange", "ओरांझे", "नारिंगी"), word("lila", "लीला", "जांभळा"), word("braun", "ब्राऊन", "तपकिरी"),
    word("grau", "ग्राऊ", "करडा"), word("rosa", "रोझा", "गुलाबी")
  ]),
  topic("fruits", "Fruits", "Obst", "फळांची नावे", [
    word("der Apfel", "डेर आप्फेल", "सफरचंद"), word("die Banane", "दी बानाने", "केळे"),
    word("die Mango", "दी मॅंगो", "आंबा"), word("die Orange", "दी ओरांझे", "संत्रे"),
    word("die Traube", "दी ट्राऊबे", "द्राक्षे"), word("die Wassermelone", "दी वासरमेलोने", "कलिंगड"),
    word("die Ananas", "दी आनानास", "अननस"), word("die Erdbeere", "दी एर्टबेरे", "स्ट्रॉबेरी"),
    word("die Guave", "दी गुआवे", "पेरू"), word("die Zitrone", "दी त्सिट्रोने", "लिंबू"),
    word("die Papaya", "दी पपाया", "पपई"), word("der Granatapfel", "डेर ग्रानाटआप्फेल", "डाळिंब"),
    word("die Kokosnuss", "दी कोकोस-नुस", "नारळ"), word("die Birne", "दी बिर्ने", "नाशपती")
  ]),
  topic("vegetables", "Vegetables", "Gemüse", "भाज्यांची नावे", [
    word("die Kartoffel", "दी कार्टोफेल", "बटाटा"), word("die Tomate", "दी टोमाटे", "टोमॅटो"),
    word("die Zwiebel", "दी त्स्वीबेल", "कांदा"), word("die Karotte", "दी कारोते", "गाजर"),
    word("die Gurke", "दी गुर्के", "काकडी"), word("der Kohl", "डेर कोल", "कोबी"),
    word("der Spinat", "डेर श्पिनाट", "पालक"), word("die Erbse", "दी एर्ब्झे", "वाटाणा"),
    word("die Aubergine", "दी आउबेर्गीने", "वांगे"), word("der Knoblauch", "डेर नॉब्लाऊख", "लसूण"),
    word("der Ingwer", "डेर इंग्वेर", "आले"), word("der Blumenkohl", "डेर ब्लूमेनकोल", "फुलकोबी"),
    word("die Paprika", "दी पाप्रिका", "ढोबळी मिरची"), word("der Kürbis", "डेर क्यूरबिस", "भोपळा")
  ]),
  topic("animals", "Animals & Birds", "Tiere und Vögel", "प्राणी आणि पक्षी", [
    word("der Hund", "डेर हुंट", "कुत्रा"), word("die Katze", "दी कात्से", "मांजर"),
    word("die Kuh", "दी कू", "गाय"), word("der Büffel", "डेर ब्युफेल", "म्हैस"),
    word("das Pferd", "दास फेअर्ट", "घोडा"), word("der Elefant", "डेर एलिफांट", "हत्ती"),
    word("der Löwe", "डेर लोवे", "सिंह"), word("der Tiger", "डेर टीगर", "वाघ"),
    word("der Affe", "डेर आफे", "माकड"), word("der Bär", "डेर बेअर", "अस्वल"),
    word("der Vogel", "डेर फोगेल", "पक्षी"), word("der Papagei", "डेर पापागाय", "पोपट"),
    word("die Krähe", "दी क्रेहे", "कावळा"), word("der Pfau", "डेर फाऊ", "मोर"),
    word("der Fisch", "डेर फिश", "मासा"), word("der Schmetterling", "डेर श्मेटरलिंग", "फुलपाखरू")
  ]),
  topic("body", "Body Parts", "Körperteile", "शरीराच्या अवयवांची नावे", [
    word("der Kopf", "डेर कॉप्फ", "डोके"), word("das Haar", "दास हार", "केस"),
    word("das Gesicht", "दास गेझिख्ट", "चेहरा"), word("das Auge", "दास आउगे", "डोळा"),
    word("das Ohr", "दास ओर", "कान"), word("die Nase", "दी नाझे", "नाक"),
    word("der Mund", "डेर मुंट", "तोंड"), word("der Zahn", "डेर त्सान", "दात"),
    word("der Hals", "डेर हाल्स", "मान"), word("die Schulter", "दी शुल्टर", "खांदा"),
    word("der Arm", "डेर आर्म", "हात"), word("die Hand", "दी हांट", "हाताचा पंजा"),
    word("der Finger", "डेर फिंगर", "बोट"), word("der Bauch", "डेर बाऊख", "पोट"),
    word("das Bein", "दास बायन", "पाय"), word("der Fuß", "डेर फूस", "पाऊल")
  ]),
  topic("food", "Food & Drinks", "Essen und Getränke", "खाणे आणि पेये", [
    word("das Brot", "दास ब्रोत", "पाव / ब्रेड"), word("der Reis", "डेर राइस", "भात / तांदूळ"),
    word("die Milch", "दी मिल्ख", "दूध"), word("das Wasser", "दास वासर", "पाणी"),
    word("der Tee", "डेर टे", "चहा"), word("der Kaffee", "डेर काफे", "कॉफी"),
    word("der Saft", "डेर झाफ्ट", "रस"), word("das Ei", "दास आय", "अंडे"),
    word("der Käse", "डेर केझे", "चीज"), word("das Fleisch", "दास फ्लाइश", "मांस"),
    word("das Gemüse", "दास गेम्यूझे", "भाजी"), word("die Suppe", "दी झुपे", "सूप"),
    word("der Zucker", "डेर त्सुकर", "साखर"), word("das Salz", "दास साल्त्स", "मीठ"),
    word("der Hunger", "डेर हुंगर", "भूक"), word("der Durst", "डेर दुर्स्ट", "तहान")
  ]),
  topic("clothes", "Clothes", "Kleidung", "कपड्यांची नावे", [
    word("das Hemd", "दास हेम्ट", "शर्ट"), word("das T-Shirt", "दास टी-शर्ट", "टी-शर्ट"),
    word("die Hose", "दी होझे", "पँट"), word("das Kleid", "दास क्लाइट", "ड्रेस"),
    word("der Rock", "डेर रॉक", "स्कर्ट"), word("die Jacke", "दी याके", "जॅकेट"),
    word("der Mantel", "डेर मांटल", "कोट"), word("der Schuh", "डेर शू", "बूट / जोडा"),
    word("die Socke", "दी झोके", "मोजा"), word("die Mütze", "दी म्युत्से", "टोपी"),
    word("der Gürtel", "डेर ग्युर्टेल", "पट्टा"), word("das Kleidungsstück", "दास क्लायडुंग्सश्ट्यूक", "कपड्याचा एक भाग")
  ]),
  topic("home", "Home & Furniture", "Haus und Möbel", "घर आणि फर्निचर", [
    word("das Haus", "दास हाऊस", "घर"), word("die Wohnung", "दी वोनुंग", "फ्लॅट / घर"),
    word("das Zimmer", "दास त्सिमर", "खोली"), word("die Küche", "दी क्युशे", "स्वयंपाकघर"),
    word("das Bad", "दास बात", "बाथरूम"), word("die Tür", "दी ट्यूर", "दरवाजा"),
    word("das Fenster", "दास फेनस्टर", "खिडकी"), word("der Tisch", "डेर टिश", "टेबल"),
    word("der Stuhl", "डेर श्टूल", "खुर्ची"), word("das Bett", "दास बेट", "बेड"),
    word("der Schrank", "डेर श्रांक", "कपाट"), word("das Sofa", "दास झोफा", "सोफा"),
    word("die Lampe", "दी लाम्पे", "दिवा"), word("der Kühlschrank", "डेर क्यूलश्रांक", "फ्रिज")
  ]),
  topic("education", "Education & College", "Bildung und Universität", "शिक्षण आणि कॉलेज", [
    word("die Schule", "दी शूले", "शाळा"), word("die Universität", "दी उनिवेर्सिटेट", "विद्यापीठ"),
    word("das College", "दास कॉलेज", "कॉलेज"), word("der Student", "डेर श्टुडेंट", "विद्यार्थी"),
    word("die Studentin", "दी श्टुडेंटिन", "विद्यार्थिनी"), word("der Lehrer", "डेर लेरर", "शिक्षक"),
    word("die Lehrerin", "दी लेरेरिन", "शिक्षिका"), word("das Buch", "दास बूख", "पुस्तक"),
    word("das Heft", "दास हेफ्ट", "वही"), word("der Stift", "डेर श्टिफ्ट", "पेन"),
    word("die Prüfung", "दी प्र्यूफुंग", "परीक्षा"), word("die Hausaufgabe", "दी हाऊस-आउफगाबे", "गृहपाठ"),
    word("die Vorlesung", "दी फोरलेझुंग", "व्याख्यान"), word("das Fach", "दास फाख", "विषय"),
    word("die Bibliothek", "दी बिब्लिओटेक", "ग्रंथालय"), word("das Wörterbuch", "दास व्हेर्टरबूख", "शब्दकोश")
  ]),
  topic("travel", "Travel & Transport", "Reisen und Verkehr", "प्रवास आणि वाहतूक", [
    word("der Bahnhof", "डेर बानहोफ", "रेल्वे स्टेशन"), word("der Flughafen", "डेर फ्लूगहाफेन", "विमानतळ"),
    word("der Zug", "डेर त्सूक", "ट्रेन"), word("der Bus", "डेर बुस", "बस"),
    word("das Auto", "दास आउटो", "कार"), word("das Fahrrad", "दास फाररात", "सायकल"),
    word("das Flugzeug", "दास फ्लूकत्सॉयक", "विमान"), word("das Ticket", "दास टिकट", "तिकीट"),
    word("die Fahrkarte", "दी फारकार्टे", "प्रवासाचे तिकीट"), word("der Weg", "डेर वेक", "रस्ता"),
    word("die Straße", "दी श्ट्रासे", "रस्ता"), word("die Stadt", "दी श्टाट", "शहर"),
    word("das Dorf", "दास डॉर्फ", "गाव"), word("das Hotel", "दास होटेल", "हॉटेल"),
    word("die Reise", "दी रायझे", "प्रवास"), word("links", "लिंक्स", "डावीकडे"),
    word("rechts", "रेख्ट्स", "उजवीकडे"), word("geradeaus", "गेराडे-आऊस", "सरळ")
  ]),
  topic("places", "Places in Town", "Orte in der Stadt", "शहरातील ठिकाणे", [
    word("der Supermarkt", "डेर झूपरमार्क्ट", "सुपरमार्केट"), word("die Apotheke", "दी अपोटेके", "औषधालय"),
    word("das Krankenhaus", "दास क्रांकेनहाऊस", "रुग्णालय"), word("die Bank", "दी बांक", "बँक"),
    word("die Post", "दी पोस्ट", "पोस्ट ऑफिस"), word("der Park", "डेर पार्क", "उद्यान"),
    word("das Restaurant", "दास रेस्टोराँ", "उपाहारगृह"), word("das Café", "दास काफे", "कॅफे"),
    word("das Museum", "दास मुजियम", "संग्रहालय"), word("die Polizei", "दी पोलित्साय", "पोलीस"),
    word("die Kirche", "दी किर्शे", "चर्च"), word("das Kino", "दास कीनो", "चित्रपटगृह")
  ]),
  topic("time", "Time & Daily Routine", "Zeit und Tagesablauf", "वेळ आणि दैनंदिन दिनक्रम", [
    word("die Zeit", "दी त्साइट", "वेळ"), word("die Uhr", "दी ऊर", "घड्याळ"),
    word("die Stunde", "दी श्टुंडे", "तास"), word("die Minute", "दी मिनूटे", "मिनिट"),
    word("heute", "हॉयटे", "आज"), word("morgen", "मॉर्गन", "उद्या / सकाळ"),
    word("gestern", "गेस्टर्न", "काल"), word("jetzt", "येट्स्ट", "आत्ता"),
    word("früh", "फ्र्यू", "लवकर"), word("spät", "श्पेट", "उशिरा"),
    word("aufstehen", "आउफश्टेहन", "उठणे"), word("frühstücken", "फ्र्यूश्ट्यूकेन", "नाश्ता करणे"),
    word("lernen", "लेर्नेन", "अभ्यास करणे"), word("arbeiten", "आर्बायटन", "काम करणे"),
    word("schlafen", "श्लाफेन", "झोपणे")
  ]),
  topic("greetings", "Greetings & Common Phrases", "Begrüßungen", "अभिवादन आणि रोजची वाक्ये", [
    word("Hallo!", "हॅलो", "नमस्कार / हॅलो", "Hallo! Wie geht es dir?"),
    word("Guten Morgen!", "गूटन मॉर्गन", "शुभ सकाळ"), word("Guten Tag!", "गूटन टाक", "शुभ दिवस"),
    word("Guten Abend!", "गूटन आबंट", "शुभ संध्याकाळ"), word("Gute Nacht!", "गूटे नाख्ट", "शुभ रात्री"),
    word("Auf Wiedersehen!", "आउफ वीडरझेन", "पुन्हा भेटू"), word("Danke!", "डांके", "धन्यवाद"),
    word("Bitte!", "बिटे", "कृपया / स्वागत आहे"), word("Entschuldigung!", "एंटशुल्डिगुंग", "माफ करा"),
    word("Ja", "या", "हो"), word("Nein", "नाइन", "नाही"), word("Wie heißt du?", "वी हायस्ट दू", "तुझे नाव काय आहे?"),
    word("Ich heiße ...", "इख हायसे", "माझे नाव ... आहे"), word("Wie geht es dir?", "वी गेट एस डीर", "तू कसा / कशी आहेस?"),
    word("Mir geht es gut.", "मीर गेट एस गूट", "मी ठीक आहे.")
  ]),
  topic("work", "Work & Professions", "Berufe", "नोकरी आणि व्यवसाय", [
    word("der Beruf", "डेर बेरूफ", "व्यवसाय"), word("der Arzt", "डेर आर्त्स्ट", "डॉक्टर"),
    word("die Ärztin", "दी एर्त्स्टिन", "महिला डॉक्टर"), word("der Ingenieur", "डेर इंजेन्योर", "अभियंता"),
    word("die Verkäuferin", "दी फेरकॉफेरिन", "विक्रेती"), word("der Koch", "डेर कॉख", "स्वयंपाकी"),
    word("die Köchin", "दी कॉखिन", "महिला स्वयंपाकी"), word("der Fahrer", "डेर फारर", "चालक"),
    word("die Firma", "दी फिर्मा", "कंपनी"), word("das Büro", "दास ब्यूरो", "कार्यालय"),
    word("die Arbeit", "दी आर्बाइट", "काम"), word("der Kollege", "डेर कोलेगे", "सहकारी"),
    word("die Kollegin", "दी कोलेगिन", "महिला सहकारी")
  ])
];

const units = [
  "null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun",
  "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"
];
const tens = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];

export function germanNumber(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999999999) throw new Error("Enter a number between 0 and 999999999");
  if (n < 20) return units[n];
  if (n < 100) {
    const unitDigit = n % 10;
    const tenDigit = Math.floor(n / 10);
    return unitDigit === 0 ? tens[tenDigit] : `${unitDigit === 1 ? "ein" : units[unitDigit]}und${tens[tenDigit]}`;
  }
  if (n < 1000) {
    const hundred = Math.floor(n / 100);
    const rest = n % 100;
    return `${hundred === 1 ? "einhundert" : units[hundred] + "hundert"}${rest ? germanNumber(rest) : ""}`;
  }
  if (n < 1000000) {
    const thousand = Math.floor(n / 1000);
    const rest = n % 1000;
    return `${thousand === 1 ? "eintausend" : germanNumber(thousand) + "tausend"}${rest ? germanNumber(rest) : ""}`;
  }
  const million = Math.floor(n / 1000000);
  const rest = n % 1000000;
  return `${million === 1 ? "eine Million" : germanNumber(million) + " Millionen"}${rest ? " " + germanNumber(rest) : ""}`;
}

export function explainGermanNumber(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 999999999) return "कृपया 0 ते 999999999 मधील पूर्ण संख्या टाका.";
  if (n < 20) return "0 ते 19 या संख्या स्वतंत्रपणे लक्षात ठेवा.";
  if (n < 100) return "Trick: आधी एकक (unit), मग und, आणि शेवटी दशक (tens). उदा. 21 = ein + und + zwanzig = einundzwanzig.";
  if (n < 1000) return "Trick: आधी शेकडे (hundreds), नंतर उरलेली संख्या जोडा. उदा. 125 = einhundert + fünfundzwanzig.";
  if (n < 1000000) return "Trick: आधी हजार (thousands), नंतर उरलेली संख्या जोडा. उदा. 2,345 = zweitausend + dreihundertfünfundvierzig.";
  return "Trick: आधी Million(s), त्यानंतर उरलेली संख्या. एक Million = eine Million; दोन Million = zwei Millionen.";
}

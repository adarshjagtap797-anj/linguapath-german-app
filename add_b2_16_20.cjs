const fs = require("fs");
const file = "src/Grammar.tsx";
let s = fs.readFileSync(file, "utf8");
const marker = '\n];\n\nexport default function Grammar()';

if (!s.includes(marker)) {
  console.log("Insertion point not found.");
  process.exit(1);
}
if (s.includes('id: "b2-indirect-questions-advanced"')) {
  console.log("B2 lessons 16-20 already exist.");
  process.exit(0);
}

const data = [
{
id:"b2-indirect-questions-advanced",
title:"B2.16 – Indirekte Fragen & Höfliche Bitten",
intro:"B2 मध्ये प्रश्न आणि विनंत्या अधिक सभ्य व formal पद्धतीने मांडायला शिकूया. Interviews, emails आणि professional conversations मध्ये यांचा उपयोग होतो.",
rules:[
"Indirect questions मध्ये W-question word वापरून subordinate clause तयार होतो.",
"Indirect question मध्ये conjugated verb शेवटी येतो.",
"Yes/No indirect question साठी ob वापरतात.",
"Könnten Sie mir sagen, ...? ही सभ्य प्रश्न विचारण्याची रचना आहे.",
"Ich würde gern wissen, ... हे formal पद्धतीने माहिती विचारण्यासाठी वापरतात.",
"Indirect requests मध्ये Konjunktiv II वापरल्यास विनंती मृदू होते.",
"Direct question: Wo ist der Bahnhof? Indirect: Können Sie mir sagen, wo der Bahnhof ist?",
"Indirect question च्या शेवटी मुख्य वाक्य प्रश्न असेल तर question mark येतो."
],
examples:[
["Könnten Sie mir sagen, wo der Bahnhof ist?","रेल्वे स्टेशन कुठे आहे हे आपण मला सांगू शकाल का?","क्योन्टन झी मीर झागन वो डेर बानहोफ इस्त"],
["Ich möchte wissen, wann der Zug abfährt.","ट्रेन कधी सुटते हे मला जाणून घ्यायचे आहे.","इख म्योष्टे विसन वान डेर त्सूक आपफेर्ट"],
["Weißt du, ob sie heute kommt?","ती आज येणार आहे का हे तुला माहीत आहे का?","वाइस्ट डू ओप झी हॉयटे कॉम्ट"],
["Könnten Sie mir erklären, wie das Gerät funktioniert?","हे उपकरण कसे काम करते हे आपण मला समजावून सांगू शकाल का?","क्योन्टन झी मीर एरक्लेअरन वी दास गेरेट फुन्क्त्सिओनिअर्ट"],
["Ich würde gern wissen, warum die Sitzung verschoben wurde.","बैठक का पुढे ढकलली गेली हे मला जाणून घ्यायचे आहे.","इख वुर्डे गेर्न विसन वारुम डी झित्सुंग फेरशोबन वुर्डे"],
["Wissen Sie, wem diese Tasche gehört?","ही बॅग कोणाची आहे हे तुम्हाला माहीत आहे का?","विसन झी वेम डीझे ताशे गेह्योर्ट"],
["Wären Sie so freundlich, mir die Unterlagen zu schicken?","कृपया मला कागदपत्रे पाठवू शकाल का?","वेरेन झी जो फ्रॉइंटलिश मीर डी उन्टरलागन त्सू शिकन"],
["Darf ich fragen, seit wann Sie hier arbeiten?","आपण येथे कधीपासून काम करत आहात हे विचारू शकतो का?","डार्फ इख फ्रागन झाइट वान झी हीअर आर्बायटन"]
],
quiz:[
{q:"Indirect question मध्ये verb कुठे येतो?",options:["शेवटी","सुरुवातीला","दुसऱ्या स्थानी"],a:0,why:"Indirect question subordinate clause असतो."},
{q:"Yes/No indirect question साठी कोणता शब्द वापरतात?",options:["ob","weil","denn"],a:0,why:"ob म्हणजे whether/की नाही."},
{q:"Könnten Sie mir sagen... ही कोणती रचना आहे?",options:["सभ्य प्रश्न","आज्ञा","भूतकाळ"],a:0,why:"Könnten हे Konjunktiv II चे सभ्य रूप आहे."},
{q:"Ich möchte wissen, wann der Zug ___.",options:["abfährt","fährt ab","abfahren"],a:0,why:"Indirect clause मध्ये separable verb एकत्र शेवटी येतो."},
{q:"Indirect question मध्ये 'where' साठी?",options:["wo","ob","dass"],a:0,why:"wo = कुठे."},
{q:"Wissen Sie, ___ diese Tasche gehört?",options:["wem","wer","wen"],a:0,why:"gehören सोबत Dativ: wem."},
{q:"सभ्य विनंतीसाठी कोणता शब्द उपयोगी आहे?",options:["Könnten","Musst","Bist"],a:0,why:"Könnten हे मृदू विनंतीचे रूप आहे."},
{q:"Ich weiß nicht, ___ er heute kommt.",options:["ob","weil","denn"],a:0,why:"हो किंवा नाही असा अप्रत्यक्ष प्रश्न असल्यामुळे ob."},
{q:"Indirect question चा उपयोग कुठे होतो?",options:["Formal conversation आणि emails","फक्त slang","फक्त कविता"],a:0,why:"सभ्य आणि professional संवादात."},
{q:"योग्य वाक्य निवडा.",options:["Kannst du mir sagen, wo er wohnt?","Kannst du mir sagen, wo wohnt er?","Kannst du mir sagen, wo er wohnen?"],a:0,why:"Indirect clause मध्ये wohnt शेवटी येतो."}
]
},
{
id:"b2-argumentation-connectors",
title:"B2.17 – Argumentation & Konnektoren",
intro:"B2 स्तरावर स्वतःचे मत, कारणे, उदाहरणे आणि निष्कर्ष स्पष्टपणे मांडता आले पाहिजेत. Advanced connectors वापरून argument अधिक प्रभावी बनवता येतो.",
rules:[
"einerseits ... andererseits = एका बाजूला ... दुसऱ्या बाजूला.",
"zum einen ... zum anderen = एकीकडे ... दुसरीकडे.",
"darüber hinaus = याशिवाय.",
"nichtsdestotrotz = असे असूनही.",
"folglich आणि demnach = परिणामी / त्यानुसार.",
"hingegen आणि im Gegensatz dazu = याउलट.",
"insbesondere = विशेषतः.",
"zusammenfassend आणि abschließend = सारांशात / शेवटी."
],
examples:[
["Einerseits ist das Studium teuer, andererseits bietet es viele Chancen.","एका बाजूला शिक्षण महाग आहे, तर दुसऱ्या बाजूला अनेक संधी देते.","आइनरझाइट्स इस्त दास श्टुडियम टॉयर आंडररझाइट्स बायटेट एस फीले शान्सन"],
["Zum einen spart Online-Lernen Zeit, zum anderen braucht man Selbstdisziplin.","एकीकडे ऑनलाइन शिक्षण वेळ वाचवते, तर दुसरीकडे स्वतःची शिस्त आवश्यक असते.","त्सुम आइनन श्पार्ट ऑनलाइन लेर्नन त्साइट त्सुम आंडरन ब्राउख्ट मान झेल्प्स्टडिसिप्लीन"],
["Darüber hinaus verbessert regelmäßiges Lesen den Wortschatz.","याशिवाय नियमित वाचनामुळे शब्दसंग्रह सुधारतो.","दार्यूबर हिनाउस फेरबेसर्ट रेगेलमेसिशेस लेझन डेन वॉर्टशाट्स"],
["Nichtsdestotrotz sollten wir die Risiken berücksichtigen.","असे असूनही आपण जोखमींचा विचार केला पाहिजे.","निख्ट्सडेस्टोट्स शोल्टन वीअर डी रिसिकन बेर्यूक्सिश्टिगन"],
["Die Nachfrage steigt, folglich müssen neue Lösungen gefunden werden.","मागणी वाढत आहे, परिणामी नवीन उपाय शोधले पाहिजेत.","डी नाखफ्रागे श्टाइग्ट फोल्गलिश म्युसन नॉयए ल्योजुंगन गेफुंडन वेर्डन"],
["Im Gegensatz dazu bevorzugen manche Menschen traditionelle Methoden.","याउलट काही लोक पारंपरिक पद्धती पसंत करतात.","इम गेगेनझात्स दात्सू बेफोरत्सूगन मान्शे मेंशन ट्राडित्सिओनेले मेथोडन"],
["Insbesondere junge Menschen profitieren von digitalen Angeboten.","विशेषतः तरुणांना डिजिटल सुविधांचा फायदा होतो.","इन्सबेजोन्डरे युंगे मेंशन प्रोफिटिअरन फोन डिजिटलन आन्गेबोटन"],
["Zusammenfassend lässt sich sagen, dass Bildung sehr wichtig ist.","सारांशात असे म्हणता येईल की शिक्षण खूप महत्त्वाचे आहे.","त्सुझामेनफासेन्ड लेस्ट झिश झागन दास बिल्डुंग झेअर विख्टिश इस्त"]
],
quiz:[
{q:"einerseits ... andererseits चा अर्थ?",options:["एका बाजूला ... दुसऱ्या बाजूला","कारण ... म्हणून","जर ... तर"],a:0,why:"दोन बाजू किंवा विरोध दाखवतो."},
{q:"darüber hinaus म्हणजे?",options:["याशिवाय","त्याऐवजी","कधीच नाही"],a:0,why:"अतिरिक्त मुद्दा जोडण्यासाठी."},
{q:"nichtsdestotrotz चा अर्थ?",options:["असे असूनही","म्हणून","उदाहरणार्थ"],a:0,why:"Despite that."},
{q:"folglich चा अर्थ?",options:["परिणामी","विशेषतः","एकीकडे"],a:0,why:"परिणाम दाखवतो."},
{q:"hingegen कशासाठी?",options:["विरोध किंवा तुलना","उद्देश","वेळ"],a:0,why:"याउलट असा अर्थ."},
{q:"insbesondere म्हणजे?",options:["विशेषतः","सारांशात","बहुधा"],a:0,why:"विशिष्ट गोष्ट ठळक करण्यासाठी."},
{q:"zusammenfassend कधी वापरतात?",options:["सारांश देताना","प्रश्न विचारताना","आज्ञा देताना"],a:0,why:"लेखन किंवा भाषणाचा निष्कर्ष देताना."},
{q:"Zum einen ... zum anderen कशासाठी?",options:["दोन मुद्दे मांडण्यासाठी","फक्त कारणासाठी","भूतकाळासाठी"],a:0,why:"दोन वेगवेगळ्या बाजू किंवा मुद्दे जोडतो."},
{q:"योग्य वाक्य निवडा.",options:["Die Preise steigen, folglich sparen wir mehr.","Die Preise steigen, folglich wir sparen mehr.","Die Preise steigen, folglich mehr sparen wir."],a:0,why:"folglich नंतर verb दुसऱ्या position वर येतो."},
{q:"Argumentation मध्ये connectors चा उपयोग?",options:["विचार व्यवस्थित आणि तर्कशुद्ध जोडण्यासाठी","फक्त spelling साठी","फक्त pronunciation साठी"],a:0,why:"मत, कारण आणि निष्कर्ष स्पष्ट करतात."}
]
},
{
id:"b2-formal-writing",
title:"B2.18 – Formelles Schreiben",
intro:"Formal German writing मध्ये योग्य सुरुवात, सभ्य भाषा, स्पष्ट मुद्दे आणि योग्य शेवट महत्त्वाचा असतो. B2 मध्ये complaint, request आणि official emails लिहिण्याचा सराव करूया.",
rules:[
"Formal email ची सुरुवात: Sehr geehrte Damen und Herren.",
"एखाद्या व्यक्तीला लिहिताना: Sehr geehrte Frau ... / Sehr geehrter Herr ...",
"मुद्दा सांगताना: Ich wende mich an Sie, weil ...",
"विनंतीसाठी: Ich wäre Ihnen dankbar, wenn ...",
"तक्रारीसाठी: Leider muss ich mich darüber beschweren, dass ...",
"माहिती मागताना: Ich bitte Sie um weitere Informationen.",
"शेवट: Mit freundlichen Grüßen.",
"Formal email मध्ये Sie, Ihnen आणि Ihr ही संबोधनरूपे मोठ्या अक्षराने लिहितात."
],
examples:[
["Sehr geehrte Damen und Herren, ich schreibe Ihnen bezüglich Ihrer Anzeige.","आदरणीय महोदय आणि महोदया, मी आपल्या जाहिरातीसंदर्भात लिहित आहे.","झेअर गेएर्टे दामेन उंट हेरेन इख श्राइबे ईनन बेत्स्यूग्लिश ईरर आन्त्साइगे"],
["Ich wende mich an Sie, weil ich weitere Informationen benötige.","मला अधिक माहिती हवी असल्यामुळे मी आपल्याशी संपर्क साधत आहे.","इख वेंडे मिख आन झी वाइल इख वायटेरे इन्फॉर्मात्सिओनन बेन्योटीगे"],
["Ich wäre Ihnen dankbar, wenn Sie mir antworten könnten.","आपण मला उत्तर दिल्यास मी आपला आभारी राहीन.","इख वेरे ईनन डांकबार वेन झी मीर आंटवोर्टन क्योन्टन"],
["Leider muss ich mich über den schlechten Service beschweren.","दुर्दैवाने मला खराब सेवेबद्दल तक्रार करावी लागत आहे.","लाइडर मुस इख मिख यूबर डेन श्लेख्टन सर्विस बेश्वेर्न"],
["Ich bitte Sie um eine schnelle Rückmeldung.","मी आपणास लवकर प्रतिसाद देण्याची विनंती करतो.","इख बिटे झी उम आयने श्नेल्ले र्यूकमेल्डुंग"],
["Könnten Sie mir bitte einen Ersatz anbieten?","आपण मला कृपया पर्यायी वस्तू देऊ शकाल का?","क्योन्टन झी मीर बिटे आयनन एरझाट्स आनबायटन"],
["Für Ihre Unterstützung bedanke ich mich im Voraus.","आपल्या सहकार्याबद्दल मी आधीच आभार मानतो.","फ्यूअर ईरे उन्टरश्ट्यूत्सुंग बेडांके इख मिख इम फोराउस"],
["Mit freundlichen Grüßen","आपला विश्वासू / सस्नेह नमस्कार","मिट फ्रॉइंटलिशन ग्रीयसन"]
],
quiz:[
{q:"Formal email ची योग्य सुरुवात कोणती?",options:["Sehr geehrte Damen und Herren","Hallo Leute","Na, wie geht's"],a:0,why:"ही औपचारिक सुरुवात आहे."},
{q:"Ich wende mich an Sie म्हणजे?",options:["मी आपल्याशी संपर्क साधत आहे","मी आपल्याला विसरलो","मी निघून जात आहे"],a:0,why:"Formal संपर्क करण्याची रचना."},
{q:"सभ्य विनंतीसाठी कोणते वाक्य योग्य?",options:["Ich wäre Ihnen dankbar, wenn...","Gib mir sofort...","Du musst..."],a:0,why:"Konjunktiv II विनंती मृदू करतो."},
{q:"तक्रार करण्यासाठी कोणता शब्द वापरतात?",options:["beschweren","bedanken","begrüßen"],a:0,why:"sich beschweren = तक्रार करणे."},
{q:"Formal email चा योग्य शेवट?",options:["Mit freundlichen Grüßen","Bis dann, Alter","Tschüssi"],a:0,why:"औपचारिक शेवट."},
{q:"Sie आणि Ihnen formal writing मध्ये कसे लिहितात?",options:["Capital letter ने","नेहमी small letter ने","फक्त italic"],a:0,why:"Formal संबोधनात मोठे अक्षर वापरतात."},
{q:"Ich bitte Sie um... याचा अर्थ?",options:["मी आपणास ... विनंती करतो","मी आपल्याला आदेश देतो","मी आपल्याला ओळखत नाही"],a:0,why:"सभ्य विनंती."},
{q:"Rückmeldung म्हणजे?",options:["प्रतिसाद","पत्ता","पावती"],a:0,why:"Rückmeldung = feedback/response."},
{q:"Formal email मध्ये कोणती भाषा वापरावी?",options:["सभ्य आणि स्पष्ट","अतिशय slang","अपूर्ण वाक्ये"],a:0,why:"Professional communication साठी."},
{q:"योग्य वाक्य निवडा.",options:["Ich wäre Ihnen für Ihre Hilfe dankbar.","Ich wäre du für Hilfe dankbar.","Ich Ihnen wäre dankbar Hilfe."],a:0,why:"योग्य formal sentence structure."}
]
},
{
id:"b2-academic-discussion",
title:"B2.19 – Präsentationen & Diskussionen",
intro:"B2 मध्ये एखादा विषय व्यवस्थित सादर करणे, मुद्दे स्पष्ट करणे, उदाहरणे देणे आणि प्रश्नांची उत्तरे देणे शिकणे आवश्यक आहे.",
rules:[
"विषय सुरू करताना: Heute möchte ich über ... sprechen.",
"रचना सांगताना: Zunächst werde ich ..., anschließend ...",
"उदाहरण देताना: Beispielsweise, zum Beispiel.",
"महत्त्वाचा मुद्दा ठळक करताना: Besonders hervorzuheben ist ...",
"दुसऱ्याचे मत जोडताना: Wie bereits erwähnt wurde ...",
"मताशी सहमत होताना: Dem kann ich nur zustimmen.",
"अंशतः असहमत होताना: Das sehe ich teilweise anders.",
"निष्कर्षासाठी: Abschließend lässt sich feststellen, dass ..."
],
examples:[
["Heute möchte ich über die Bedeutung der Bildung sprechen.","आज मला शिक्षणाच्या महत्त्वाबद्दल बोलायचे आहे.","हॉयटे म्योष्टे इख यूबर डी बेडॉयटुंग देर बिल्डुंग श्प्रेखन"],
["Zunächst werde ich die Vorteile erläutern.","सर्वप्रथम मी फायदे स्पष्ट करेन.","त्सून्येख्स्ट वेर्डे इख डी फोरटाइले एरल्यौटर्न"],
["Anschließend gehe ich auf die Nachteile ein.","त्यानंतर मी तोट्यांवर चर्चा करेन.","आन्श्लीसन्ट गेहे इख आउफ डी नाखटाइले आइन"],
["Beispielsweise können digitale Kurse Zeit sparen.","उदाहरणार्थ डिजिटल कोर्स वेळ वाचवू शकतात.","बायश्पील्सवाइझे क्योनन डिजिटल कुर्से त्साइट श्पारन"],
["Besonders hervorzuheben ist die Flexibilität dieser Methode.","या पद्धतीची लवचिकता विशेष उल्लेखनीय आहे.","बेजोन्डर्स हेरफोरत्सुहेबन इस्त डी फ्लेक्सिबिलिटेट डीझर मेथोडे"],
["Dem kann ich nur zustimmen.","मी याच्याशी पूर्णपणे सहमत आहे.","डेम कान इख नूर त्सूश्टिमन"],
["Das sehe ich teilweise anders.","मी हे काही प्रमाणात वेगळ्या प्रकारे पाहतो.","दास झेहे इख टाइलवाइझे आंडर्स"],
["Abschließend lässt sich feststellen, dass beide Seiten wichtige Argumente haben.","शेवटी असे म्हणता येईल की दोन्ही बाजूंकडे महत्त्वाचे मुद्दे आहेत.","आप्श्लीसन्ट लेस्ट झिश फेस्टश्टेलन दास बायडे झाइटन विख्टिगे आर्गुमेंटे हाबन"]
],
quiz:[
{q:"Heute möchte ich über... कशासाठी?",options:["विषयाची सुरुवात","निष्कर्ष","माफी"],a:0,why:"Presentation सुरू करण्यासाठी."},
{q:"zunächst चा अर्थ?",options:["सर्वप्रथम","शेवटी","याउलट"],a:0,why:"पहिला मुद्दा मांडण्यासाठी."},
{q:"anschließend म्हणजे?",options:["त्यानंतर","त्याआधी","कधीच नाही"],a:0,why:"पुढचा मुद्दा जोडण्यासाठी."},
{q:"beispielsweise चा अर्थ?",options:["उदाहरणार्थ","सारांशात","विशेषतः"],a:0,why:"उदाहरण देण्यासाठी."},
{q:"Dem kann ich nur zustimmen म्हणजे?",options:["मी याच्याशी पूर्ण सहमत आहे","मी असहमत आहे","मला समजले नाही"],a:0,why:"सहमती व्यक्त करण्यासाठी."},
{q:"Das sehe ich teilweise anders म्हणजे?",options:["मी काही प्रमाणात वेगळे मत मांडतो","मी पूर्ण सहमत आहे","मी प्रश्न विचारतो"],a:0,why:"अंशतः असहमती व्यक्त करण्यासाठी."},
{q:"Abschließend कधी वापरतात?",options:["निष्कर्ष देताना","सुरुवात करताना","उदाहरण देताना"],a:0,why:"शेवटचा मुद्दा किंवा निष्कर्ष."},
{q:"Presentation मध्ये उदाहरणे का द्यावीत?",options:["मुद्दे स्पष्ट करण्यासाठी","विषय बदलण्यासाठी","वेळ वाया घालवण्यासाठी"],a:0,why:"उदाहरणांमुळे समजणे सोपे होते."},
{q:"Besonders hervorzuheben ist म्हणजे?",options:["विशेष उल्लेख करण्यासारखे आहे","मला माहीत नाही","याउलट आहे"],a:0,why:"महत्त्वाचा मुद्दा ठळक करण्यासाठी."},
{q:"चांगल्या presentation ची रचना?",options:["सुरुवात, मुख्य मुद्दे, निष्कर्ष","फक्त निष्कर्ष","फक्त उदाहरणे"],a:0,why:"स्पष्ट आणि व्यवस्थित रचना आवश्यक आहे."}
]
},
{
id:"b2-debate-conversation",
title:"B2.20 – Diskussion, Debatte & Meinungsäußerung",
intro:"हा B2 चा शेवटचा lesson आहे. यात चर्चा करणे, स्वतःचे मत समर्थपणे मांडणे, दुसऱ्याचे मत समजून घेणे आणि सभ्यपणे असहमती व्यक्त करणे शिकूया.",
rules:[
"मते मांडताना: Meiner Ansicht nach..., Meines Erachtens...",
"सहमत होताना: Da stimme ich Ihnen zu.",
"असहमत होताना: Ich kann Ihren Standpunkt nachvollziehen, allerdings...",
"स्पष्टीकरण मागताना: Könnten Sie das näher erläutern?",
"उदाहरण मागताना: Können Sie dafür ein Beispiel nennen?",
"विचार करण्यासाठी वेळ घेताना: Lassen Sie mich kurz überlegen.",
"समतोल मत मांडताना: Einerseits..., andererseits...",
"चर्चा संपवताना: Ich denke, wir können festhalten, dass..."
],
examples:[
["Meiner Ansicht nach sollte jeder Mensch eine Fremdsprache lernen.","माझ्या मते प्रत्येक व्यक्तीने परदेशी भाषा शिकली पाहिजे.","मायनर आन्झिख्ट नाख शोल्टे येडर मेंश आयने फ्रेम्डश्प्राखे लेर्नन"],
["Meines Erachtens bietet diese Lösung langfristige Vorteile.","माझ्या मते या उपायाचे दीर्घकालीन फायदे आहेत.","मायनेस एरआख्टन्स बायटेट डीझे ल्योजुंग लांगफ्रिस्टिगे फोरटाइले"],
["Da stimme ich Ihnen vollkommen zu.","मी आपल्याशी पूर्णपणे सहमत आहे.","दा श्टिमे इख ईनन फोलकॉमन त्सू"],
["Ich kann Ihren Standpunkt nachvollziehen, allerdings sehe ich einige Risiken.","मला आपला दृष्टिकोन समजतो, परंतु मला काही जोखमी दिसतात.","इख कान ईरन श्टांडपुन्क्ट नाखफोलत्सीएन आलेर्डिंग्स झेहे इख आयनिगे रिसिकन"],
["Könnten Sie das bitte näher erläutern?","आपण कृपया हे अधिक स्पष्ट करू शकाल का?","क्योन्टन झी दास बिटे नेअर एरल्यौटर्न"],
["Können Sie dafür ein konkretes Beispiel nennen?","आपण यासाठी एखादे ठोस उदाहरण देऊ शकाल का?","क्योनन झी दाफ्यूअर आइन कॉन्क्रेटेस बायश्पील नेनन"],
["Lassen Sie mich kurz darüber nachdenken.","मला याबद्दल थोडा विचार करू द्या.","लासन झी मिख कुर्स दार्यूबर नाखडेंकन"],
["Ich denke, wir können festhalten, dass beide Lösungen sinnvoll sind.","मला वाटते आपण असे निष्कर्ष काढू शकतो की दोन्ही उपाय योग्य आहेत.","इख डेंके वीअर क्योनन फेस्टहाल्टन दास बायडे ल्योजुंगन झिनफोल झिंट"]
],
quiz:[
{q:"Meiner Ansicht nach म्हणजे?",options:["माझ्या मते","तुझ्या मते","त्याच्या मते"],a:0,why:"मत व्यक्त करण्याची रचना."},
{q:"Da stimme ich Ihnen zu म्हणजे?",options:["मी आपल्याशी सहमत आहे","मी आपल्याला विचारतो","मी असहमत आहे"],a:0,why:"सहमती व्यक्त करतो."},
{q:"allerdings चा अर्थ?",options:["तथापि / परंतु","म्हणून","उदाहरणार्थ"],a:0,why:"विरोध किंवा मर्यादा दाखवतो."},
{q:"Könnten Sie das näher erläutern? म्हणजे?",options:["हे अधिक स्पष्ट करू शकाल का?","तुम्ही कुठे राहता?","तुम्ही कधी निघता?"],a:0,why:"स्पष्टीकरण मागण्यासाठी."},
{q:"konkretes Beispiel म्हणजे?",options:["ठोस उदाहरण","अस्पष्ट उत्तर","नवीन प्रश्न"],a:0,why:"विशिष्ट आणि स्पष्ट उदाहरण."},
{q:"Lassen Sie mich kurz überlegen म्हणजे?",options:["मला थोडा विचार करू द्या","मला जाऊ द्या","मला मदत करा"],a:0,why:"विचार करण्यासाठी वेळ मागणे."},
{q:"सभ्य असहमतीसाठी योग्य वाक्य?",options:["Ich kann Ihren Standpunkt nachvollziehen, allerdings...","Sie haben keine Ahnung!","Das ist dumm!"],a:0,why:"सभ्यपणे वेगळे मत मांडते."},
{q:"Einerseits ... andererseits कशासाठी?",options:["दोन्ही बाजू मांडण्यासाठी","फक्त प्रश्नासाठी","फक्त भूतकाळासाठी"],a:0,why:"समतोल argument तयार करण्यासाठी."},
{q:"चर्चेत दुसऱ्याचे मत समजून घेणे का महत्त्वाचे?",options:["सभ्य आणि अर्थपूर्ण चर्चा करण्यासाठी","फक्त वेळ घालवण्यासाठी","वाद वाढवण्यासाठी"],a:0,why:"चांगल्या चर्चेत ऐकणे आणि समजून घेणे महत्त्वाचे आहे."},
{q:"B2 debate मध्ये कोणती कौशल्ये आवश्यक?",options:["मत, कारण, उदाहरण आणि निष्कर्ष","फक्त पाठांतर","फक्त greetings"],a:0,why:"तर्कशुद्ध आणि स्पष्ट संवादासाठी ही कौशल्ये आवश्यक आहेत."}
]
}
];

s = s.replace(marker, ",\n" + data.map(x => JSON.stringify(x, null, 2)).join(",\n") + marker);
fs.writeFileSync(file, s, "utf8");
console.log("B2 lessons 16-20 added successfully.");

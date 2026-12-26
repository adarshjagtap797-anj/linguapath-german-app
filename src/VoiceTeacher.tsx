
import { useState } from "react";

type Question = {
  de: string;
  mr: string;
  pron: string;
};

const questions: Question[] = [
  { de: "Guten Morgen!", mr: "शुभ सकाळ!", pron: "गूटन मॉर्गन" },
  { de: "Wie heißt du?", mr: "तुझे नाव काय आहे?", pron: "वी हायस्ट डू" },
  { de: "Ich heiße Adarsh.", mr: "माझे नाव आदर्श आहे.", pron: "इश हायसे आदर्श" },
  { de: "Wie geht es dir?", mr: "तू कसा आहेस?", pron: "वी गेट एस डिअर" },
  { de: "Mir geht es gut.", mr: "मी ठीक आहे.", pron: "मिअर गेट एस गूट" },
  { de: "Woher kommst du?", mr: "तू कुठून आला आहेस?", pron: "वोहेअर कॉम्स्ट डू" },
  { de: "Ich komme aus Indien.", mr: "मी भारतातून आलो आहे.", pron: "इश कॉमे आउस इंडियन" },
  { de: "Ich lerne Deutsch.", mr: "मी जर्मन शिकत आहे.", pron: "इश लेर्ने डॉइच" },
  { de: "Danke schön!", mr: "खूप धन्यवाद!", pron: "डांके श्योन" },
  { de: "Auf Wiedersehen!", mr: "पुन्हा भेटू!", pron: "आउफ वीडरझेन" }
];

type SpeechResult = {
  transcript: string;
};

type SpeechRecognitionEventLike = {
  results: ArrayLike<ArrayLike<SpeechResult>>;
};

type RecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechWindow = Window & {
  SpeechRecognition?: new () => RecognitionLike;
  webkitSpeechRecognition?: new () => RecognitionLike;
};

export default function VoiceTeacher() {
  const [index, setIndex] = useState(0);
  const [spoken, setSpoken] = useState("");
  const [message, setMessage] = useState("");
  const [listening, setListening] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);

  const question = questions[index];

  function listenToGerman() {
    if (!("speechSynthesis" in window)) {
      setMessage("तुझ्या browser मध्ये आवाजाची सुविधा उपलब्ध नाही.");
      return;
    }

    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(question.de);
    utterance.lang = "de-DE";
    utterance.rate = 0.8;

    const germanVoice = speechSynthesis.getVoices().find(
      voice => voice.lang.toLowerCase().startsWith("de")
    );

    if (germanVoice) utterance.voice = germanVoice;
    speechSynthesis.speak(utterance);
  }

  function startSpeaking() {
    const speechWindow = window as SpeechWindow;
    const Recognition =
      speechWindow.SpeechRecognition ||
      speechWindow.webkitSpeechRecognition;

    if (!Recognition) {
      setMessage("तुझ्या Chrome browser मध्ये Speech Recognition उपलब्ध नाही. Chrome मध्ये पुन्हा प्रयत्न कर.");
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "de-DE";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setSpoken("");
    setMessage("आता German मध्ये बोल...");
    setListening(true);

    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      setSpoken(transcript);

      const normalize = (value: string) =>
        value.toLowerCase().replace(/[.,!?;:]/g, "").replace(/\s+/g, " ").trim();

      if (normalize(transcript) === normalize(question.de)) {
        setMessage("अभिनंदन! तुझे उत्तर बरोबर आहे. 🎉");
        setCompleted(old =>
          old.includes(index) ? old : [...old, index]
        );
      } else {
        setMessage("छान प्रयत्न! योग्य वाक्य पुन्हा ऐक आणि बोलण्याचा प्रयत्न कर.");
      }
    };

    recognition.onerror = () => {
      setMessage("आवाज ऐकता आला नाही. Microphone permission तपास आणि पुन्हा प्रयत्न कर.");
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    try {
      recognition.start();
    } catch {
      setListening(false);
      setMessage("Microphone सुरू करता आला नाही. पुन्हा प्रयत्न कर.");
    }
  }

  function nextQuestion() {
    setIndex(old => (old + 1) % questions.length);
    setSpoken("");
    setMessage("");
  }

  return (
    <div className="grammar-page">
      <section className="panel">
        <span className="tag">🎤 GERMAN SPEAKING PRACTICE</span>
        <h2>Voice Teacher – जर्मन बोलायला शिका</h2>
        <p>जर्मन वाक्य ऐका, स्वतः बोला आणि तुमचे उत्तर तपासा.</p>

        <div className="bar">
          <i style={{ width: (completed.length / questions.length * 100) + "%" }} />
        </div>
        <p>Completed: {completed.length}/{questions.length}</p>
      </section>

      <section className="panel">
        <span className="tag">QUESTION {index + 1} / {questions.length}</span>
        <h2>{question.de}</h2>
        <h3>{question.mr}</h3>
        <p>उच्चार: {question.pron}</p>

        <button className="primary" onClick={listenToGerman}>
          🔊 German ऐका
        </button>

        <div style={{ marginTop: 20 }}>
          <button
            className="primary"
            disabled={listening}
            onClick={startSpeaking}
          >
            {listening ? "🎤 ऐकत आहे..." : "🎤 आता तुम्ही बोला"}
          </button>
        </div>

        {spoken && (
          <div className="example" style={{ marginTop: 20 }}>
            <div>
              <b>तुम्ही बोललेले:</b>
              <p>{spoken}</p>
            </div>
          </div>
        )}

        {message && (
          <p style={{ marginTop: 15, fontWeight: 600 }}>{message}</p>
        )}

        <button
          className="secondary"
          style={{ marginTop: 20 }}
          onClick={nextQuestion}
        >
          पुढील वाक्य →
        </button>
      </section>

      <section className="panel">
        <h3>सराव कसा करायचा?</h3>
        <ol>
          <li>प्रथम German वाक्य ऐका.</li>
          <li>त्याचा मराठी अर्थ समजून घ्या.</li>
          <li>Microphone बटण दाबून German मध्ये बोला.</li>
          <li>तुमचे बोललेले वाक्य तपासा.</li>
          <li>पुढील वाक्याचा सराव करा.</li>
        </ol>
      </section>
    </div>
  );
}

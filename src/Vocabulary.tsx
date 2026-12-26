
import { useState } from "react";
import {
  vocabularyTopics,
  germanNumber,
  explainGermanNumber
} from "./vocab-data";

export default function Vocabulary() {
  const [selectedTopic, setSelectedTopic] = useState("days");
  const [search, setSearch] = useState("");
  const [number, setNumber] = useState("125");

  const currentTopic = vocabularyTopics.find(
    (item) => item.id === selectedTopic
  );

  const filteredWords = currentTopic
    ? currentTopic.words.filter((word) =>
        `${word.german} ${word.marathi} ${word.pronunciation}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : [];

  const validNumber =
    number.trim() !== "" &&
    Number.isInteger(Number(number)) &&
    Number(number) >= 0 &&
    Number(number) <= 999999999;

  function speak(text: string) {
    if (!("speechSynthesis" in window)) {
      alert("Audio support is not available.");
      return;
    }

    window.speechSynthesis.cancel();

    const audio = new SpeechSynthesisUtterance(text);
    audio.lang = "de-DE";
    audio.rate = 0.8;

    window.speechSynthesis.speak(audio);
  }

  return (
    <div style={{ padding: "24px", maxWidth: "1200px", margin: "auto" }}>
      <header style={{ marginBottom: "30px" }}>
        <h1>🇩🇪 German Vocabulary Academy</h1>
        <p>मराठीतून German शिका आणि बोलायला सुरुवात करा.</p>
      </header>

      <section
        style={{
          padding: "24px",
          border: "1px solid #888888",
          borderRadius: "14px",
          marginBottom: "30px"
        }}
      >
        <h2>🔢 German Number Master</h2>

        <p>0 ते 999,999,999 पर्यंत कोणताही Number टाका.</p>

        <input
          type="number"
          min="0"
          max="999999999"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          style={{ padding: "12px", width: "220px", maxWidth: "100%" }}
        />

        {validNumber && (
          <div style={{ marginTop: "20px" }}>
            <h2>{germanNumber(Number(number))}</h2>

            <p>{explainGermanNumber(Number(number))}</p>

            <button onClick={() => speak(germanNumber(Number(number)))}>
              🔊 Listen to German Number
            </button>
          </div>
        )}

        {!validNumber && (
          <p>कृपया 0 ते 999999999 मधील पूर्ण Number टाका.</p>
        )}

        <hr />

        <h3>2 Digit Number Trick</h3>
        <p>
          Unit + und + Tens
        </p>
        <p>21 = ein + und + zwanzig</p>
        <p>35 = fünf + und + dreißig</p>
        <p>48 = acht + und + vierzig</p>

        <h3>3 Digit Number Trick</h3>
        <p>Hundreds + बाकीचा Number</p>
        <p>125 = einhundert + fünfundzwanzig</p>
        <p>350 = dreihundert + fünfzig</p>

        <h3>4 Digit Number Trick</h3>
        <p>Thousands + बाकीचा Number</p>
        <p>2025 = zweitausend + fünfundzwanzig</p>
      </section>

      <section>
        <h2>📚 Vocabulary Library</h2>
        <p>तुम्हाला शिकायचा Topic निवडा.</p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "24px"
          }}
        >
          {vocabularyTopics.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedTopic(item.id);
                setSearch("");
              }}
              style={{
                padding: "10px 14px",
                borderRadius: "8px",
                cursor: "pointer",
                background:
                  selectedTopic === item.id ? "#2563eb" : "#555555",
                color: "white",
                border: "none"
              }}
            >
              {item.title}
            </button>
          ))}
        </div>

        {currentTopic && (
          <div>
            <h2>
              {currentTopic.title} – {currentTopic.germanTitle}
            </h2>

            <p>{currentTopic.description}</p>

            <input
              type="text"
              placeholder="German किंवा Marathi शब्द शोधा..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              style={{
                padding: "12px",
                width: "100%",
                maxWidth: "400px",
                marginBottom: "20px"
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "15px"
              }}
            >
              {filteredWords.map((word, index) => (
                <article
                  key={index}
                  style={{
                    padding: "18px",
                    border: "1px solid #888888",
                    borderRadius: "12px"
                  }}
                >
                  <h3>{word.german}</h3>

                  <p>🗣️ उच्चार: {word.pronunciation}</p>

                  <p>मराठी अर्थ: {word.marathi}</p>

                  {word.example && <p>{word.example}</p>}

                  <button onClick={() => speak(word.german)}>
                    🔊 ऐका
                  </button>
                </article>
              ))}
            </div>

            {filteredWords.length === 0 && (
              <p>या शब्दाचा शोध लागला नाही.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

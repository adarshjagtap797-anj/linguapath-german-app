
import { useState } from 'react';

type Mode = 'self' | 'family' | 'professional';

export default function Introduction() {
  const [mode, setMode] = useState<Mode>('self');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [study, setStudy] = useState('');
  const [hobby, setHobby] = useState('');
  const [family, setFamily] = useState('');
  const [skills, setSkills] = useState('');
  const [goal, setGoal] = useState('');
  const [generated, setGenerated] = useState(false);

  const makeIntro = () => {
    setGenerated(true);
  };

  const sentences = () => {
    const result: { de: string; mr: string; pron: string }[] = [];

    if (mode === 'self') {
      result.push(
        { de: `Hallo! Ich heiße ${name || '[Name]'}.`, mr: 'नमस्कार! माझे नाव ' + (name || '[नाव]') + ' आहे.', pron: 'हालो! इश हायसे ...' },
        { de: `Ich bin ${age || '[Alter]'} Jahre alt.`, mr: 'मी ' + (age || '[वय]') + ' वर्षांचा/वर्षांची आहे.', pron: 'इश बिन ... यारे आल्ट.' },
        { de: `Ich komme aus ${city || '[Stadt]'}.`, mr: 'मी ' + (city || '[शहर]') + ' येथून आहे.', pron: 'इश कोमे आउस ...' },
        { de: `Ich studiere ${study || '[Studienfach]'}.`, mr: 'मी ' + (study || '[शिक्षण]') + ' शिकत आहे.', pron: 'इश श्टुडिअरे ...' },
        { de: `Meine Hobbys sind ${hobby || '[Hobbys]'}.`, mr: 'माझे छंद ' + (hobby || '[छंद]') + ' आहेत.', pron: 'मायने हॉबीस झिंट ...' },
        { de: 'Ich lerne Deutsch.', mr: 'मी जर्मन शिकत आहे.', pron: 'इश लर्ने डॉइच.' },
        { de: 'Vielen Dank!', mr: 'खूप धन्यवाद!', pron: 'फीलेन डांक!' }
      );
    }

    if (mode === 'family') {
      result.push(
        { de: `Meine Familie besteht aus ${family || '[Familienmitglieder]'}.`, mr: 'माझ्या कुटुंबात ' + (family || '[कुटुंबातील सदस्य]') + ' आहेत.', pron: 'मायने फामिलिये बेश्टेट आउस ...' },
        { de: 'Mein Vater ist sehr freundlich.', mr: 'माझे वडील खूप प्रेमळ आहेत.', pron: 'माइन फाटर इस्ट झेअर फ्रॉइंटलिश.' },
        { de: 'Meine Mutter ist sehr nett.', mr: 'माझी आई खूप चांगली आहे.', pron: 'मायने मुटर इस्ट झेअर नेट.' },
        { de: 'Wir lieben uns sehr.', mr: 'आम्ही एकमेकांवर खूप प्रेम करतो.', pron: 'वीर लीबेन उन्स झेअर.' },
        { de: 'Meine Familie ist mir sehr wichtig.', mr: 'माझे कुटुंब माझ्यासाठी खूप महत्त्वाचे आहे.', pron: 'मायने फामिलिये इस्ट मिया झेअर विश्टिश.' }
      );
    }

    if (mode === 'professional') {
      result.push(
        { de: `Guten Tag! Mein Name ist ${name || '[Name]'}.`, mr: 'नमस्कार! माझे नाव ' + (name || '[नाव]') + ' आहे.', pron: 'गूटन टाक! माइन नामा इस्ट ...' },
        { de: `Ich komme aus ${city || '[Stadt]'}.`, mr: 'मी ' + (city || '[शहर]') + ' येथून आहे.', pron: 'इश कोमे आउस ...' },
        { de: `Ich habe ${study || '[Ausbildung]'} studiert.`, mr: 'मी ' + (study || '[शिक्षण]') + ' चे शिक्षण घेतले आहे.', pron: 'इश हाबे ... श्टुडियर्ट.' },
        { de: `Meine Fähigkeiten sind ${skills || '[Fähigkeiten]'}.`, mr: 'माझी कौशल्ये ' + (skills || '[कौशल्ये]') + ' आहेत.', pron: 'मायने फेईख्काइटन झिंट ...' },
        { de: `Mein Ziel ist ${goal || '[Karriereziel]'}.`, mr: 'माझे ध्येय ' + (goal || '[करिअर ध्येय]') + ' आहे.', pron: 'माइन त्सील इस्ट ...' },
        { de: 'Ich bin motiviert und lernbereit.', mr: 'मी उत्साही आहे आणि नवीन गोष्टी शिकण्यास तयार आहे.', pron: 'इश बिन मोटिवीर्ट उंट लर्नबेऱाइट.' },
        { de: 'Vielen Dank für Ihre Zeit.', mr: 'तुमच्या वेळेबद्दल धन्यवाद.', pron: 'फीलेन डांक फ्युअर ईरे त्साइट.' }
      );
    }

    return result;
  };

  const speak = (text: string) => {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  const copy = () => {
    navigator.clipboard.writeText(sentences().map(s => s.de).join('\n'));
    alert('German introduction copied!');
  };

  return (
    <div className="grammar-page">
      <div className="panel">
        <span className="tag">GERMAN SPEAKING • A1–B2</span>
        <h2>🎤 Introduction Studio</h2>
        <p>स्वतःची, कुटुंबाची आणि Professional ओळख जर्मनमध्ये तयार करा.</p>

        <div className="tabs">
          <button className={mode === 'self' ? 'sel' : ''} onClick={() => {setMode('self');setGenerated(false)}}>Self Introduction</button>
          <button className={mode === 'family' ? 'sel' : ''} onClick={() => {setMode('family');setGenerated(false)}}>My Family</button>
          <button className={mode === 'professional' ? 'sel' : ''} onClick={() => {setMode('professional');setGenerated(false)}}>Job / Interview</button>
        </div>

        <h3>तुमची माहिती भरा</h3>

        <input placeholder="Full name / नाव" value={name} onChange={e => setName(e.target.value)} style={{width:'100%',marginBottom:10}} />

        {mode === 'self' && <>
          <input placeholder="Age / वय" value={age} onChange={e => setAge(e.target.value)} style={{width:'100%',marginBottom:10}} />
          <input placeholder="Study / शिक्षण" value={study} onChange={e => setStudy(e.target.value)} style={{width:'100%',marginBottom:10}} />
          <input placeholder="Hobbies / छंद" value={hobby} onChange={e => setHobby(e.target.value)} style={{width:'100%',marginBottom:10}} />
        </>}

        {mode === 'family' && <>
          <input placeholder="Family members / कुटुंबातील सदस्य" value={family} onChange={e => setFamily(e.target.value)} style={{width:'100%',marginBottom:10}} />
        </>}

        {mode === 'professional' && <>
          <input placeholder="Education / शिक्षण" value={study} onChange={e => setStudy(e.target.value)} style={{width:'100%',marginBottom:10}} />
          <input placeholder="Skills / कौशल्ये" value={skills} onChange={e => setSkills(e.target.value)} style={{width:'100%',marginBottom:10}} />
          <input placeholder="Career goal / करिअर ध्येय" value={goal} onChange={e => setGoal(e.target.value)} style={{width:'100%',marginBottom:10}} />
        </>}

        <input placeholder="City / शहर" value={city} onChange={e => setCity(e.target.value)} style={{width:'100%',marginBottom:15}} />

        <button className="primary" onClick={makeIntro}>Generate German Introduction →</button>
      </div>

      {generated && <section className="panel">
        <span className="tag">YOUR GERMAN INTRODUCTION</span>
        <h2>तुमचा परिचय 🇩🇪</h2>
        {sentences().map((s, i) => <div className="example" key={i}>
          <div>
            <b>{s.de}</b>
            <p>{s.mr}</p>
            <small>उच्चार: {s.pron}</small>
          </div>
          <button onClick={() => speak(s.de)}>🔊 ऐका</button>
        </div>)}
        <button className="primary" onClick={() => speak(sentences().map(s => s.de).join(' '))}>▶ Listen full introduction</button>
        <button className="secondary" onClick={copy}>Copy German Text</button>
      </section>}
    </div>
  );
}

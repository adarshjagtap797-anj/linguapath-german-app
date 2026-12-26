
import { useState } from 'react';

type Message = {
  role: 'user' | 'bot';
  text: string;
};

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: 'Hallo! 👋 मी तुमचा German AI Tutor आहे. मला German grammar, translation किंवा conversation बद्दल विचारा!'
    }
  ]);

  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!question.trim() || loading) return;

    const userMessage = question.trim();

    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setQuestion('');
    setLoading(true);
console.log('Sending message to AI...');
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server error');
      }

      setMessages(prev => [
        ...prev,
        { role: 'bot', text: data.reply }
      ]);
    } catch (error) {
  console.error('Chatbot error:', error);
      setMessages(prev => [
        ...prev,
        {
          role: 'bot',
          text: 'Chatbot server अजून connect झालेला नाही. आपण पुढच्या step मध्ये AI backend जोडू.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grammar-page">
      <div className="panel">
        <h2>🤖 German AI Tutor</h2>
        <p>Ask anything about German — Marathi मध्ये समजून घ्या!</p>

        <div style={{
          height: '400px',
          overflowY: 'auto',
          padding: '12px',
          margin: '15px 0',
          background: 'rgba(128,128,128,0.08)',
          borderRadius: '12px'
        }}>
          {messages.map((msg, index) => (
            <div key={index} style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '12px'
            }}>
              <div style={{
                maxWidth: '80%',
                padding: '12px',
                borderRadius: '12px',
                background: msg.role === 'user' ? '#2457a7' : 'rgba(128,128,128,0.18)',
                color: msg.role === 'user' ? 'white' : 'inherit'
              }}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && <p>AI विचार करत आहे...</p>}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') sendMessage();
            }}
            placeholder="Ask in Marathi, English or German..."
            style={{ flex: 1, minWidth: 0 }}
          />
          <button className="primary" onClick={sendMessage} disabled={loading}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}


import { useState } from 'react';
import { supabase } from './supabase';

type Props = {
  onLogin: () => void;
};

export default function Auth({ onLogin }: Props) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name }
          }
        });

        if (error) throw error;

        if (data.session) {
          onLogin();
        } else {
          setMessage('Signup successful! Email verification link तपासा.');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;
        onLogin();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grammar-page">
      <div className="panel" style={{ maxWidth: 440, margin: '50px auto' }}>
        <h2>🇩🇪 LinguaPath Academy</h2>
        <p>{mode === 'login' ? 'Welcome back! Login करा.' : 'नवीन student account तयार करा.'}</p>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <input
              placeholder="Full name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              style={{ width: '100%', marginBottom: 12 }}
            />
          )}

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ width: '100%', marginBottom: 12 }}
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength={6}
            required
            style={{ width: '100%', marginBottom: 12 }}
          />

          <button className="primary" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        {message && <p style={{ marginTop: 15 }}>{message}</p>}

        <button
          className="secondary"
          style={{ marginTop: 15 }}
          onClick={() => {
            setMode(mode === 'login' ? 'signup' : 'login');
            setMessage('');
          }}
        >
          {mode === 'login' ? 'New student? Sign up' : 'Already have account? Login'}
        </button>
      </div>
    </div>
  );
}

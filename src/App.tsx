import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000';

interface UserProfile {
  id: number;
  email: string;
  createdAt: string;
}

export function App() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          handleLogout();
          return;
        }

        const data = await res.json();
        setUser(data.user);
      } catch {
        setError('Impossibile contattare il server backend (porta 3000).');
      }
    };

    fetchProfile();
  }, [token]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    const endpoint = isRegisterMode ? '/register' : '/login';

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Errore durante la richiesta');
        setLoading(false);
        return;
      }

      if (isRegisterMode) {
        setSuccessMsg('Registrazione completata! Ora puoi effettuare il login.');
        setIsRegisterMode(false);
        setPassword('');
      } else {
        localStorage.setItem('token', data.token);
        setToken(data.token);
        setEmail('');
        setPassword('');
      }
    } catch {
      setError('Errore di rete: verifica che il server backend sia avviato.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setError(null);
    setSuccessMsg(null);
  };

  if (token && user) {
    return (
      <div className="container">
        <div className="card">
          <div className="badge">Autenticato via JWT</div>
          <h1>Dashboard Utente</h1>
          <p className="subtitle">Dati recuperati dalla rotta protetta <code>GET /me</code></p>

          <div className="profile-box">
            <p><strong>ID Utente:</strong> #{user.id}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Account creato il:</strong> {new Date(user.createdAt).toLocaleString('it-IT')}</p>
          </div>

          <button onClick={handleLogout} className="btn-danger">
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>{isRegisterMode ? 'Crea un account' : 'Accedi'}</h1>
        <p className="subtitle">
          {isRegisterMode
            ? 'Registrati sul database SQLite tramite POST /register'
            : 'Inserisci le tue credenziali per ottenere un token JWT'}
        </p>

        {error && <div className="alert error">{error}</div>}
        {successMsg && <div className="alert success">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              placeholder="nome@esempio.it"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              placeholder="Minimo 6 caratteri"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Attendere...' : isRegisterMode ? 'Registrati' : 'Accedi'}
          </button>
        </form>

        <button
          type="button"
          className="btn-link"
          onClick={() => {
            setIsRegisterMode(!isRegisterMode);
            setError(null);
            setSuccessMsg(null);
          }}
        >
          {isRegisterMode
            ? 'Hai già un account? Accedi'
            : 'Non hai un account? Registrati'}
        </button>
      </div>
    </div>
  );
}

export default App;
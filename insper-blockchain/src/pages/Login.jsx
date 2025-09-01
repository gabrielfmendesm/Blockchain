import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Contents.css';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(username, password);
      navigate('/contents');
    } catch (err) {
      setError('Credenciais inválidas ou erro no servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contents-wrapper login-wrapper">
      <div className="contents-orbs" aria-hidden="true">
        <div className="contents-orb contents-orb--1" />
        <div className="contents-orb contents-orb--2" />
        <div className="contents-orb contents-orb--3" />
        <div className="contents-orb contents-orb--4" />
      </div>
      <div className="contents" style={{ minHeight: 'calc(100vh - var(--header-safe-offset, 0px))' }}>
        <h1 className="contents__title">Área Administrativa</h1>
        <p className="contents__subtitle">Acesse para publicar e gerenciar conteúdos</p>
        <div className="contents__container" style={{ maxWidth: 520, margin: '0 auto' }}>
          <form onSubmit={onSubmit} className="login-form">
            <div className="login-item" style={{ '--delay': '0.95s' }}>
              <label className="login-label">Usuário</label>
              <input className="login-input" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>
            <div className="login-item" style={{ '--delay': '1.1s' }}>
              <label className="login-label">Senha</label>
              <input className="login-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && (
              <div className="login-item login-error" style={{ '--delay': '1.25s' }}>{error}</div>
            )}
            <div className="login-item login-actions" style={{ '--delay': error ? '1.4s' : '1.25s' }}>
              <button type="submit" className="btn btn--primary" disabled={loading}>
                {loading ? 'Entrando…' : 'Entrar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

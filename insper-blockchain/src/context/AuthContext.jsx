import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';


const API_BASE = 'http://localhost:8000/api';
const TOKEN_KEY = 'auth.token';

const AuthContext = createContext({
  token: null,
  isAdmin: false,
  username: null,
  login: async () => {},
  logout: () => {},
  authFetch: async (input, init) => fetch(input, init),
});

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [username, setUsername] = useState(null);
  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (!saved) { setBootstrapped(true); return; }
    setToken(saved);
    fetch(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${saved}` }
    }).then(async (r) => {
      if (!r.ok) throw new Error('unauthorized');
      const data = await r.json();
      setIsAdmin(!!data?.is_admin);
      setUsername(data?.username || null);
    }).catch(() => {
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setIsAdmin(false);
      setUsername(null);
    }).finally(() => setBootstrapped(true));
  }, []);

  const login = async (username, password) => {
    const resp = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!resp.ok) {
      const msg = await resp.text();
      throw new Error(msg || 'Falha no login');
    }
    const { access_token } = await resp.json();
    localStorage.setItem(TOKEN_KEY, access_token);
    setToken(access_token);
    setIsAdmin(true);
    const me = await fetch(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${access_token}` }
    });
    if (me.ok) {
      const data = await me.json();
      setIsAdmin(!!data?.is_admin);
      setUsername(data?.username || null);
    } else {
      setIsAdmin(false);
      setUsername(null);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setIsAdmin(false);
    setUsername(null);
    navigate('/');
  };

  const authFetch = async (input, init = {}) => {
    const headers = new Headers(init.headers || {});
    if (token) headers.set('Authorization', `Bearer ${token}`);
    const resp = await fetch(input, { ...init, headers });
    if (resp.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setIsAdmin(false);
      setUsername(null);
      navigate('/login');
    }
    return resp;
  };

  const value = useMemo(() => ({ token, isAdmin, username, login, logout, authFetch, bootstrapped }), [token, isAdmin, username]);
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

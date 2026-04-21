import { createContext, useState, useEffect } from 'react';
import api from '../services/api'; // Useful for real API integration

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUser = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Real API call: const res = await api.get('/auth/me'); setUser(res.data);
        
        // Mocking successful token load for demonstration
        setUser({ id: 1, name: 'John Doe', email: 'john@example.com' });
      } catch (err) {
        console.error(err);
        localStorage.removeItem('token');
        setUser(null);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadUser();
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      // Real API: const res = await api.post('/auth/login', { email, password });
      // localStorage.setItem('token', res.data.token);
      // await loadUser();
      
      // Mock login
      if (email && password) {
        localStorage.setItem('token', 'mock-jwt-token-123');
        setUser({ id: 1, name: 'John Doe', email });
        return true;
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      return false;
    }
  };

  const signup = async (name, email, password) => {
    try {
      setError(null);
      // Real API: await api.post('/auth/signup', { name, email, password });
      
      // Mock signup -> login
      return await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

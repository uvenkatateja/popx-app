import { useState, useCallback, useMemo, useEffect } from 'react';
import { STORAGE_KEYS } from '../constants';

const useAuthHook = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      setUser(null);
    }
  }, []);

  const login = useCallback((email, password) => {
    let loggedInUser = { fullName: 'User', email }; // Fallback

    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.email === email) {
          loggedInUser = parsed;
        }
      }
    } catch {
      // No-op — still proceed
    }
    
    setUser(loggedInUser);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(loggedInUser));
    localStorage.setItem(STORAGE_KEYS.SESSION, 'true');
    return true;
  }, []);

  const register = useCallback((formData) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(formData));
    localStorage.setItem(STORAGE_KEYS.SESSION, 'true');
    setUser(formData);
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    setUser(null);
  }, []);

  const updateUser = useCallback((newData) => {
    setUser((prev) => {
      const updated = { ...prev, ...newData };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isAuthenticated = useMemo(() => {
    return localStorage.getItem(STORAGE_KEYS.SESSION) === 'true';
  }, [user]);

  return { user, login, register, logout, updateUser, isAuthenticated };
};

export default useAuthHook;

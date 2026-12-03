import { useCallback, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import { loginUser } from '../api/authApi';

export const AUTH_STORAGE_KEY = 'recipes-app:user';

// Restores the user saved in sessionStorage (id, name, email - no password).
function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.id != null && parsed.email) {
      return { id: parsed.id, name: parsed.name, email: parsed.email };
    }
  } catch {
    // Corrupted entry - fall through and treat as logged out.
  }
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
  return null;
}

export function AuthProvider({ children }) {
  // Lazy initializer restores the session synchronously before the first render,
  // so protected routes never redirect a logged-in user by mistake.
  const [user, setUser] = useState(readStoredUser);
  // Kept in the context API so ProtectedRoute also works with an async restore.
  const isLoading = false;

  // Verifies credentials against the server and stores the public user data.
  const login = useCallback(async (email, password) => {
    const publicUser = await loginUser(email, password);
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(publicUser));
    setUser(publicUser);
    return publicUser;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      login,
      logout,
    }),
    [user, isLoading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

import { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../api/auth.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  // Vraagt de API wie er is ingelogd (GET /api/auth/me).
  // 401 betekent: niemand ingelogd.
  async function refreshUser() {
    try {
      const current = await authApi.getMe();
      setUser(current);
    } catch {
      setUser(null);
    } finally {
      setChecking(false);
    }
  }

  // Na het laden of verversen van de pagina: aanmeldstatus ophalen
  useEffect(() => {
    refreshUser();
  }, []);

  async function login(credentials) {
    await authApi.login(credentials); // de API zet de cookie
    await refreshUser();
  }

  async function logout() {
    try {
      await authApi.logout();
    } catch {
      // Was de sessie al verlopen? Dan zijn we toch al uitgelogd.
    }
    setUser(null);
  }

  // Alleen Editor en Admin zien beheerknoppen.
  // De API controleert de rol bij elke schrijfactie opnieuw.
  const canEdit =
    user?.roles.some(role => ["Editor", "Admin"].includes(role)) ?? false;

  return (
    <AuthContext.Provider value={{ user, checking, canEdit, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
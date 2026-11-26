import { createContext, useContext, useEffect, useState } from "react";
import { session, signOut } from "../services/api";
const Context = createContext(null);
export const useAuth = () => useContext(Context);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  async function checkAuth() {
    try {
      const data = await session();
      setUser(data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    const clear = () => setUser(null);
    window.addEventListener("session-ended", clear);
    checkAuth().catch(clear);
    return () => window.removeEventListener("session-ended", clear);
  }, []);
  async function logout() {
    await signOut();
    setUser(null);
  }
  return (
    <Context.Provider
      value={{
        user,
        role: user?.role,
        loading,
        isAuthenticated: !!user,
        login: checkAuth,
        checkAuth,
        logout,
      }}
    >
      {children}
    </Context.Provider>
  );
}

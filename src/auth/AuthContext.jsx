import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import API, { onSignedOut } from "../api/api";

const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

/** status: "loading", "signedIn", "signedOut", or "error" when the backend can't be reached. */
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ status: "loading", email: null });

  const refresh = useCallback(async () => {
    try {
      const res = await API.get("/auth/me");
      setAuth({ status: "signedIn", email: res.data.email });
      return true;
    } catch (e) {
      setAuth({ status: e.response?.status === 401 ? "signedOut" : "error", email: null });
      return false;
    }
  }, []);

  useEffect(() => {
    onSignedOut(() => setAuth({ status: "signedOut", email: null }));
    refresh();
  }, [refresh]);

  const value = useMemo(() => ({
    ...auth,
    retry() {
      setAuth({ status: "loading", email: null });
      refresh();
    },
    async login(email, password) {
      await API.post("/auth/login", { email, password });
      if (!(await refresh())) throw new Error("The browser did not keep the login cookie");
    },
    async logout() {
      await API.post("/auth/logout");
      setAuth({ status: "signedOut", email: null });
    },
  }), [auth, refresh]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

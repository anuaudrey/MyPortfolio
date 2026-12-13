import { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { adminApi, getToken, setToken, removeToken } from "../services/adminApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setAuthToken] = useState(() => getToken());
  const [loading, setLoading] = useState(() => Boolean(getToken()));
  const [sessionError, setSessionError] = useState("");
  const sessionVersion = useRef(0);

  const logout = useCallback(() => {
    sessionVersion.current += 1;
    removeToken();
    setAuthToken(null);
    setUser(null);
    setLoading(false);
    setSessionError("");
  }, []);

  useEffect(() => {
    function handleUnauthorized() {
      logout();
      setSessionError("Your session is no longer valid. Please sign in again.");
    }

    function handleStorage(event) {
      if (event.key === "portfolio_token" || event.key === null) {
        sessionVersion.current += 1;
        setUser(null);
        setAuthToken(getToken());
        setLoading(Boolean(getToken()));
      }
    }

    window.addEventListener("portfolio:unauthorized", handleUnauthorized);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("portfolio:unauthorized", handleUnauthorized);
      window.removeEventListener("storage", handleStorage);
    };
  }, [logout]);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const version = sessionVersion.current;

    async function restoreSession() {
      setLoading(true);

      try {
        const currentUser = await adminApi.getCurrentUser(controller.signal);

        if (!controller.signal.aborted && version === sessionVersion.current) {
          setUser(currentUser);
          setSessionError("");
        }
      } catch (error) {
        if (controller.signal.aborted || version !== sessionVersion.current) {
          return;
        }

        logout();
        setSessionError(error.status === 401 ? "Your session has expired. Please sign in again." : "Unable to verify your session. Please sign in again.");
      } finally {
        if (!controller.signal.aborted && version === sessionVersion.current) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    return () => controller.abort();
  }, [token, logout]);

  async function login(email, password) {
    const version = ++sessionVersion.current;
    const result = await adminApi.signin({ email, password });

    if (version !== sessionVersion.current) {
      throw new Error("The sign-in request was cancelled.");
    }

    if (!result?.token || !result?.user) {
      throw new Error("Invalid authentication response.");
    }

    setToken(result.token);
    setAuthToken(result.token);
    setUser(result.user);
    setSessionError("");
    setLoading(false);

    return result.user;
  }

  async function signup(data) {
    return adminApi.signup(data);
  }

  async function refreshUser() {
    const version = sessionVersion.current;
    const currentUser = await adminApi.getCurrentUser();

    if (version === sessionVersion.current) {
      setUser(currentUser);
    }

    return currentUser;
  }

  const value = {
    user,
    token,
    loading,
    sessionError,
    isAuthenticated: Boolean(user && token),
    login,
    signup,
    logout,
    refreshUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}
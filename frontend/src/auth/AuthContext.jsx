import { createContext, useContext, useEffect, useState } from "react";
import * as api from "../api.js";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(() => Boolean(api.getToken()));
    function logout() { api.setToken(null); setUser(null); setChecking(false); }
    useEffect(() => {
        let ignore = false;
        api.setUnauthorizedHandler(() => { api.setToken(null); setUser(null); setChecking(false); });
        const token = api.getToken();
        if (token) {
            api.fetchMe().then(data => {
                if (!ignore && token === api.getToken()) setUser(data);
            }).catch(() => {
                if (!ignore && token === api.getToken()) { api.setToken(null); setUser(null); }
            }).finally(() => { if (!ignore) setChecking(false); });
        }
        return () => { ignore = true; api.setUnauthorizedHandler(() => {}); };
    }, []);
    async function login(email, password) {
        const result = await api.login(email, password);
        api.setToken(result.token); setUser(result.user); setChecking(false);
    }
    async function register(name, email, password) {
        const result = await api.register(name, email, password);
        api.setToken(result.token); setUser(result.user); setChecking(false);
    }
    return <AuthContext.Provider value={{ user, checking, login, register, logout }}>{children}</AuthContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("AuthProvider is required.");
    return context;
}

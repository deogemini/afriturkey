import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { adminApi } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(undefined);

    useEffect(() => {
        adminApi
            .get('me')
            .then((res) => setUser(res.data))
            .catch(() => setUser(null));
        const onUnauthorized = () => setUser(null);
        window.addEventListener('admin:unauthorized', onUnauthorized);
        return () => window.removeEventListener('admin:unauthorized', onUnauthorized);
    }, []);

    const login = useCallback(async (credentials) => {
        const res = await adminApi.post('login', credentials);
        setUser(res.data);
    }, []);

    const logout = useCallback(async () => {
        await adminApi.post('logout');
        setUser(null);
    }, []);

    return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}

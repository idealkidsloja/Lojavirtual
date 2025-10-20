// ARQUIVO: src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import { getToken, logout as authLogout, login as authLogin } from '../services/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(getToken());
    const isLoggedIn = !!token;

    useEffect(() => {
        // Garante que o estado está sincronizado com o localStorage
        setToken(getToken());
    }, []);

    const login = async (email, senha) => {
        const result = await authLogin(email, senha);
        if (result.success) {
            setToken(result.token);
        }
        return result;
    };

    const logout = () => {
        authLogout();
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ token, isLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
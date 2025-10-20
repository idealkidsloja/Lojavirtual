// ARQUIVO: src/services/auth.js
import api from './api';

export const login = async (email, senha) => {
    try {
        const response = await api.post('/api/usuarios/login', { email, senha });
        const token = response.data.token;

        if (token) {
            localStorage.setItem('userToken', token);
            // Retorna dados para que o AuthContext saiba que deu certo
            return { success: true, token };
        }
        return { success: false, message: "Token não recebido." };
    } catch (error) {
        return { 
            success: false, 
            message: error.response?.data?.message || "Credenciais inválidas ou erro de rede." 
        };
    }
};

export const logout = () => {
    localStorage.removeItem('userToken');
    // ...
};

export const getToken = () => {
    return localStorage.getItem('userToken');
};
// ARQUIVO: src/services/api.js
import axios from 'axios';

// 1. Ação Crítica: Use um valor padrão (fallback) se a variável for undefined
// O valor padrão é a porta do seu backend (http://localhost:3000) mais o prefixo /api
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

// Adicione um log para conferência
console.log("Axios Base URL Carregada:", BASE_URL);

const api = axios.create({
    baseURL: BASE_URL,
});

export default api;
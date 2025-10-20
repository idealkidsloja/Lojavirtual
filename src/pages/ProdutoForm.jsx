import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api'; // <--- ONDE O ERRO ESTÁ SENDO DISPARADO

export default function ProdutoForm() {
    const { id } = useParams();
    // ... (restante dos hooks)
    
    useEffect(() => {
        // CORREÇÃO CRÍTICA: Verifica se a baseURL da API é válida antes de chamar
        // Isso evita que o código tente usar 'api' se a baseURL for 'undefined'.
        if (!api.defaults.baseURL) {
            console.error("VITE_API_URL não carregada. A busca foi ignorada.");
            return; 
        }

        if (id) {
            // Se estiver editando, carrega o produto
            // NOTA: Seus endpoints de admin são prefixados com /api/admin/produtos
            // Vou manter o seu caminho por enquanto (/api/produtos) para não introduzir o requisito de autenticação.
            api.get(`/api/produtos/${id}`).then(({ data }) => {
                // ... (seu código)
            }).catch(err => {
                // ...
            });
        }
    }, [id]);

    // ... (restante do código)
}
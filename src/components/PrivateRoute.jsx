import React from 'react';
    import { Navigate, Outlet } from 'react-router-dom';
    import { useAuth } from '../context/AuthContext'; 

    // Este componente verifica se o usuário está logado. 
    // Se não estiver, redireciona para a página de Login.
    export default function PrivateRoutes() {
        // Pega o status de login do nosso contexto
        const { isLoggedIn } = useAuth(); 

        // Se estiver logado, renderiza o componente filho (Outlet)
        // Se não estiver, redireciona para a página de /login
        return isLoggedIn ? <Outlet /> : <Navigate to="/login" />;
    }
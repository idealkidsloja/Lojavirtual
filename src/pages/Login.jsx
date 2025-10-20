import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// CORREÇÃO AQUI: Mudando de '../contexts/AuthContext' para '../context/AuthContext' (singular)
import { useAuth } from '../contexts/AuthContext'; 

// Importa a função de login do serviço, embora o hook useAuth já a forneça
// import { login } from '../services/auth'; 

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const navigate = useNavigate();
    // Usa o hook para acessar a função de login e o status
    const { login, isLoggedIn } = useAuth(); 

    // Se o usuário já estiver logado, redireciona imediatamente
    if (isLoggedIn) {
        navigate('/');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');

        const resultado = await login(email, senha); // Chama a função do AuthContext

        if (resultado.success) {
            // Se o login for bem-sucedido, redirecione para a página inicial
            navigate('/');
        } else {
            setErro(resultado.message || 'Erro ao fazer login. Credenciais inválidas?');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-2xl transition duration-500 hover:shadow-lg">
                <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800">Acesse sua conta</h2>
                {erro && (
                    <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                        {erro}
                    </p>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <input
                            type="email"
                            placeholder="E-mail de Cadastro"
                            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Senha"
                            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold p-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-[1.01]"
                    >
                        Entrar na Loja
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-600">
                    Novo por aqui? <Link to="/register" className="text-blue-600 font-medium hover:text-blue-800 transition duration-150">Crie sua conta</Link>
                </p>
                <p className="mt-2 text-center text-sm">
                    <Link to="/esqueci-senha" className="text-gray-500 hover:text-gray-700 transition duration-150">Esqueceu a senha?</Link>
                </p>
            </div>
        </div>
    );
}
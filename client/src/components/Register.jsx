// client/src/components/Register.jsx (ATUALIZADO com shopName)

import React, { useState } from 'react';

export default function Register({ onAuthSuccess, onSwitchToLogin }) {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [shopName, setShopName] = useState(''); // NOVO ESTADO
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const API_REGISTER_URL = "http://localhost:4000/api/register";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const response = await fetch(API_REGISTER_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                // ENVIANDO O NOVO CAMPO shopName
                body: JSON.stringify({ username, email, password, shopName }), 
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('adminToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user)); 
                setSuccess(true);
                // Dá um pequeno delay para a mensagem de sucesso aparecer antes de logar
                setTimeout(() => onAuthSuccess(true), 1000); 
            } else {
                setError(data.message || 'Falha ao registrar.');
            }
        } catch (err) {
            setError('Erro de conexão com o servidor. Verifique o Terminal A.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-2xl mt-10">
            <h2 className="text-3xl font-bold mb-6 text-indigo-800 text-center">
                Cadastro de Lojista
            </h2>
            <form onSubmit={handleSubmit}>
                
                {/* NOVO CAMPO: Nome da Loja */}
                <div className="mb-4">
                    <label htmlFor="shopName" className="block text-gray-700 font-semibold mb-2">Nome da Loja (Público)</label>
                    <input
                        type="text"
                        id="shopName"
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                
                <div className="mb-4">
                    <label htmlFor="username" className="block text-gray-700 font-semibold mb-2">Nome de Usuário</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">Senha</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength="6"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                
                {error && (
                    <p className="text-red-600 mb-4 text-center font-medium">{error}</p>
                )}
                {success && (
                    <p className="text-green-600 mb-4 text-center font-medium">
                        ✅ Sucesso! Loja cadastrada. Redirecionando...
                    </p>
                )}

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-200 disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? 'Cadastrando...' : 'Registrar Loja'}
                </button>
            </form>
            
            <p className="mt-4 text-center text-sm">
                Já tem conta?{' '}
                <button
                    onClick={() => onSwitchToLogin()}
                    className="text-indigo-600 hover:underline font-medium"
                >
                    Fazer Login
                </button>
            </p>
        </div>
    );
}
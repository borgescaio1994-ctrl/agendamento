// client/src/components/Login.jsx (Atualizado para Login JWT)

import React, { useState } from 'react';

export default function Login({ onAuthSuccess, onSwitchToRegister }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const API_LOGIN_URL = "http://localhost:4000/api/login";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(API_LOGIN_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }), // Enviamos email e senha
            });

            const data = await response.json();

            if (response.ok) {
                // Login bem-sucedido
                localStorage.setItem('adminToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                onAuthSuccess(true); 
            } else {
                setError(data.message || 'Login falhou. Verifique email e senha.');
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
                Login do Lojista
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                        disabled={loading}
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
                        Senha
                    </label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                        disabled={loading}
                    />
                </div>
                
                {error && (
                    <p className="text-red-600 mb-4 text-center font-medium">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition duration-200 disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? 'Entrando...' : 'Fazer Login'}
                </button>
            </form>
            
            <p className="mt-4 text-center text-sm">
                Não tem loja cadastrada?{' '}
                <button
                    onClick={() => onSwitchToRegister()}
                    className="text-green-600 hover:underline font-medium"
                >
                    Criar conta
                </button>
            </p>
        </div>
    );
}
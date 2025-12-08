// client/src/components/ClientAuth.jsx (Tela de Login/Registro para o Cliente)

import React, { useState } from 'react';

// Recebe onAuthSuccess (para notificar o App.jsx) e onCancel (para voltar ao seletor)
export default function ClientAuth({ onAuthSuccess, onCancel }) {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const API_URL = isLogin 
        ? "http://localhost:4000/api/client/login" 
        : "http://localhost:4000/api/client/register";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        
        const payload = isLogin 
            ? { email, password } 
            : { name, email, password };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                // Guarda o token e os dados do cliente no localStorage
                localStorage.setItem('clientToken', data.token);
                localStorage.setItem('clientUser', JSON.stringify(data.client));
                
                setName('');
                setEmail('');
                setPassword('');
                // Notifica o componente pai (App.jsx via BookingForm) sobre o sucesso
                onAuthSuccess(data.client); 
            } else {
                setError(data.message || 'Falha na autenticação.');
            }
        } catch (err) {
            setError('Erro de conexão com o servidor.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg mt-8">
            <h2 className="text-2xl font-bold mb-4 text-center text-indigo-700">
                {isLogin ? 'Faça Login' : 'Crie Sua Conta'} para Agendar
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                
                {!isLogin && (
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Seu Nome</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required 
                               className="w-full p-3 border border-gray-300 rounded-lg" />
                    </div>
                )}
                
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required 
                           className="w-full p-3 border border-gray-300 rounded-lg" />
                </div>
                
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Senha</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required 
                           className="w-full p-3 border border-gray-300 rounded-lg" />
                </div>
                
                {error && <p className="text-red-600 pt-2 text-center">{error}</p>}
                
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
                    disabled={loading}
                >
                    {loading ? 'Processando...' : (isLogin ? 'Entrar' : 'Criar Conta')}
                </button>
            </form>
            
            <div className="mt-4 text-center">
                <button 
                    onClick={() => {
                        setIsLogin(prev => !prev);
                        setError(null); // Limpa erros ao trocar de modo
                    }}
                    className="text-indigo-600 hover:text-indigo-800 text-sm"
                >
                    {isLogin ? 'Não tem conta? Registre-se!' : 'Já tem conta? Faça Login.'}
                </button>
            </div>
            
            <div className="mt-4 text-center">
                <button 
                    onClick={onCancel} // Chama a função que volta para o seletor no App.jsx
                    className="text-gray-500 hover:text-gray-700 text-sm"
                >
                    &larr; Cancelar e Voltar
                </button>
            </div>
        </div>
    );
}
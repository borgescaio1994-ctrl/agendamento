// client/src/components/CustomerStatus.jsx

import React, { useState } from 'react';

export default function CustomerStatus() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [agendamento, setAgendamento] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const API_STATUS_URL = "http://localhost:4000/api/check-status";

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmado':
                return 'text-green-700 bg-green-200 border-green-700';
            case 'Pendente':
                return 'text-yellow-700 bg-yellow-200 border-yellow-700';
            case 'Concluído': 
                return 'text-blue-700 bg-blue-200 border-blue-700';
            default:
                return 'text-gray-700 bg-gray-200 border-gray-700';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setAgendamento(null);
        setError(null);

        try {
            const response = await fetch(API_STATUS_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email }),
            });

            if (response.ok) {
                const data = await response.json();
                setAgendamento(data);
                setError(null);
            } else {
                const errorData = await response.json();
                setError(errorData.message || 'Erro ao consultar status.');
            }
        } catch (err) {
            setError('Erro de conexão. Verifique se o Terminal A está rodando.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-2xl mb-12">
            <h3 className="text-2xl font-bold mb-6 text-indigo-800 border-b pb-2">
                Consulta Rápida de Status
            </h3>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-1">Nome Completo</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                <div className="md:col-span-2 mt-2">
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
                        disabled={loading}
                    >
                        {loading ? 'Buscando...' : 'Consultar Status'}
                    </button>
                </div>
            </form>

            {/* Exibição do Resultado */}
            <div className="mt-8">
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center" role="alert">
                        <p>{error}</p>
                    </div>
                )}
                
                {agendamento && (
                    <div className="p-5 border-2 rounded-xl shadow-lg">
                        <h4 className="text-xl font-semibold mb-3 text-gray-800">Seu Agendamento:</h4>
                        <p className="mb-2">Serviço: **{agendamento.service}**</p>
                        <p className="mb-3">Data: **{agendamento.date} às {agendamento.time}**</p>
                        
                        <p className={`text-lg font-extrabold px-3 py-2 rounded-lg border-2 inline-block ${getStatusColor(agendamento.status)}`}>
                            STATUS: {agendamento.status.toUpperCase()}
                        </p>
                        
                        {agendamento.status === 'Pendente' && (
                            <p className="mt-3 text-sm text-yellow-600">
                                Seu agendamento aguarda a confirmação do administrador da loja.
                            </p>
                        )}
                        {agendamento.status === 'Confirmado' && (
                            <p className="mt-3 text-sm text-green-600">
                                ✅ Seu agendamento está **confirmado**! Aguardamos você.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
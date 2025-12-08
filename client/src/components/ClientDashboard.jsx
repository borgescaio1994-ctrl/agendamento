// client/src/components/ClientDashboard.jsx (NOVO ARQUIVO)

import React, { useState, useEffect } from 'react';

export default function ClientDashboard({ client, onLogout }) {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    const API_URL = "http://localhost:4000/api/client/appointments"; // Novo endpoint (assumido)

    // Efeito para buscar os agendamentos do cliente
    useEffect(() => {
        const fetchAppointments = async () => {
            setLoading(true);
            const token = localStorage.getItem('clientToken');
            if (!token) {
                setMessage('Erro: Token de cliente não encontrado.');
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(API_URL, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setAppointments(data);
                } else {
                    // Tratar erro, e.g., token inválido
                    setMessage('Falha ao carregar agendamentos. Faça login novamente.');
                    onLogout(); 
                }
            } catch (err) {
                setMessage('Erro de conexão ao buscar agendamentos.');
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, [onLogout]);
    
    // Simulação da função de cancelamento (requer implementação no backend)
    const handleCancel = async (id) => {
        setMessage(`Cancelando agendamento ${id}...`);
        
        // Simulação de chamada de API
        // const token = localStorage.getItem('clientToken');
        // await fetch(`${API_URL}/${id}/cancel`, { method: 'POST', headers: { 'Authorization': `Bearer ${token}` } });
        
        // Simulação de sucesso no frontend
        setAppointments(prev => prev.filter(app => app._id !== id));
        setMessage('Agendamento cancelado com sucesso! (Funcionalidade simulada)');
    }

    if (!client) {
        return <p className="text-center mt-10 text-red-500">Acesso negado. Por favor, faça login.</p>;
    }

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-extrabold text-indigo-700 mb-2">
                Bem-vindo(a), {client.name.split(' ')[0]}!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
                Aqui estão seus agendamentos.
            </p>
            
            {message && <p className={`mb-4 p-3 rounded ${message.includes('sucesso') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{message}</p>}

            {loading ? (
                <p className="text-center text-gray-500">Carregando seus agendamentos...</p>
            ) : appointments.length === 0 ? (
                <p className="text-center p-8 border-dashed border-2 border-gray-300 rounded-lg">
                    Você ainda não tem agendamentos ativos.
                </p>
            ) : (
                <div className="space-y-4">
                    {appointments.map((app) => (
                        <div key={app._id} className="bg-gray-50 p-4 rounded-lg flex justify-between items-center border border-gray-200">
                            <div>
                                <p className="font-bold text-gray-800">{app.service} - <span className="text-indigo-600">{app.shopName || 'Loja Desconhecida'}</span></p>
                                <p className="text-sm text-gray-500">
                                    Dia: {app.date} às {app.time}
                                </p>
                            </div>
                            <button
                                onClick={() => handleCancel(app._id)}
                                className="bg-red-500 text-white text-sm py-2 px-4 rounded hover:bg-red-600 transition"
                            >
                                Cancelar
                            </button>
                        </div>
                    ))}
                </div>
            )}
            
            <div className="mt-8 text-center">
                <button
                    onClick={onLogout}
                    className="text-gray-500 hover:text-gray-700 text-sm underline"
                >
                    Fazer Logout (na parte inferior)
                </button>
            </div>
        </div>
    );
}
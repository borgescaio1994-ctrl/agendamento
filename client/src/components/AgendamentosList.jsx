// client/src/components/AgendamentosList.jsx (CÓDIGO CORRIGIDO)

import React, { useEffect, useState } from 'react';

// O componente agora recebe o refreshTrigger do pai (AdminDashboard)
export default function AgendamentosList({ refreshTrigger }) { 
    const [agendamentos, setAgendamentos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // A chave de atualização (refreshKey) é substituída pela prop refreshTrigger
    // const [refreshKey, setRefreshKey] = useState(0); 

    const API_LIST_URL = "http://localhost:4000/api/agendamentos";
    const API_DELETE_URL = "http://localhost:4000/api/agendar"; // Base para DELETE

    const fetchAgendamentos = async () => {
        setLoading(true);
        setError(null);
        
        // 1. OBTÉM O TOKEN DO LOJISTA
        const adminToken = localStorage.getItem('adminToken'); 
        if (!adminToken) {
            setError("Token de autenticação não encontrado. Faça login novamente.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(API_LIST_URL, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    // 2. INCLUI O TOKEN NO CABEÇALHO DE AUTORIZAÇÃO (CRUCIAL!)
                    'Authorization': `Bearer ${adminToken}`, 
                },
            });
            
            if (response.status === 401) {
                // Se for 401, o token expirou ou é inválido
                throw new Error("Sessão expirada ou acesso negado. (401)"); 
            }
            
            if (!response.ok) {
                throw new Error(`Erro HTTP! Status: ${response.status}`);
            }
            
            const data = await response.json();
            setAgendamentos(data);
        } catch (err) {
            console.error("Erro ao buscar dados da API:", err);
            setError(`Falha ao carregar a lista de agendamentos. ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    // Altere a dependência para refreshTrigger (vindo do pai)
    useEffect(() => {
        fetchAgendamentos();
    }, [refreshTrigger]); 

    const handleDelete = async (id) => {
        if (!window.confirm("Tem certeza que deseja deletar este agendamento?")) {
            return;
        }

        const adminToken = localStorage.getItem('adminToken'); 

        try {
            const response = await fetch(`${API_DELETE_URL}/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    // 3. INCLUI O TOKEN TAMBÉM NO DELETE (CRUCIAL!)
                    'Authorization': `Bearer ${adminToken}`, 
                },
            });

            if (response.ok) {
                alert("Agendamento deletado com sucesso!");
                // Usa a prop refreshTrigger para atualizar a lista através do componente pai
                // Isso requer que a função `triggerRefresh` seja passada como prop, 
                // mas usaremos a lógica interna do componente pai para simplificar. 
                // Vamos apenas forçar a busca novamente, já que o refreshTrigger existe.
                fetchAgendamentos(); 
            } else {
                const errorData = await response.json();
                alert(`Falha ao deletar: ${errorData.message || 'Erro desconhecido.'}`);
            }
        } catch (error) {
            console.error("Erro de conexão ao deletar:", error);
            alert("Erro de conexão com a API.");
        }
    };

    if (loading) return <p className="text-center text-indigo-500 mt-8">Carregando agendamentos...</p>;
    if (error) return <p className="text-center text-red-500 mt-8">Erro: {error}</p>;
    if (agendamentos.length === 0) return <p className="text-center text-gray-500 mt-8">Nenhum agendamento encontrado.</p>;

    return (
        <div className="mt-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Agendamentos Salvos ({agendamentos.length})</h3>
            <div className="overflow-x-auto shadow-lg rounded-lg">
                <table className="min-w-full bg-white">
                    <thead className="bg-indigo-600 text-white">
                        <tr>
                            <th className="py-2 px-4 text-left">Nome</th>
                            <th className="py-2 px-4 text-left">Email</th>
                            <th className="py-2 px-4 text-left">Serviço</th>
                            <th className="py-2 px-4 text-left">Data</th>
                            <th className="py-2 px-4 text-left">Hora</th>
                            <th className="py-2 px-4 text-left">Ação</th>
                        </tr>
                    </thead>
                    <tbody>
                        {agendamentos.map((agendamento) => (
                            <tr key={agendamento._id} className="border-b hover:bg-gray-50">
                                <td className="py-2 px-4">{agendamento.name}</td>
                                <td className="py-2 px-4">{agendamento.email}</td>
                                <td className="py-2 px-4">{agendamento.service}</td>
                                <td className="py-2 px-4">{agendamento.date}</td>
                                <td className="py-2 px-4">{agendamento.time}</td>
                                <td className="py-2 px-4">
                                    <button
                                        onClick={() => handleDelete(agendamento._id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition"
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
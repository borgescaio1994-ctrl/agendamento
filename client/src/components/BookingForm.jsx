// client/src/components/BookingForm.jsx (CÓDIGO CORRIGIDO PARA FLUXO SEM LOGIN INICIAL)

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Recebe shopId e as funções de controle do App.jsx
const BookingForm = ({ shopId, clientData, onBack, onRequireLogin }) => {
    // Definimos a API_URL aqui
    const API_URL = 'http://localhost:4000/api'; 

    const [shopName, setShopName] = useState('Carregando...');
    const [services, setServices] = useState([]);
    const [message, setMessage] = useState('');
    
    // Inicializa os detalhes do agendamento
    const [bookingDetails, setBookingDetails] = useState({
        service: '',
        date: '',
        time: '',
        // Preenche automaticamente name e email se o cliente estiver logado
        name: clientData?.name || '', 
        email: clientData?.email || ''
    });

    useEffect(() => {
        // 🚨 REMOVIDA A VERIFICAÇÃO/REDIRECIONAMENTO DE LOGIN AQUI! 
        // Agora o formulário sempre carrega, mesmo sem login.
        
        if (!shopId) {
            console.error("ID da loja faltando!");
            onBack(); // Volta para o diretório se o ID for inválido
            return;
        }

        // Busca os detalhes da loja (usa a rota que corrigimos no index.js)
        const fetchShopDetails = async () => {
            try {
                // Como o backend está usando MOCK DATA temporariamente, esta requisição deve funcionar
                const response = await axios.get(`${API_URL}/shops/${shopId}`);
                setShopName(response.data.shopName); 
                
                // Usa os serviços mockados/reais vindos do Backend (que agora funciona)
                setServices(response.data.services || []); 

            } catch (error) {
                console.error("Erro ao buscar detalhes da loja:", error);
                setShopName('Loja não encontrada');
                setMessage('Falha ao carregar detalhes. Verifique o ID no console.');
            }
        };

        fetchShopDetails();
        
        // Atualiza os detalhes se o clientData mudar (ex: se o cliente logar enquanto está no formulário)
        setBookingDetails(prev => ({
            ...prev,
            name: clientData?.name || '',
            email: clientData?.email || '',
        }));
        
    }, [shopId, clientData, onBack, API_URL]); 

    const handleChange = (e) => {
        setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        // 🚨 LÓGICA DE LOGIN NO MOMENTO DA CONFIRMAÇÃO (Conforme solicitado)
        if (!clientData) {
            onRequireLogin(); // Chama a função do App.jsx para mostrar a tela de login
            setMessage('Por favor, faça login ou cadastre-se para confirmar o agendamento.');
            return; 
        }

        // --- Se o cliente estiver logado, prossegue com o agendamento ---
        try {
            const appointmentData = {
                ...bookingDetails,
                shopId: shopId,
                clientId: clientData._id, 
            };

            const response = await axios.post(`${API_URL}/agendar`, appointmentData);

            setMessage(`Agendamento realizado com sucesso em ${shopName}!`);
            
            setBookingDetails(prev => ({ ...prev, service: '', date: '', time: '' })); 

        } catch (error) {
            console.error("Erro ao agendar:", error.response?.data || error);
            setMessage('Falha ao agendar: ' + (error.response?.data?.message || 'Erro de conexão.'));
        }
    };

    if (!shopId) {
        return <div className="text-center p-10">Carregando informações da loja...</div>;
    }

    return (
        <div className="container mx-auto p-4 max-w-lg">
            <button onClick={onBack} className="text-indigo-600 mb-4 flex items-center hover:text-indigo-800 transition">
                &larr; Voltar para o Diretório
            </button>
            
            <h1 className="text-3xl font-bold text-center mb-6 text-purple-800">Agendar em {shopName}</h1>
            
            <div className="bg-white p-6 rounded-lg shadow-xl">
                
                {/* Mensagem de status de login */}
                {clientData ? (
                    <p className="text-center text-sm text-gray-600 mb-4">
                        Agendando como: <span className="font-semibold text-indigo-600">{clientData.name}</span>
                    </p>
                ) : (
                    <p className="text-center text-sm text-orange-500 mb-4 font-semibold">
                        Você está navegando como convidado. Faça login para confirmar o agendamento.
                    </p>
                )}
                
                <form onSubmit={handleSubmit}>
                    
                    {/* Campos de Nome e Email - Hidden */}
                    <input type="hidden" name="name" value={bookingDetails.name} />
                    <input type="hidden" name="email" value={bookingDetails.email} />

                    {/* Seleção de Serviço */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="service">
                            Serviço
                        </label>
                        <select
                            id="service"
                            name="service"
                            value={bookingDetails.service}
                            onChange={handleChange}
                            className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        >
                            <option value="">Selecione um Serviço</option>
                            {services.map((service, index) => (
                                <option key={index} value={service.name}>
                                    {service.name} (R$ {service.price?.toFixed(2)})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Data do Agendamento */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="date">Data</label>
                        <input type="date" id="date" name="date" value={bookingDetails.date} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
                    </div>

                    {/* Hora do Agendamento */}
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="time">Hora</label>
                        <input type="time" id="time" name="time" value={bookingDetails.time} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
                    </div>

                    {/* Mensagens de feedback */}
                    {message && (
                        <p className={`text-center mb-4 font-semibold ${message.includes('sucesso') ? 'text-green-500' : 'text-red-500'}`}>
                            {message}
                        </p>
                    )}

                    {/* Botão de Agendar */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300"
                    >
                        {clientData ? "Confirmar Agendamento" : "Fazer Login para Agendar"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default BookingForm;
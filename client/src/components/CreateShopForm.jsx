// client/src/components/CreateShopForm.jsx

import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

// Recebe setShop (para atualizar o estado no AdminDashboard) e o adminId
const CreateShopForm = ({ adminId, setShop }) => {
    
    const [shopData, setShopData] = useState({ 
        shopName: '', 
        address: '', 
        operatingHours: 'Seg-Sáb: 9h-20h' 
    });
    const [message, setMessage] = useState('');
    
    const handleChange = (e) => setShopData({ ...shopData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        // 🚨 Rota POST /api/admin/shop (Que você já implementou no backend)
        try {
            const response = await axios.post(`${API_URL}/admin/shop`, { 
                ...shopData, 
                // Usamos o adminId para vincular a loja ao administrador
                adminId: adminId || 'PLACEHOLDER_ID' 
            });
            
            // 1. Atualiza o estado da loja no componente pai (AdminDashboard)
            setShop(response.data.newShop); 
            
            // 2. Feedback
            setMessage('Loja criada com sucesso! Agora você pode gerenciar os detalhes.');

        } catch (err) {
            console.error("Erro ao criar loja:", err.response?.data || err);
            setMessage(err.response?.data?.message || 'Falha ao criar loja. Verifique o console.');
        }
    };

    return (
        <div className="max-w-md mx-auto p-6 bg-white shadow-xl rounded-lg mt-10">
            <h2 className="text-2xl font-bold mb-4 text-center text-red-600">🚨 Criar Primeira Loja</h2>
            <p className="text-center text-gray-600 mb-6">Preencha os dados básicos para iniciar o seu painel.</p>
            
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="shopName">Nome da Loja</label>
                    <input 
                        type="text" 
                        name="shopName" 
                        id="shopName"
                        value={shopData.shopName} 
                        onChange={handleChange} 
                        placeholder="Ex: Salão Beleza Top" 
                        required 
                        className="w-full p-2 border border-gray-300 rounded focus:ring-indigo-500 focus:border-indigo-500" 
                    />
                </div>
                
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address">Endereço</label>
                    <input 
                        type="text" 
                        name="address" 
                        id="address"
                        value={shopData.address} 
                        onChange={handleChange} 
                        placeholder="Rua, Número, Bairro" 
                        required 
                        className="w-full p-2 border border-gray-300 rounded focus:ring-indigo-500 focus:border-indigo-500" 
                    />
                </div>
                
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="operatingHours">Horário de Funcionamento</label>
                    <input 
                        type="text" 
                        name="operatingHours" 
                        id="operatingHours"
                        value={shopData.operatingHours} 
                        onChange={handleChange} 
                        placeholder="Ex: Seg-Sáb: 9h-20h" 
                        className="w-full p-2 border border-gray-300 rounded focus:ring-indigo-500 focus:border-indigo-500" 
                    />
                </div>
                
                {message && (
                    <p className={`text-center mb-4 ${message.includes('sucesso') ? 'text-green-600' : 'text-red-600'} font-medium`}>
                        {message}
                    </p>
                )}
                
                <button 
                    type="submit" 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded transition duration-200"
                >
                    Criar Loja e Continuar
                </button>
            </form>
        </div>
    );
};

export default CreateShopForm;
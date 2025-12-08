// client/src/components/ShopDirectory.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

// ShopDirectory agora recebe onGoToAdmin do App.jsx para permitir o acesso rápido
const ShopDirectory = ({ onSelectShop, onGoToAdmin, clientData }) => {
    
    const [shops, setShops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Busca a lista de lojas no backend
        const fetchShops = async () => {
            try {
                const response = await axios.get(`${API_URL}/shops`);
                setShops(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Erro ao buscar lojas:", err);
                setError("Não foi possível carregar o diretório de lojas.");
                setLoading(false);
            }
        };

        fetchShops();
    }, []);


    // --- Renderização ---
    
    if (loading) {
        return <div className="text-center p-10 text-xl text-gray-600">Carregando Diretório...</div>;
    }

    if (error) {
        return <div className="text-center p-10 text-xl text-red-600">Erro: {error}</div>;
    }

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            
            <header className="flex justify-between items-center mb-8 pb-4 border-b">
                <h1 className="text-4xl font-extrabold text-indigo-700">
                    Directório de Lojas
                </h1>

                <div className="flex items-center space-x-4">
                    {/* Exibe o nome do cliente logado, se houver */}
                    {clientData ? (
                        <span className="text-lg font-medium text-gray-700">
                            Olá, {clientData.name.split(' ')[0]}!
                        </span>
                    ) : (
                        <span className="text-lg text-gray-500">
                            (Não Logado)
                        </span>
                    )}

                    {/* 🚨 BOTÃO DE ADMIN PARA TESTE RÁPIDO */}
                    <button 
                        onClick={onGoToAdmin} 
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transition duration-200"
                    >
                        Painel Admin
                    </button>
                </div>
            </header>


            {shops.length === 0 ? (
                <div className="text-center p-10 bg-gray-50 rounded-lg shadow-inner mt-10">
                    <p className="text-2xl font-semibold text-gray-700">
                        Nenhuma loja encontrada.
                    </p>
                    <p className="text-gray-500 mt-2">
                        Se você é o administrador, clique no botão "Painel Admin" para cadastrar sua primeira loja.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {shops.map(shop => (
                        <div 
                            key={shop._id} 
                            className="bg-white p-6 border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer"
                            onClick={() => onSelectShop(shop._id)} // Passa o ID da loja para o App.jsx
                        >
                            <h2 className="text-2xl font-bold text-indigo-600 mb-2">{shop.shopName}</h2>
                            <p className="text-gray-600 mb-1">
                                <span className="font-semibold">Endereço:</span> {shop.address}
                            </p>
                            <p className="text-gray-600">
                                <span className="font-semibold">Horário:</span> {shop.operatingHours}
                            </p>
                            
                            {/* 🚨 Nova Visualização de Funcionários (Resumo) */}
                            {shop.employees && shop.employees.length > 0 && (
                                <p className="text-sm text-gray-500 mt-2">
                                    Funcionários: {shop.employees.map(e => e.name).join(', ')}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ShopDirectory;
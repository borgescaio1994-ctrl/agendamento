// client/src/components/ShopConfigForm.jsx

import React, { useState } from 'react';

export default function ShopConfigForm({ onConfigComplete }) {
    const user = JSON.parse(localStorage.getItem('user'));
    
    const [shopName, setShopName] = useState(user?.shopName || ''); // Pega o nome inicial do registro
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [workingHours, setWorkingHours] = useState('Seg - Sex: 09:00 às 18:00');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const API_CONFIG_URL = "http://localhost:4000/api/shop/config";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        
        const token = localStorage.getItem('adminToken');
        
        try {
            const response = await fetch(API_CONFIG_URL, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ shopName, address, city, workingHours }),
            });

            const data = await response.json();

            if (response.ok) {
                // Atualiza o token e o usuário no Local Storage com o novo status (isConfigured: true)
                localStorage.setItem('adminToken', data.token);
                // Atualiza o isConfigured no objeto user no localStorage
                const updatedUser = {...user, isConfigured: true};
                localStorage.setItem('user', JSON.stringify(updatedUser));
                
                // Notifica o App.jsx que a configuração foi concluída
                onConfigComplete(data.token); 
            } else {
                setError(data.message || 'Falha ao salvar a configuração.');
            }
        } catch (err) {
            setError('Erro de conexão com o servidor. Verifique o Terminal A.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-8 bg-white rounded-xl shadow-2xl mt-10">
            <h2 className="text-3xl font-bold mb-4 text-green-700 text-center">
                🎉 Bem-vindo! Finalize a Configuração da Sua Loja
            </h2>
            <p className="text-gray-600 mb-6 text-center border-b pb-3">
                Para que sua loja apareça para os clientes, precisamos de mais alguns detalhes.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                    <label htmlFor="shopName" className="block text-gray-700 font-semibold mb-1">Nome da Loja</label>
                    <input type="text" id="shopName" value={shopName} onChange={(e) => setShopName(e.target.value)} required 
                           className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" />
                </div>

                <div>
                    <label htmlFor="address" className="block text-gray-700 font-semibold mb-1">Endereço Completo</label>
                    <input type="text" id="address" value={address} onChange={(e) => setAddress(e.target.value)} required 
                           className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                
                <div>
                    <label htmlFor="city" className="block text-gray-700 font-semibold mb-1">Cidade</label>
                    <input type="text" id="city" value={city} onChange={(e) => setCity(e.target.value)} required 
                           className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                
                <div>
                    <label htmlFor="hours" className="block text-gray-700 font-semibold mb-1">Horário de Funcionamento (Público)</label>
                    <input type="text" id="hours" value={workingHours} onChange={(e) => setWorkingHours(e.target.value)} required 
                           className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                
                {error && (
                    <p className="text-red-600 pt-2 text-center font-medium">{error}</p>
                )}

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition duration-200 disabled:opacity-50 mt-4"
                    disabled={loading}
                >
                    {loading ? 'Salvando...' : 'Confirmar Cadastro da Loja e Ativar!'}
                </button>
            </form>
        </div>
    );
}
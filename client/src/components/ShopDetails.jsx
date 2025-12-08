// client/src/components/ShopDetails.jsx (VERSÃO FINAL)

import React from 'react';
import BookingForm from './BookingForm.jsx'; 

export default function ShopDetails({ shop, onBack, onClientAuthSuccess }) {
    
    if (!shop) {
        return <div className="text-center text-red-500 mt-10">Loja não encontrada.</div>;
    }

    return (
        <div className="max-w-4xl mx-auto p-4">
            
            {/* Botão de Volta */}
            <button 
                onClick={onBack}
                className="text-indigo-600 hover:text-indigo-800 mb-8 font-semibold text-lg flex items-center"
            >
                &larr; Voltar para o Diretório
            </button>

            {/* Cabeçalho da Loja */}
            <div className="bg-white p-8 rounded-xl shadow-lg mb-8 border-t-4 border-indigo-600">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-2">{shop.shopName}</h2>
                <p className="text-xl text-gray-700 mb-4">Seu próximo nível em beleza e estética.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
                    <p className="text-gray-600">📍 **Localização:** {shop.address}, {shop.city}</p>
                    <p className="text-gray-600">⏰ **Horário:** {shop.workingHours}</p>
                </div>
                
                <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
                    <p className="text-indigo-800 italic">"Agende sua experiência conosco!"</p>
                </div>
            </div>

            {/* Seção de Agendamento (Chama o BookingForm) */}
            <h3 className="text-3xl font-bold text-indigo-700 mb-6 border-b pb-2">
                Agendar Serviço
            </h3>
            
            <BookingForm 
                shop={shop} 
                onBack={onBack} 
                onClientAuthSuccess={onClientAuthSuccess} // Passando a prop
            />

        </div>
    );
}
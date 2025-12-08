// client/src/components/LoginSelector.jsx (NOVO ARQUIVO)

import React from 'react';

export default function LoginSelector({ onSelectAdmin, onSelectClient, onCancel }) {
    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg mt-8 text-center">
            <h2 className="text-2xl font-bold mb-6 text-indigo-700">
                Selecione o Tipo de Login
            </h2>
            <p className="text-gray-600 mb-8">
                Quem está acessando o sistema?
            </p>

            <div className="space-y-4">
                <button
                    onClick={onSelectAdmin}
                    className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition"
                >
                    Sou Lojista (Admin)
                </button>
                <button
                    onClick={onSelectClient}
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition"
                >
                    Sou Cliente
                </button>
            </div>
            
            <button
                onClick={onCancel}
                className="mt-6 text-gray-500 hover:text-gray-700 text-sm underline"
            >
                Cancelar
            </button>
        </div>
    );
}
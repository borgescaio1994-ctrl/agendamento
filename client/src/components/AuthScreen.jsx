// client/src/components/AuthScreen.jsx

import React from 'react';

// Recebe onLoginSuccess e onCancel do App.jsx
const AuthScreen = ({ onLoginSuccess, onCancel }) => {
    
    // Dados de cliente FALSOS para simular um login bem-sucedido.
    // Isso permitirá testar o fluxo de agendamento após o "login".
    const mockClientData = {
        _id: 'cliente_falso_123',
        name: 'Cliente Teste',
        email: 'teste@cliente.com'
    };
    
    // Função que simula o login (clique no botão)
    const handleLogin = () => {
        // Chama a função do App.jsx e passa os dados do cliente
        onLoginSuccess(mockClientData); 
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-sm bg-white p-8 rounded-lg shadow-xl text-center">
                <h2 className="text-2xl font-bold mb-6 text-indigo-700">Login / Cadastro</h2>
                
                <p className="mb-4 text-orange-500 font-medium">
                    (Esta é a tela de Login/Cadastro pendente)
                </p>

                {/* Botão de Simulação de Login */}
                <button
                    onClick={handleLogin}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition duration-200 mb-4"
                >
                    Simular Login (TESTE)
                </button>

                {/* Botão de Cancelar */}
                <button
                    onClick={onCancel}
                    className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded transition duration-200"
                >
                    Cancelar e Voltar
                </button>
            </div>
        </div>
    );
};

export default AuthScreen;
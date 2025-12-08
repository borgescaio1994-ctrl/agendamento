// client/src/App.jsx

import React, { useState } from 'react';

// --- Importação dos Componentes ---
// 🚨 Nota: Você precisará criar o AuthScreen (Login/Cadastro)
import AuthScreen from './components/AuthScreen.jsx'; 
import ShopDirectory from './components/ShopDirectory.jsx';
import BookingForm from './components/BookingForm.jsx';
import AdminDashboard from './components/AdminDashboard.jsx'; // Painel do Lojista

// ID fixo para testar o AdminDashboard. Remova isto após implementar o Login Admin.
const ADMIN_ID_TESTE = '65b6931d51c09b305221b470'; 

function App() {
    // Controla qual tela está sendo exibida: 'directory', 'booking', 'auth', 'admin'
    const [view, setView] = useState('directory'); 
    
    // Estado para guardar a loja selecionada pelo cliente
    const [selectedShopId, setSelectedShopId] = useState(null);
    
    // Estado para guardar os dados do cliente logado (ou null)
    const [clientData, setClientData] = useState(null); 
    
    // ------------------------------------------------------------------
    // FUNÇÕES DE NAVEGAÇÃO E AUTENTICAÇÃO
    // ------------------------------------------------------------------

    // 1. Função chamada ao clicar em uma loja no diretório
    const handleSelectShop = (shopId) => {
        setSelectedShopId(shopId);
        setView('booking'); // Mudar para o formulário de agendamento (BookingForm)
    };

    // 2. Função chamada pelo BookingForm quando o cliente tenta agendar sem estar logado
    const handleRequireLogin = () => {
        setView('auth'); // Mudar para a tela de Login/Cadastro (AuthScreen)
    };
    
    // 3. Função chamada após o cliente fazer login ou cadastro com sucesso
    const handleLoginSuccess = (data) => {
        setClientData(data); // Salva os dados do cliente
        
        // Retorna para o formulário de agendamento (se estiver agendando)
        if (selectedShopId) {
            setView('booking'); 
        } else {
            setView('directory'); 
        }
    };

    // 4. Função para voltar à tela anterior (ou diretório)
    const handleBack = () => {
        // Se estiver no booking, volta para o directory
        // Se estiver no admin/auth, depende do contexto (simplificando para directory)
        setView('directory'); 
        setSelectedShopId(null);
    };
    
    // ------------------------------------------------------------------
    // RENDERIZAÇÃO CONDICIONAL (BASEADO NO ESTADO 'view')
    // ------------------------------------------------------------------

    // Renderiza o Painel do Administrador
    if (view === 'admin') {
        return (
            <AdminDashboard 
                adminId={ADMIN_ID_TESTE}
                // Você pode adicionar um botão para sair ou voltar aqui se necessário
            />
        );
    }
    
    // Renderiza a Tela de Login/Cadastro
    if (view === 'auth') {
        return (
            <AuthScreen 
                onLoginSuccess={handleLoginSuccess}
                onCancel={() => setView(selectedShopId ? 'booking' : 'directory')} // Volta para onde estava
            />
        );
    }
    
    // Renderiza o Formulário de Agendamento
    if (view === 'booking') {
        return (
            <BookingForm
                shopId={selectedShopId}
                clientData={clientData}
                onBack={handleBack}
                onRequireLogin={handleRequireLogin}
            />
        );
    }

    // Renderiza o Diretório de Lojas (Padrão)
    return (
        <ShopDirectory 
            onSelectShop={handleSelectShop} 
            clientData={clientData}
            // Adicionando um link rápido para o Painel Admin para o teste
            onGoToAdmin={() => setView('admin')} 
        />
    );
}

export default App;
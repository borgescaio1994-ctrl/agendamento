// client/src/components/AdminDashboard.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
// 🚨 IMPORTAÇÃO DO COMPONENTE QUE VOCÊ CRIOU
import CreateShopForm from './CreateShopForm.jsx'; 

const API_URL = 'http://localhost:4000/api';

// AdminDashboard recebe o ID do administrador logado (ou um placeholder para testes)
const AdminDashboard = ({ adminId = 'PLACEHOLDER_ID' }) => {
    
    const [shop, setShop] = useState(null); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // --- Formulário de Funcionário ---
    const initialEmployeeState = {
        name: '',
        jobTitle: '',
        workingHours: 'Seg-Sex: 9h-18h',
        profilePicture: '',
        services: [], 
        // portfolio: [], // Simplificamos por enquanto
    };
    const [newEmployee, setNewEmployee] = useState(initialEmployeeState);
    const [selectedMasterServices, setSelectedMasterServices] = useState([]);
    
    // 🚨 ESTADO PARA TESTE: Adicionando Serviços Mestre Manuais (Remova isso quando criar o formulário de Serviços)
    const [manualMasterServices, setManualMasterServices] = useState([
        { name: 'Corte', price: 60.00 },
        { name: 'Coloração', price: 150.00 },
        { name: 'Manicure', price: 35.00 },
    ]);


    useEffect(() => {
        // 1. Lógica para buscar a loja existente do administrador (simulação)
        const fetchShop = async () => {
            // 🚨 NOTA: Como você não tem autenticação de Admin, esta busca é complexa.
            // Para o TESTE, vamos buscar todas as lojas e pegar a primeira, se houver.
            try {
                const response = await axios.get(`${API_URL}/shops`); 
                const existingShop = response.data[0]; // Pegamos a primeira loja para testar
                
                if (existingShop) {
                    setShop(existingShop);
                }
                setLoading(false);
            } catch (err) {
                setLoading(false);
                setError('Erro ao carregar dados da loja. Tente criar uma nova.');
            }
        };

        fetchShop();
    }, [adminId]);


    // --- FUNÇÕES DE GERENCIAMENTO DE FUNCIONÁRIO ---

    const handleEmployeeChange = (e) => {
        setNewEmployee({ ...newEmployee, [e.target.name]: e.target.value });
    };

    // Lida com a seleção de serviços mestre para o funcionário
    const handleServiceSelection = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setSelectedMasterServices([...selectedMasterServices, value]);
        } else {
            setSelectedMasterServices(selectedMasterServices.filter(serviceName => serviceName !== value));
        }
    };

    const handleAddEmployee = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!shop?._id) {
            setError('Crie a loja primeiro!');
            return;
        }

        // Mapeia os nomes dos serviços selecionados para o formato EmployeeSchema
        // 🚨 Se shop.masterServices for vazio, usaremos os manuais para teste.
        const servicesBase = shop.masterServices?.length > 0 ? shop.masterServices : manualMasterServices;
        
        const servicesForEmployee = servicesBase
            .filter(ms => selectedMasterServices.includes(ms.name))
            .map(({ name, price }) => ({ name, price })); // Garante o formato correto

        const employeeData = {
            ...newEmployee,
            services: servicesForEmployee,
        };
        
        // 🚨 Rota para adicionar funcionário (POST /api/admin/shop/:shopId/employee)
        try {
            const response = await axios.post(`${API_URL}/admin/shop/${shop._id}/employee`, employeeData);
            
            // Atualiza o estado local com o novo funcionário retornado pelo backend
            setShop(response.data.updatedShop); 
            setNewEmployee(initialEmployeeState); // Limpa formulário
            setSelectedMasterServices([]);
            setMessage('Funcionário adicionado com sucesso!');

        } catch (err) {
            setError(err.response?.data?.message || 'Falha ao adicionar funcionário. Verifique o limite de 5.');
        }
    };

    // --- RENDERIZAÇÃO ---
    if (loading) return <div className="text-center p-10">Carregando Painel...</div>;

    // Se o admin não tem loja, mostra o formulário de criação da loja
    if (!shop) {
        // 🚨 RENDERIZAÇÃO DO COMPONENTE CRIADO
        return <CreateShopForm adminId={adminId} setShop={setShop} />;
    }

    // Se o admin tem loja, mostra o painel completo
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-indigo-700">Painel de Administração: {shop.shopName}</h1>
            {message && <p className="text-green-600 mb-4">{message}</p>}
            {error && <p className="text-red-600 mb-4">{error}</p>}
            
            {/* Seção de Gerenciamento de Funcionários */}
            <div className="bg-white shadow-xl rounded-lg p-6 mb-8 border border-gray-200">
                <h2 className="text-2xl font-semibold mb-4 text-purple-600">Funcionários ({shop.employees?.length || 0} / 5)</h2>
                
                {/* Lista de Funcionários */}
                <EmployeeList employees={shop.employees || []} />
                
                {/* Formulário de Adição de Novo Funcionário (se houver vagas) */}
                {(shop.employees?.length || 0) < 5 && (
                    <AddEmployeeForm
                        newEmployee={newEmployee}
                        handleEmployeeChange={handleEmployeeChange}
                        handleAddEmployee={handleAddEmployee}
                        // 🚨 Usamos os serviços manuais para teste, pois a loja pode não ter masterServices ainda
                        masterServices={shop.masterServices?.length > 0 ? shop.masterServices : manualMasterServices}
                        handleServiceSelection={handleServiceSelection}
                        shopName={shop.shopName}
                    />
                )}
            </div>

            {/* 🚨 TAREFA PENDENTE: Crie o componente para editar Galeria e Serviços Mestre */}
            <p className="text-gray-500 mt-8">Próximo passo: Implementar gestão de Galeria e Serviços Mestre.</p>
        </div>
    );
};

// Componente Básico Auxiliar
const EmployeeList = ({ employees }) => (
    <div className="mb-4">
        <h3 className="text-lg font-medium mb-2">Funcionários Cadastrados:</h3>
        {employees.length === 0 ? (
            <p className="text-gray-500">Nenhum funcionário cadastrado ainda.</p>
        ) : (
            <ul className="list-disc ml-5">
                {employees.map(emp => (
                    // 🚨 Nota: Usamos emp._id para a chave (chave de identificação única do MongoDB)
                    <li key={emp._id} className="text-gray-700">
                        {emp.name} ({emp.jobTitle}) - Serviços: {emp.services.map(s => s.name).join(', ')}
                        {/* 🚨 FUTURO: Adicionar botões de Editar/Remover aqui */}
                    </li>
                ))}
            </ul>
        )}
    </div>
);

// Componente Auxiliar de Adição
const AddEmployeeForm = ({ newEmployee, handleEmployeeChange, handleAddEmployee, masterServices, handleServiceSelection, shopName }) => (
    <form onSubmit={handleAddEmployee} className="mt-6 border-t pt-4">
        <h3 className="text-xl font-medium mb-4 text-indigo-700">Adicionar Novo Funcionário</h3>
        <p className="text-sm text-gray-600 mb-4">Associe o funcionário aos serviços mestres de {shopName}.</p>
        
        {/* Campos de Input */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" value={newEmployee.name} onChange={handleEmployeeChange} placeholder="Nome do Funcionário" required className="p-2 border rounded" />
            <input type="text" name="jobTitle" value={newEmployee.jobTitle} onChange={handleEmployeeChange} placeholder="Cargo (Ex: Cabeleireiro)" required className="p-2 border rounded" />
            <input type="text" name="workingHours" value={newEmployee.workingHours} onChange={handleEmployeeChange} placeholder="Horário (Ex: Seg-Sex: 9h-18h)" className="p-2 border rounded" />
            <input type="text" name="profilePicture" value={newEmployee.profilePicture} onChange={handleEmployeeChange} placeholder="URL da Foto de Perfil" className="p-2 border rounded" />
        </div>

        {/* Seleção de Serviços */}
        <div className="mt-4 p-4 border rounded bg-gray-50">
            <h4 className="font-semibold mb-3">Serviços que o Funcionário realiza:</h4>
            <div className="flex flex-wrap gap-4">
                {masterServices.map(service => (
                    <label key={service.name} className="flex items-center space-x-2 bg-white p-2 rounded shadow-sm border">
                        <input
                            type="checkbox"
                            value={service.name}
                            onChange={handleServiceSelection}
                            className="form-checkbox text-indigo-600"
                        />
                        <span>{service.name} (R$ {service.price?.toFixed(2)})</span>
                    </label>
                ))}
                {masterServices.length === 0 && <p className="text-red-500">Adicione Serviços Mestre para poder associá-los aos funcionários.</p>}
            </div>
        </div>
        
        <button type="submit" className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-300">
            Adicionar Funcionário
        </button>
    </form>
);

// 🚨 REMOVIDO: O CreateShopForm completo está agora no CreateShopForm.jsx

export default AdminDashboard;
// server/index.js (CÓDIGO COMPLETO E ATUALIZADO)

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// --- Importação dos Modelos ---
const ShopModel = require('./models/Shop.js'); 
const AppointmentModel = require('./models/Agendamento.js'); 
// Os modelos Admin e Client ainda precisam ser criados para autenticação
// const AdminModel = require('./models/Admin.js'); 
// const ClientModel = require('./models/Client.js'); 

const app = express();
const PORT = 4000;

// --- Middlewares ---
app.use(cors());
app.use(bodyParser.json());

// --- Conexão com o MongoDB Atlas ---
// 🚨 STRING DE CONEXÃO: User 'user_gcp_final' com a senha 'minhasenha123'
const MONGO_URI = 'mongodb+srv://user_gcp_final:minhasenha123@novoclustergcp.4debvun.mongodb.net/?appName=NovoClusterGCP'; 

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Conectado ao MongoDB Atlas!'))
    .catch(err => console.error('❌ ERRO ao conectar ao MongoDB Atlas:', err));


// =================================================================
// ROTAS DO DIRETÓRIO (PÚBLICAS)
// =================================================================

// 1. Rota para listar todas as lojas (Diretório)
app.get('/api/shops', async (req, res) => {
    try {
        const shops = await ShopModel.find().select('shopName address operatingHours employees gallery');
        res.json(shops);
    } catch (error) {
        console.error("Erro ao listar lojas:", error);
        res.status(500).json({ message: "Erro interno do servidor." });
    }
});


// 2. ROTA: Buscar detalhes completos de uma loja por ID (para ShopDetails.jsx)
app.get('/api/shops/:shopId', async (req, res) => {
    try {
        const shopId = req.params.shopId;
        
        const shop = await ShopModel.findById(shopId); 

        if (!shop) {
            return res.status(404).json({ message: "Loja não encontrada." });
        }
        
        res.json(shop); 
    } catch (error) {
        console.error("Erro ao buscar loja por ID:", error);
        res.status(500).json({ message: "Erro interno do servidor ou ID inválido." });
    }
});

// 3. Rota para Agendar (Salva no modelo de Agendamento)
app.post('/api/agendar', async (req, res) => {
    try {
        const appointmentData = req.body;
        
        const newAppointment = await AppointmentModel.create({
            ...appointmentData,
            status: 'Pendente' 
        });

        res.status(201).json({ 
            message: "Agendamento criado com sucesso!", 
            appointment: newAppointment 
        });

    } catch (error) {
        console.error("Erro ao agendar:", error);
        res.status(500).json({ message: "Falha ao criar agendamento.", details: error.message });
    }
});


// =================================================================
// ROTAS DE ADMIN (LOJISTA)
// =================================================================

// 4. ROTA PARA O LOJISTA CRIAR A LOJA PELA PRIMEIRA VEZ
app.post('/api/admin/shop', async (req, res) => {
    try {
        const { shopName, address, operatingHours, adminId } = req.body;
        
        if (!adminId) {
             // Este ID virá da sessão de login futuramente
             return res.status(400).json({ message: "ID do administrador é necessário." });
        }
        
        const newShop = await ShopModel.create({
            shopName,
            address,
            operatingHours,
            adminId: adminId
        });

        res.status(201).json({ 
            message: "Loja criada com sucesso.", 
            newShop 
        });
    } catch (error) {
        console.error("Erro ao criar loja:", error);
        if (error.code === 11000) {
            return res.status(400).json({ message: "Nome da loja já está em uso." });
        }
        res.status(500).json({ message: "Falha ao criar loja." });
    }
});

// 5. ROTA CORRIGIDA: ADICIONAR UM NOVO FUNCIONÁRIO
app.post('/api/admin/shop/:shopId/employee', async (req, res) => {
    try {
        const shopId = req.params.shopId;
        const employeeData = req.body; 

        // 1. Busca a loja
        const shop = await ShopModel.findById(shopId);

        if (!shop) {
            return res.status(404).json({ message: "Loja não encontrada." });
        }

        // 2. Verifica o limite de 5 funcionários
        if (shop.employees.length >= 5) {
            return res.status(400).json({ message: "Limite máximo de 5 funcionários atingido." });
        }

        // 3. Adiciona o novo funcionário e salva
        shop.employees.push(employeeData); 
        const updatedShop = await shop.save(); 

        res.json({
            message: "Funcionário adicionado com sucesso.",
            updatedShop 
        });
    } catch (error) {
        console.error("Erro ao adicionar funcionário:", error);
        res.status(500).json({ message: "Falha ao adicionar funcionário. Verifique os dados." });
    }
});


// --- Outras rotas (Autenticação) ---
app.post('/api/admin/register', (req, res) => res.status(501).json({ message: "Registro Admin pendente." }));
app.post('/api/client/auth', (req, res) => res.status(501).json({ message: "Autenticação Cliente pendente." }));
app.post('/api/admin/login', (req, res) => res.status(501).json({ message: "Login Admin pendente." }));


// --- Inicialização do Servidor ---
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
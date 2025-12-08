// server/models/Shop.js

const mongoose = require('mongoose');

// Sub-esquema para definir o Funcionário
const EmployeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    jobTitle: { type: String, required: true },
    workingHours: { type: String, default: 'Seg-Sex: 9h-18h' }, // Horário de trabalho do funcionário
    profilePicture: { type: String }, // URL da foto de perfil
    
    // Lista de URLs para fotos dos trabalhos realizados por este funcionário
    portfolio: [{ type: String }], 
    
    // Serviços que este funcionário pode realizar (referência ao serviço principal da loja)
    services: [
        {
            name: { type: String, required: true },
            price: { type: Number, required: true }
        }
    ]
});

const ShopSchema = new mongoose.Schema({
    adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
    shopName: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    operatingHours: { type: String, default: 'Seg-Sáb: 9h-20h' },
    
    // Fotos gerais da loja (ambiente)
    gallery: [{ type: String }],
    
    // 🚨 NOVO: Array para armazenar os funcionários (máximo 5)
    employees: {
        type: [EmployeeSchema],
        validate: [arrayLimit, '{PATH} excede o limite de 5 funcionários']
    },
    
    // Lista Mestra de todos os serviços da loja (usada como base)
    masterServices: [
        {
            name: { type: String, required: true },
            price: { type: Number, required: true }
        }
    ],

}, { timestamps: true });

function arrayLimit(val) {
    return val.length <= 5;
}

module.exports = mongoose.model('Shop', ShopSchema);
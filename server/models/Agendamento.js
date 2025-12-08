// server/models/Agendamento.js (CÓDIGO CORRIGIDO)

// Este arquivo define a estrutura de dados (Schema)

const AgendamentoSchema = {
    // Identificação da Loja (CRUCIAL para o filtro do Admin)
    shopId: { type: String, required: true }, 

    // Identificação do Cliente (Opcional, mas útil)
    clientId: { type: String, required: false }, 

    // Detalhes do Agendamento
    name: { type: String, required: true },
    email: { type: String, required: true },
    service: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
};

// Exportamos o schema apenas para referência da estrutura
module.exports = AgendamentoSchema;
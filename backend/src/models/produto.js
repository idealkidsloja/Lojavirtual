const mongoose = require('mongoose');

const ProdutoSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    descricao: { type: String },
    preco: { type: Number, required: true },
    categoria: { type: String },
    faixa_etaria: { type: String },
    estoque: { type: Number, required: true },
    data_criacao: { type: Date, default: Date.now },
    imagens: [{
        url: { type: String, required: true },
        is_principal: { type: Boolean, default: false }
    }]
});

module.exports = mongoose.model('Produto', ProdutoSchema);
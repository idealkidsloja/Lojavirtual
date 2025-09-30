const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    senha_hash: { type: String, required: true },
    cpf: { type: String, unique: true, sparse: true },
    data_cadastro: { type: Date, default: Date.now },
    is_admin: { type: Boolean, default: false }
});

module.exports = mongoose.model('Usuario', UsuarioSchema);
const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
    id_usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    itens: [{
        id_produto: { type: mongoose.Schema.Types.ObjectId, ref: 'Produto', required: true },
        quantidade: { type: Number, required: true },
        preco_unitario: { type: Number, required: true }
    }],
    status: { type: String, enum: ['pendente', 'enviado', 'entregue', 'cancelado'], default: 'pendente' },
    valor_total: { type: Number, required: true },
    data_pedido: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pedido', PedidoSchema);
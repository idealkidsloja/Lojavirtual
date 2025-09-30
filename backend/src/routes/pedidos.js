const express = require('express');
const router = express.Router();
const Pedido = require('../models/pedido');
const authMiddleware = require('../middleware/auth');

// Listar todos os pedidos (ADMIN)
router.get('/', authMiddleware, async (req, res) => {
    if (!req.usuario.is_admin) {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores.' });
    }
    try {
        const pedidos = await Pedido.find()
            .populate('id_usuario', 'nome email')
            .populate('itens.id_produto', 'nome');
        res.json(pedidos);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
});

// Atualizar status do pedido (ADMIN)
router.put('/:id/status', authMiddleware, async (req, res) => {
    if (!req.usuario.is_admin) {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores.' });
    }
    const { status } = req.body;
    try {
        const pedido = await Pedido.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!pedido) {
            return res.status(404).json({ msg: 'Pedido não encontrado.' });
        }
        res.json({ msg: 'Status do pedido atualizado.', pedido });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao atualizar status do pedido.' });
    }
});

module.exports = router;
const express = require('express');
const router = express.Router();
const Produto = require('../models/produto');
const authMiddleware = require('../middleware/auth');

// Listar todos os produtos (pública)
router.get('/', async (req, res) => {
    try {
        const produtos = await Produto.find();
        res.json(produtos);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar produtos.' });
    }
});

// Buscar produto por ID (pública)
router.get('/:id', async (req, res) => {
    try {
        const produto = await Produto.findById(req.params.id);
        if (!produto) return res.status(404).json({ msg: 'Produto não encontrado.' });
        res.json(produto);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar produto.' });
    }
});

// Criar produto (ADMIN)
router.post('/', authMiddleware, async (req, res) => {
    if (!req.usuario.is_admin) {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores.' });
    }
    try {
        const novoProduto = new Produto(req.body);
        await novoProduto.save();
        res.status(201).json(novoProduto);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Atualizar produto (ADMIN)
router.put('/:id', authMiddleware, async (req, res) => {
    if (!req.usuario.is_admin) {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores.' });
    }
    try {
        const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!produto) return res.status(404).json({ msg: 'Produto não encontrado.' });
        res.json(produto);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Deletar produto (ADMIN)
router.delete('/:id', authMiddleware, async (req, res) => {
    if (!req.usuario.is_admin) {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores.' });
    }
    try {
        const produto = await Produto.findByIdAndDelete(req.params.id);
        if (!produto) return res.status(404).json({ msg: 'Produto não encontrado.' });
        res.json({ msg: 'Produto removido.' });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao remover produto.' });
    }
});

module.exports = router;
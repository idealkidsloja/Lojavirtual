const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario');

// Cadastro
router.post('/cadastro', async (req, res) => {
    const { nome, email, senha, cpf } = req.body;
    try {
        const usuarioExistente = await Usuario.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({ msg: 'E-mail já cadastrado.' });
        }
        const salt = await bcrypt.genSalt(10);
        const senhaHash = await bcrypt.hash(senha, salt);
        const novoUsuario = new Usuario({ nome, email, senha_hash: senhaHash, cpf });
        await novoUsuario.save();
        res.status(201).json({ msg: 'Usuário cadastrado com sucesso.' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { email, senha } = req.body;
    try {
        const usuario = await Usuario.findOne({ email });
        if (!usuario) {
            return res.status(400).json({ msg: 'Usuário não encontrado.' });
        }
        const isMatch = await bcrypt.compare(senha, usuario.senha_hash);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Senha incorreta.' });
        }
        const payload = {
            id: usuario._id,
            nome: usuario.nome,
            email: usuario.email,
            is_admin: usuario.is_admin
        };
        const token = jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: '12h' });
        res.json({ token });
    } catch (err) {
        res.status(500).json({ error: 'Erro ao fazer login.' });
    }
});

module.exports = router;
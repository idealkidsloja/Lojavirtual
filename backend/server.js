require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/database');

// Importação das rotas
const usuariosRoutes = require('./src/routes/usuarios');
const produtosRoutes = require('./src/routes/produtos');
const pedidosRoutes = require('./src/routes/pedidos');

const app = express();

// Middlewares globais
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/pedidos', pedidosRoutes);

// Conecte ao banco e só depois inicie o servidor
connectDB().then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
}).catch((err) => {
    console.error('Erro ao conectar no MongoDB:', err.message);
});
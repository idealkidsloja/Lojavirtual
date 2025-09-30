const mongoose = require('mongoose');

const mongoUri = process.env.MONGO_ATLAS_URI || process.env.MONGO_URI;

const connectDB = async () => {
    try {
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('MongoDB conectado!');
    } catch (err) {
        console.error('Erro ao conectar no MongoDB:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
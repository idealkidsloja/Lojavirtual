const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Pega o token do header Authorization: Bearer <token>
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ msg: 'Token não fornecido ou formato inválido.' });
    }
    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.SECRET_JWT);
        req.usuario = decoded;
        next();
    } catch (e) {
        res.status(401).json({ msg: 'Token inválido.' });
    }
};
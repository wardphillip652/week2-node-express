require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} a la ruta ${req.url}`);
    next();
});

app.use(express.json());

app.use(express.static(path.join(__dirname)));

app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ 
            error: "Datos faltantes. Asegúrate de enviar 'name' y 'email'." 
        });
    }
    res.send(`Hello, ${name}!`);
});

app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`User ${userId} profile`);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo exitosamente en http://localhost:${PORT}`);
});
const express = require('express');
const app = express();

app.use(express.json());

let usuarios = [];

app.post('/registro', (req, res) => {
    const { usuario, contraseña } = req.body;

    if (!usuario || !contraseña) {
        return res.status(400).json({ error: 'Faltan datos' });
    }

    usuarios.push({ usuario, contraseña });

    res.json({ mensaje: 'Usuario registrado correctamente' });
});

app.post('/login', (req, res) => {
    const { usuario, contraseña } = req.body;

    const user = usuarios.find(
        u => u.usuario === usuario && u.contraseña === contraseña
    );

    if (user) {
        res.json({ mensaje: 'Autenticación satisfactoria' });
    } else {
        res.status(401).json({ error: 'Credenciales incorrectas' });
    }
});

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});
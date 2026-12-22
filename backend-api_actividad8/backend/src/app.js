
const express = require('express');
const cors = require('cors');
const path = require('path');

const rescatesRoutes = require('./routes/rescates.routes');

const app = express();

// Configuración de los middleware
app.use(cors());
app.use(express.json());

// Ruta principal de comprobación
app.get('/api/estado', (req, res) => {
    res.status(200).json({
        mensaje: 'API de Rescate Animal funcionando correctamente.'
    });
});

// Conectar las rutas de rescates
app.use('/rescates', rescatesRoutes);

// Servir los archivos del frontend
app.use(express.static(path.join(__dirname, '../../frontend')));

module.exports = app;

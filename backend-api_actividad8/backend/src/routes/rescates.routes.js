
const express = require('express');
const router = express.Router();

const {
    listarRescates,
    buscarRescate,
    registrarRescate,
    modificarRescate,
    borrarRescate
} = require('../controllers/rescates.controller');

// Consultar todos los rescates
router.get('/', listarRescates);

// Consultar un rescate por ID
router.get('/:id', buscarRescate);

// Registrar un nuevo rescate
router.post('/', registrarRescate);

// Actualizar un rescate
router.put('/:id', modificarRescate);

// Eliminar un rescate
router.delete('/:id', borrarRescate);

module.exports = router;

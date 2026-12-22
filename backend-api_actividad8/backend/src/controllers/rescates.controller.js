
const {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
} = require('../models/rescates.model');

const categoriasPermitidas = ['Perro', 'Gato', 'Silvestre'];
const urgenciasPermitidas = ['Alta', 'Media', 'Baja'];
const estadosPermitidos = [
    'Rescatado',
    'En Tratamiento',
    'En Adopción',
    'Adoptado'
];

// Validar los datos recibidos
const validarDatos = (datos) => {
    const { titulo, descripcion, categoria, urgencia, estado } = datos;

    if (
        typeof titulo !== 'string' ||
        !titulo.trim() ||
        typeof descripcion !== 'string' ||
        !descripcion.trim() ||
        !categoriasPermitidas.includes(categoria) ||
        !urgenciasPermitidas.includes(urgencia) ||
        (estado !== undefined && !estadosPermitidos.includes(estado))
    ) {
        return false;
    }

    return true;
};

// Consultar todos los rescates
const listarRescates = async (req, res) => {
    try {
        const rescates = await obtenerRescates();
        res.status(200).json(rescates);
    } catch (error) {
        console.error('Error al consultar rescates:', error.message);
        res.status(500).json({ mensaje: 'Error al consultar los rescates.' });
    }
};

// Consultar un rescate por ID
const buscarRescate = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ mensaje: 'El ID no es válido.' });
        }

        const rescate = await obtenerRescatePorId(id);

        if (!rescate) {
            return res.status(404).json({ mensaje: 'Rescate no encontrado.' });
        }

        res.status(200).json(rescate);
    } catch (error) {
        console.error('Error al buscar rescate:', error.message);
        res.status(500).json({ mensaje: 'Error al buscar el rescate.' });
    }
};

// Registrar un nuevo rescate
const registrarRescate = async (req, res) => {
    try {
        const datos = {
            ...req.body,
            estado: req.body.estado || 'Rescatado'
        };

        if (!validarDatos(datos)) {
            return res.status(400).json({ mensaje: 'Los datos del rescate no son válidos.' });
        }

        const nuevoRescate = await crearRescate(datos);
        res.status(201).json(nuevoRescate);
    } catch (error) {
        console.error('Error al registrar rescate:', error.message);
        res.status(500).json({ mensaje: 'Error al registrar el rescate.' });
    }
};

// Actualizar un rescate existente
const modificarRescate = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ mensaje: 'El ID no es válido.' });
        }

        if (!validarDatos(req.body) || !req.body.estado) {
            return res.status(400).json({ mensaje: 'Los datos para actualizar no son válidos.' });
        }

        const rescateActualizado = await actualizarRescate(id, req.body);

        if (!rescateActualizado) {
            return res.status(404).json({ mensaje: 'Rescate no encontrado.' });
        }

        res.status(200).json(rescateActualizado);
    } catch (error) {
        console.error('Error al actualizar rescate:', error.message);
        res.status(500).json({ mensaje: 'Error al actualizar el rescate.' });
    }
};

// Eliminar un rescate
const borrarRescate = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ mensaje: 'El ID no es válido.' });
        }

        const rescateEliminado = await eliminarRescate(id);

        if (!rescateEliminado) {
            return res.status(404).json({ mensaje: 'Rescate no encontrado.' });
        }

        res.status(200).json({
            mensaje: 'Rescate eliminado correctamente.',
            rescate: rescateEliminado
        });
    } catch (error) {
        console.error('Error al eliminar rescate:', error.message);
        res.status(500).json({ mensaje: 'Error al eliminar el rescate.' });
    }
};

module.exports = {
    listarRescates,
    buscarRescate,
    registrarRescate,
    modificarRescate,
    borrarRescate
};

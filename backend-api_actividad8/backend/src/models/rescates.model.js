const pool = require('../config/database');

// Consultar todos los rescates
const obtenerRescates = async () => {
    const consulta = 'SELECT * FROM rescates ORDER BY id DESC';
    const resultado = await pool.query(consulta);
    return resultado.rows;
};

// Consultar un rescate por su ID
const obtenerRescatePorId = async (id) => {
    const consulta = 'SELECT * FROM rescates WHERE id = $1';
    const resultado = await pool.query(consulta, [id]);
    return resultado.rows[0];
};

// Registrar un nuevo rescate
const crearRescate = async (datos) => {
    const { titulo, descripcion, categoria, urgencia, estado } = datos;

    const consulta = `
        INSERT INTO rescates
        (titulo, descripcion, categoria, urgencia, estado)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const valores = [titulo, descripcion, categoria, urgencia, estado];

    const resultado = await pool.query(consulta, valores);
    return resultado.rows[0];
};

// Actualizar un rescate
const actualizarRescate = async (id, datos) => {
    const { titulo, descripcion, categoria, urgencia, estado } = datos;

    const consulta = `
        UPDATE rescates
        SET titulo = $1,
            descripcion = $2,
            categoria = $3,
            urgencia = $4,
            estado = $5
        WHERE id = $6
        RETURNING *
    `;

    const valores = [titulo, descripcion, categoria, urgencia, estado, id];

    const resultado = await pool.query(consulta, valores);
    return resultado.rows[0];
};

// Eliminar un rescate
const eliminarRescate = async (id) => {
    const consulta = 'DELETE FROM rescates WHERE id = $1 RETURNING *';
    const resultado = await pool.query(consulta, [id]);
    return resultado.rows[0];
};

module.exports = {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
};
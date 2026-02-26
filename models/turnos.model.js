const pool = require('../config/db');

// ── Turnos ──────────────────────────────────────────────
const getAllTurnos = () =>
    pool.query('SELECT * FROM turno ORDER BY turno_id');

const getTurnoById = (id) =>
    pool.query('SELECT * FROM turno WHERE turno_id = $1', [id]);

const createTurno = ({ nombre, hora_inicio, hora_fin }) =>
    pool.query(
        'INSERT INTO turno (nombre, hora_inicio, hora_fin) VALUES ($1, $2, $3) RETURNING *',
        [nombre, hora_inicio, hora_fin]
    );

const updateTurno = (id, { nombre, hora_inicio, hora_fin }) =>
    pool.query(
        'UPDATE turno SET nombre=$1, hora_inicio=$2, hora_fin=$3 WHERE turno_id=$4 RETURNING *',
        [nombre, hora_inicio, hora_fin, id]
    );

const removeTurno = (id) =>
    pool.query('DELETE FROM turno WHERE turno_id=$1 RETURNING *', [id]);

// ── Asignaciones ─────────────────────────────────────────
const getAllAsignaciones = () =>
    pool.query(`
    SELECT ta.*, t.nombre AS turno_nombre, t.hora_inicio, t.hora_fin,
           e.nombre AS empleado_nombre, e.apellido_p
    FROM turno_asignacion ta
    JOIN turno t ON t.turno_id = ta.turno_id
    JOIN empleado e ON e.empleado_id = ta.empleado_id
    ORDER BY ta.fecha DESC
  `);

const getAsignacionesByFecha = (fecha) =>
    pool.query(`
    SELECT ta.*, t.nombre AS turno_nombre, e.nombre AS empleado_nombre, e.apellido_p
    FROM turno_asignacion ta
    JOIN turno t ON t.turno_id = ta.turno_id
    JOIN empleado e ON e.empleado_id = ta.empleado_id
    WHERE ta.fecha = $1
    ORDER BY t.hora_inicio
  `, [fecha]);

const createAsignacion = ({ turno_id, empleado_id, fecha }) =>
    pool.query(
        'INSERT INTO turno_asignacion (turno_id, empleado_id, fecha) VALUES ($1, $2, $3) RETURNING *',
        [turno_id, empleado_id, fecha]
    );

const removeAsignacion = (id) =>
    pool.query('DELETE FROM turno_asignacion WHERE turno_asignacion_id=$1 RETURNING *', [id]);

module.exports = {
    getAllTurnos, getTurnoById, createTurno, updateTurno, removeTurno,
    getAllAsignaciones, getAsignacionesByFecha, createAsignacion, removeAsignacion,
};

const pool = require('../config/db');

const getAll = () =>
    pool.query(`
    SELECT e.*, r.nombre AS rol_nombre
    FROM empleado e
    JOIN rol r ON r.rol_id = e.rol_id
    ORDER BY e.empleado_id
  `);

const getById = (id) =>
    pool.query(`
    SELECT e.*, r.nombre AS rol_nombre
    FROM empleado e
    JOIN rol r ON r.rol_id = e.rol_id
    WHERE e.empleado_id = $1
  `, [id]);

const create = ({ nombre, apellido_p, apellido_m, telefono, email, rol_id }) =>
    pool.query(
        `INSERT INTO empleado (nombre, apellido_p, apellido_m, telefono, email, rol_id)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [nombre, apellido_p, apellido_m, telefono, email, rol_id]
    );

const update = (id, { nombre, apellido_p, apellido_m, telefono, email, rol_id, activo }) =>
    pool.query(
        `UPDATE empleado
     SET nombre=$1, apellido_p=$2, apellido_m=$3, telefono=$4, email=$5, rol_id=$6, activo=$7
     WHERE empleado_id=$8 RETURNING *`,
        [nombre, apellido_p, apellido_m, telefono, email, rol_id, activo, id]
    );

// Baja lógica
const deactivate = (id) =>
    pool.query(
        'UPDATE empleado SET activo = FALSE WHERE empleado_id = $1 RETURNING *',
        [id]
    );

module.exports = { getAll, getById, create, update, deactivate };

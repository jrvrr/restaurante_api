const pool = require('../config/db');

const getAll = () =>
    pool.query(`
    SELECT r.*, c.nombre AS cliente_nombre, m.numero AS mesa_numero
    FROM reservacion r
    JOIN cliente c ON c.cliente_id = r.cliente_id
    LEFT JOIN mesa m ON m.mesa_id = r.mesa_id
    ORDER BY r.fecha_hora DESC
  `);

const getById = (id) =>
    pool.query(`
    SELECT r.*, c.nombre AS cliente_nombre, m.numero AS mesa_numero
    FROM reservacion r
    JOIN cliente c ON c.cliente_id = r.cliente_id
    LEFT JOIN mesa m ON m.mesa_id = r.mesa_id
    WHERE r.reservacion_id = $1
  `, [id]);

const create = ({ cliente_id, mesa_id, fecha_hora, personas, notas }) =>
    pool.query(
        `INSERT INTO reservacion (cliente_id, mesa_id, fecha_hora, personas, notas)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [cliente_id, mesa_id, fecha_hora, personas, notas]
    );

const updateEstado = (id, estado) =>
    pool.query(
        'UPDATE reservacion SET estado=$1 WHERE reservacion_id=$2 RETURNING *',
        [estado, id]
    );

const remove = (id) =>
    pool.query('DELETE FROM reservacion WHERE reservacion_id=$1 RETURNING *', [id]);

module.exports = { getAll, getById, create, updateEstado, remove };

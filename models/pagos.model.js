const pool = require('../config/db');

const getAll = () =>
    pool.query(`
    SELECT p.*, o.mesa_id
    FROM pago p
    JOIN orden o ON o.orden_id = p.orden_id
    ORDER BY p.fecha_pago DESC
  `);

const getByOrden = (orden_id) =>
    pool.query('SELECT * FROM pago WHERE orden_id = $1 ORDER BY fecha_pago DESC', [orden_id]);

const create = ({ orden_id, metodo, monto, referencia }) =>
    pool.query(
        'INSERT INTO pago (orden_id, metodo, monto, referencia) VALUES ($1,$2,$3,$4) RETURNING *',
        [orden_id, metodo, monto, referencia]
    );

module.exports = { getAll, getByOrden, create };

const pool = require('../config/db');

// ── Órdenes ──────────────────────────────────────────────────────────────────
const getAll = () =>
    pool.query(`
    SELECT o.*, m.numero AS mesa_numero,
           e.nombre || ' ' || e.apellido_p AS mesero,
           c.nombre AS cliente_nombre
    FROM orden o
    JOIN mesa m ON m.mesa_id = o.mesa_id
    JOIN empleado e ON e.empleado_id = o.mesero_id
    LEFT JOIN cliente c ON c.cliente_id = o.cliente_id
    ORDER BY o.orden_id DESC
  `);

const getById = (id) =>
    pool.query(`
    SELECT o.*, m.numero AS mesa_numero,
           e.nombre || ' ' || e.apellido_p AS mesero,
           c.nombre AS cliente_nombre
    FROM orden o
    JOIN mesa m ON m.mesa_id = o.mesa_id
    JOIN empleado e ON e.empleado_id = o.mesero_id
    LEFT JOIN cliente c ON c.cliente_id = o.cliente_id
    WHERE o.orden_id = $1
  `, [id]);

const getDetalle = (orden_id) =>
    pool.query(`
    SELECT od.*, p.nombre AS platillo_nombre, p.descripcion
    FROM orden_detalle od
    JOIN platillo p ON p.platillo_id = od.platillo_id
    WHERE od.orden_id = $1
    ORDER BY od.orden_detalle_id
  `, [orden_id]);

const create = ({ mesa_id, mesero_id, cliente_id, reservacion_id, observaciones }) =>
    pool.query(
        `INSERT INTO orden (mesa_id, mesero_id, cliente_id, reservacion_id, observaciones)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [mesa_id, mesero_id, cliente_id, reservacion_id, observaciones]
    );

const updateEstado = (id, estado) =>
    pool.query(
        'UPDATE orden SET estado=$1 WHERE orden_id=$2 RETURNING *',
        [estado, id]
    );

const cerrar = (id) =>
    pool.query(
        `UPDATE orden SET estado='CERRADA', fecha_cierre=NOW() WHERE orden_id=$1 RETURNING *`,
        [id]
    );

// ── Detalle ───────────────────────────────────────────────────────────────────
const addDetalle = ({ orden_id, platillo_id, cantidad, precio_unit, notas }) =>
    pool.query(
        `INSERT INTO orden_detalle (orden_id, platillo_id, cantidad, precio_unit, notas)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [orden_id, platillo_id, cantidad, precio_unit, notas]
    );

const removeDetalle = (detalle_id) =>
    pool.query('DELETE FROM orden_detalle WHERE orden_detalle_id=$1 RETURNING *', [detalle_id]);

module.exports = { getAll, getById, getDetalle, create, updateEstado, cerrar, addDetalle, removeDetalle };

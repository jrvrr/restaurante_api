const pool = require('../config/db');

// ── Insumos ───────────────────────────────────────────────
const getAllInsumos = () =>
    pool.query('SELECT * FROM insumo ORDER BY nombre');

const getInsumosBajos = () =>
    pool.query('SELECT * FROM insumo WHERE stock_actual < stock_minimo ORDER BY (stock_minimo - stock_actual) DESC');

const createInsumo = ({ nombre, unidad, stock_actual, stock_minimo }) =>
    pool.query(
        'INSERT INTO insumo (nombre, unidad, stock_actual, stock_minimo) VALUES ($1,$2,$3,$4) RETURNING *',
        [nombre, unidad, stock_actual ?? 0, stock_minimo ?? 0]
    );

const updateInsumo = (id, { nombre, unidad, stock_actual, stock_minimo, activo }) =>
    pool.query(
        'UPDATE insumo SET nombre=$1, unidad=$2, stock_actual=$3, stock_minimo=$4, activo=$5 WHERE insumo_id=$6 RETURNING *',
        [nombre, unidad, stock_actual, stock_minimo, activo, id]
    );

// ── Proveedores (catálogo externo, gestionado por Admin/Gerente) ──────────────
const getAllProveedores = () =>
    pool.query('SELECT * FROM proveedor ORDER BY nombre');

const createProveedor = ({ nombre, telefono, email, rfc, direccion }) =>
    pool.query(
        'INSERT INTO proveedor (nombre, telefono, email, rfc, direccion) VALUES ($1,$2,$3,$4,$5) RETURNING *',
        [nombre, telefono, email, rfc, direccion]
    );

const updateProveedor = (id, { nombre, telefono, email, rfc, direccion }) =>
    pool.query(
        'UPDATE proveedor SET nombre=$1, telefono=$2, email=$3, rfc=$4, direccion=$5 WHERE proveedor_id=$6 RETURNING *',
        [nombre, telefono, email, rfc, direccion, id]
    );

// ── Compras ───────────────────────────────────────────────
const getAllCompras = () =>
    pool.query(`
    SELECT c.*, p.nombre AS proveedor_nombre,
           e.nombre || ' ' || e.apellido_p AS comprador
    FROM compra c
    JOIN proveedor p ON p.proveedor_id = c.proveedor_id
    JOIN empleado e ON e.empleado_id = c.comprador_id
    ORDER BY c.fecha_compra DESC
  `);

const createCompra = ({ proveedor_id, comprador_id, folio, estado, total }) =>
    pool.query(
        'INSERT INTO compra (proveedor_id, comprador_id, folio, estado, total) VALUES ($1,$2,$3,$4,$5) RETURNING *',
        [proveedor_id, comprador_id, folio, estado ?? 'RECIBIDA', total ?? 0]
    );

// ── Movimientos ───────────────────────────────────────────
const getAllMovimientos = () =>
    pool.query(`
    SELECT m.*, i.nombre AS insumo_nombre, i.unidad
    FROM inventario_movimiento m
    JOIN insumo i ON i.insumo_id = m.insumo_id
    ORDER BY m.fecha DESC
  `);

module.exports = {
    getAllInsumos, getInsumosBajos, createInsumo, updateInsumo,
    getAllProveedores, createProveedor, updateProveedor,
    getAllCompras, createCompra,
    getAllMovimientos,
};

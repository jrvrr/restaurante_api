const pool = require('../config/db');

// ── Categorías ───────────────────────────────────────────
const getAllCategorias = () =>
    pool.query('SELECT * FROM categoria_menu ORDER BY categoria_id');

const createCategoria = ({ nombre }) =>
    pool.query('INSERT INTO categoria_menu (nombre) VALUES ($1) RETURNING *', [nombre]);

const removeCategoria = (id) =>
    pool.query('DELETE FROM categoria_menu WHERE categoria_id=$1 RETURNING *', [id]);

// ── Platillos ────────────────────────────────────────────
const getAllPlatillos = ({ disponible } = {}) => {
    const where = disponible !== undefined ? `WHERE p.disponible = ${disponible}` : '';
    return pool.query(`
    SELECT p.*, c.nombre AS categoria_nombre
    FROM platillo p
    JOIN categoria_menu c ON c.categoria_id = p.categoria_id
    ${where}
    ORDER BY c.nombre, p.nombre
  `);
};

const getPlatilloById = (id) =>
    pool.query(`
    SELECT p.*, c.nombre AS categoria_nombre
    FROM platillo p
    JOIN categoria_menu c ON c.categoria_id = p.categoria_id
    WHERE p.platillo_id = $1
  `, [id]);

const createPlatillo = ({ categoria_id, nombre, descripcion, precio, disponible }) =>
    pool.query(
        `INSERT INTO platillo (categoria_id, nombre, descripcion, precio, disponible)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [categoria_id, nombre, descripcion, precio, disponible ?? true]
    );

const updatePlatillo = (id, { categoria_id, nombre, descripcion, precio, disponible }) =>
    pool.query(
        `UPDATE platillo SET categoria_id=$1, nombre=$2, descripcion=$3, precio=$4, disponible=$5
     WHERE platillo_id=$6 RETURNING *`,
        [categoria_id, nombre, descripcion, precio, disponible, id]
    );

const removePlatillo = (id) =>
    pool.query('DELETE FROM platillo WHERE platillo_id=$1 RETURNING *', [id]);

module.exports = {
    getAllCategorias, createCategoria, removeCategoria,
    getAllPlatillos, getPlatilloById, createPlatillo, updatePlatillo, removePlatillo,
};

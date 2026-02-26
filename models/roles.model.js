const pool = require('../config/db');

const getAll = () =>
    pool.query('SELECT * FROM rol ORDER BY rol_id');

const getById = (id) =>
    pool.query('SELECT * FROM rol WHERE rol_id = $1', [id]);

const create = ({ nombre, descripcion }) =>
    pool.query(
        'INSERT INTO rol (nombre, descripcion) VALUES ($1, $2) RETURNING *',
        [nombre, descripcion]
    );

const update = (id, { nombre, descripcion }) =>
    pool.query(
        'UPDATE rol SET nombre = $1, descripcion = $2 WHERE rol_id = $3 RETURNING *',
        [nombre, descripcion, id]
    );

const remove = (id) =>
    pool.query('DELETE FROM rol WHERE rol_id = $1 RETURNING *', [id]);

module.exports = { getAll, getById, create, update, remove };

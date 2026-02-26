const pool = require('../config/db');

const getAll = ({ estado, ubicacion } = {}) => {
    const conditions = [];
    const values = [];
    if (estado) { conditions.push(`estado = $${values.length + 1}`); values.push(estado); }
    if (ubicacion) { conditions.push(`ubicacion = $${values.length + 1}`); values.push(ubicacion); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    return pool.query(`SELECT * FROM mesa ${where} ORDER BY numero`, values);
};

const getById = (id) =>
    pool.query('SELECT * FROM mesa WHERE mesa_id = $1', [id]);

const create = ({ numero, capacidad, ubicacion, estado }) =>
    pool.query(
        'INSERT INTO mesa (numero, capacidad, ubicacion, estado) VALUES ($1,$2,$3,$4) RETURNING *',
        [numero, capacidad, ubicacion, estado || 'LIBRE']
    );

const update = (id, { numero, capacidad, ubicacion, estado }) =>
    pool.query(
        'UPDATE mesa SET numero=$1, capacidad=$2, ubicacion=$3, estado=$4 WHERE mesa_id=$5 RETURNING *',
        [numero, capacidad, ubicacion, estado, id]
    );

const remove = (id) =>
    pool.query('DELETE FROM mesa WHERE mesa_id=$1 RETURNING *', [id]);

module.exports = { getAll, getById, create, update, remove };

const model = require('../models/roles.model');

const getAll = async (req, res) => {
    try {
        const { rows } = await model.getAll();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getById = async (req, res) => {
    try {
        const { rows } = await model.getById(req.params.id);
        if (!rows.length) return res.status(404).json({ error: 'Rol no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    try {
        const { rows } = await model.create(req.body);
        res.status(201).json(rows[0]);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const update = async (req, res) => {
    try {
        const { rows } = await model.update(req.params.id, req.body);
        if (!rows.length) return res.status(404).json({ error: 'Rol no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        const { rows } = await model.remove(req.params.id);
        if (!rows.length) return res.status(404).json({ error: 'Rol no encontrado' });
        res.json({ mensaje: 'Rol eliminado', rol: rows[0] });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = { getAll, getById, create, update, remove };

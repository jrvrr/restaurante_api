const model = require('../models/mesas.model');

const getAll = async (req, res) => {
    try {
        const { estado, ubicacion } = req.query;
        const { rows } = await model.getAll({ estado, ubicacion });
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getById = async (req, res) => {
    try {
        const { rows } = await model.getById(req.params.id);
        if (!rows.length) return res.status(404).json({ error: 'Mesa no encontrada' });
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
        if (!rows.length) return res.status(404).json({ error: 'Mesa no encontrada' });
        res.json(rows[0]);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        const { rows } = await model.remove(req.params.id);
        if (!rows.length) return res.status(404).json({ error: 'Mesa no encontrada' });
        res.json({ mensaje: 'Mesa eliminada', mesa: rows[0] });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = { getAll, getById, create, update, remove };

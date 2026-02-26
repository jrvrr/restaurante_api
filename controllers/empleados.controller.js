const model = require('../models/empleados.model');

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
        if (!rows.length) return res.status(404).json({ error: 'Empleado no encontrado' });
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
        if (!rows.length) return res.status(404).json({ error: 'Empleado no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Baja lógica (activo = false)
const deactivate = async (req, res) => {
    try {
        const { rows } = await model.deactivate(req.params.id);
        if (!rows.length) return res.status(404).json({ error: 'Empleado no encontrado' });
        res.json({ mensaje: 'Empleado dado de baja', empleado: rows[0] });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = { getAll, getById, create, update, deactivate };

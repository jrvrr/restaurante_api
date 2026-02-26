const model = require('../models/cocina.model');

const getOrdenesActivas = async (req, res) => {
    try {
        const { rows } = await model.getOrdenesActivas();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateItemEstado = async (req, res) => {
    try {
        const { rows } = await model.updateItemEstado(req.params.id, req.body.estado);
        if (!rows.length) return res.status(404).json({ error: 'Item no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = { getOrdenesActivas, updateItemEstado };

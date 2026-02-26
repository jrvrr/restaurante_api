const model = require('../models/ordenes.model');

const getAll = async (req, res) => { try { const { rows } = await model.getAll(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };

const getById = async (req, res) => {
    try {
        const { rows } = await model.getById(req.params.id);
        if (!rows.length) return res.status(404).json({ error: 'Orden no encontrada' });
        const detalle = (await model.getDetalle(req.params.id)).rows;
        res.json({ ...rows[0], detalle });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => { try { const { rows } = await model.create(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

const updateEstado = async (req, res) => { try { const { rows } = await model.updateEstado(req.params.id, req.body.estado); if (!rows.length) return res.status(404).json({ error: 'Orden no encontrada' }); res.json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

const cerrar = async (req, res) => { try { const { rows } = await model.cerrar(req.params.id); if (!rows.length) return res.status(404).json({ error: 'Orden no encontrada' }); res.json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

const addDetalle = async (req, res) => { try { const { rows } = await model.addDetalle({ orden_id: req.params.id, ...req.body }); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

const removeDetalle = async (req, res) => { try { const { rows } = await model.removeDetalle(req.params.detalle_id); if (!rows.length) return res.status(404).json({ error: 'Item no encontrado' }); res.json({ mensaje: 'Item eliminado' }); } catch (err) { res.status(400).json({ error: err.message }); } };

module.exports = { getAll, getById, create, updateEstado, cerrar, addDetalle, removeDetalle };

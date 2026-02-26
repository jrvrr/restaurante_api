const model = require('../models/pagos.model');

const getAll = async (req, res) => { try { const { rows } = await model.getAll(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const getByOrden = async (req, res) => { try { const { rows } = await model.getByOrden(req.params.orden_id); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const create = async (req, res) => { try { const { rows } = await model.create(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

module.exports = { getAll, getByOrden, create };

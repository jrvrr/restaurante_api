const model = require('../models/inventario.model');

const getAllInsumos = async (req, res) => { try { const { rows } = await model.getAllInsumos(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const getInsumosBajos = async (req, res) => { try { const { rows } = await model.getInsumosBajos(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const createInsumo = async (req, res) => { try { const { rows } = await model.createInsumo(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const updateInsumo = async (req, res) => { try { const { rows } = await model.updateInsumo(req.params.id, req.body); if (!rows.length) return res.status(404).json({ error: 'Insumo no encontrado' }); res.json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

const getAllProveedores = async (req, res) => { try { const { rows } = await model.getAllProveedores(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const createProveedor = async (req, res) => { try { const { rows } = await model.createProveedor(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const updateProveedor = async (req, res) => { try { const { rows } = await model.updateProveedor(req.params.id, req.body); if (!rows.length) return res.status(404).json({ error: 'Proveedor no encontrado' }); res.json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

const getAllCompras = async (req, res) => { try { const { rows } = await model.getAllCompras(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const createCompra = async (req, res) => { try { const { rows } = await model.createCompra(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };

const getAllMovimientos = async (req, res) => { try { const { rows } = await model.getAllMovimientos(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };

module.exports = { getAllInsumos, getInsumosBajos, createInsumo, updateInsumo, getAllProveedores, createProveedor, updateProveedor, getAllCompras, createCompra, getAllMovimientos };

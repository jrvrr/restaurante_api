const model = require('../models/menu.model');

const getAllCategorias = async (req, res) => { try { const { rows } = await model.getAllCategorias(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const createCategoria = async (req, res) => { try { const { rows } = await model.createCategoria(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const removeCategoria = async (req, res) => { try { const { rows } = await model.removeCategoria(req.params.id); if (!rows.length) return res.status(404).json({ error: 'Categoría no encontrada' }); res.json({ mensaje: 'Categoría eliminada' }); } catch (err) { res.status(400).json({ error: err.message }); } };

const getAllPlatillos = async (req, res) => { try { const { disponible } = req.query; const { rows } = await model.getAllPlatillos({ disponible: disponible === 'true' ? true : disponible === 'false' ? false : undefined }); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const getPlatilloById = async (req, res) => { try { const { rows } = await model.getPlatilloById(req.params.id); if (!rows.length) return res.status(404).json({ error: 'Platillo no encontrado' }); res.json(rows[0]); } catch (err) { res.status(500).json({ error: err.message }); } };
const createPlatillo = async (req, res) => { try { const { rows } = await model.createPlatillo(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const updatePlatillo = async (req, res) => { try { const { rows } = await model.updatePlatillo(req.params.id, req.body); if (!rows.length) return res.status(404).json({ error: 'Platillo no encontrado' }); res.json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const removePlatillo = async (req, res) => { try { const { rows } = await model.removePlatillo(req.params.id); if (!rows.length) return res.status(404).json({ error: 'Platillo no encontrado' }); res.json({ mensaje: 'Platillo eliminado' }); } catch (err) { res.status(400).json({ error: err.message }); } };

module.exports = { getAllCategorias, createCategoria, removeCategoria, getAllPlatillos, getPlatilloById, createPlatillo, updatePlatillo, removePlatillo };

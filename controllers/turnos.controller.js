const model = require('../models/turnos.model');

const getAllTurnos = async (req, res) => { try { const { rows } = await model.getAllTurnos(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const getTurnoById = async (req, res) => { try { const { rows } = await model.getTurnoById(req.params.id); if (!rows.length) return res.status(404).json({ error: 'Turno no encontrado' }); res.json(rows[0]); } catch (err) { res.status(500).json({ error: err.message }); } };
const createTurno = async (req, res) => { try { const { rows } = await model.createTurno(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const updateTurno = async (req, res) => { try { const { rows } = await model.updateTurno(req.params.id, req.body); if (!rows.length) return res.status(404).json({ error: 'Turno no encontrado' }); res.json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const removeTurno = async (req, res) => { try { const { rows } = await model.removeTurno(req.params.id); if (!rows.length) return res.status(404).json({ error: 'Turno no encontrado' }); res.json({ mensaje: 'Turno eliminado' }); } catch (err) { res.status(400).json({ error: err.message }); } };

const getAllAsignaciones = async (req, res) => { try { const { rows } = await model.getAllAsignaciones(); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const getAsignacionesByFecha = async (req, res) => { try { const { rows } = await model.getAsignacionesByFecha(req.params.fecha); res.json(rows); } catch (err) { res.status(500).json({ error: err.message }); } };
const createAsignacion = async (req, res) => { try { const { rows } = await model.createAsignacion(req.body); res.status(201).json(rows[0]); } catch (err) { res.status(400).json({ error: err.message }); } };
const removeAsignacion = async (req, res) => { try { const { rows } = await model.removeAsignacion(req.params.id); if (!rows.length) return res.status(404).json({ error: 'Asignación no encontrada' }); res.json({ mensaje: 'Asignación eliminada' }); } catch (err) { res.status(400).json({ error: err.message }); } };

module.exports = { getAllTurnos, getTurnoById, createTurno, updateTurno, removeTurno, getAllAsignaciones, getAsignacionesByFecha, createAsignacion, removeAsignacion };

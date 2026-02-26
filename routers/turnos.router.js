const { Router } = require('express');
const ctrl = require('../controllers/turnos.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Turnos
 *     description: Gestión de turnos de trabajo y asignaciones de personal
 */

/**
 * @openapi
 * /turnos:
 *   get:
 *     tags: [Turnos]
 *     summary: Listar todos los turnos
 *     responses:
 *       200:
 *         description: Lista de turnos
 *   post:
 *     tags: [Turnos]
 *     summary: Crear un turno
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, hora_inicio, hora_fin]
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: NOCTURNO
 *               hora_inicio:
 *                 type: string
 *                 example: "23:00"
 *               hora_fin:
 *                 type: string
 *                 example: "07:00"
 *     responses:
 *       201:
 *         description: Turno creado
 */
router.get('/', ctrl.getAllTurnos);
router.post('/', ctrl.createTurno);

/**
 * @openapi
 * /turnos/{id}:
 *   get:
 *     tags: [Turnos]
 *     summary: Obtener turno por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Turno encontrado
 *   put:
 *     tags: [Turnos]
 *     summary: Actualizar turno
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               hora_inicio:
 *                 type: string
 *               hora_fin:
 *                 type: string
 *     responses:
 *       200:
 *         description: Turno actualizado
 *   delete:
 *     tags: [Turnos]
 *     summary: Eliminar turno
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Turno eliminado
 */
router.get('/:id', ctrl.getTurnoById);
router.put('/:id', ctrl.updateTurno);
router.delete('/:id', ctrl.removeTurno);

/**
 * @openapi
 * /turnos/asignaciones:
 *   get:
 *     tags: [Turnos]
 *     summary: Listar todas las asignaciones de turno
 *     responses:
 *       200:
 *         description: Lista de asignaciones
 *   post:
 *     tags: [Turnos]
 *     summary: Asignar empleado a turno en una fecha
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [turno_id, empleado_id, fecha]
 *             properties:
 *               turno_id:
 *                 type: integer
 *               empleado_id:
 *                 type: integer
 *               fecha:
 *                 type: string
 *                 format: date
 *                 example: "2026-02-26"
 *     responses:
 *       201:
 *         description: Asignación creada
 */
router.get('/asignaciones', ctrl.getAllAsignaciones);
router.post('/asignaciones', ctrl.createAsignacion);

/**
 * @openapi
 * /turnos/asignaciones/fecha/{fecha}:
 *   get:
 *     tags: [Turnos]
 *     summary: Asignaciones de una fecha específica
 *     parameters:
 *       - in: path
 *         name: fecha
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Asignaciones del día
 */
router.get('/asignaciones/fecha/:fecha', ctrl.getAsignacionesByFecha);

/**
 * @openapi
 * /turnos/asignaciones/{id}:
 *   delete:
 *     tags: [Turnos]
 *     summary: Eliminar asignación de turno
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Asignación eliminada
 */
router.delete('/asignaciones/:id', ctrl.removeAsignacion);

module.exports = router;

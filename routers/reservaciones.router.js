const { Router } = require('express');
const ctrl = require('../controllers/reservaciones.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Reservaciones
 *     description: Reservaciones de clientes en mesas
 */

/**
 * @openapi
 * /reservaciones:
 *   get:
 *     tags: [Reservaciones]
 *     summary: Listar todas las reservaciones
 *     responses:
 *       200:
 *         description: Lista de reservaciones con cliente y mesa
 *   post:
 *     tags: [Reservaciones]
 *     summary: Crear una nueva reservación
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [cliente_id, fecha_hora, personas]
 *             properties:
 *               cliente_id:
 *                 type: integer
 *               mesa_id:
 *                 type: integer
 *               fecha_hora:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-02-26T20:00:00"
 *               personas:
 *                 type: integer
 *               notas:
 *                 type: string
 *     responses:
 *       201:
 *         description: Reservación creada
 */
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);

/**
 * @openapi
 * /reservaciones/{id}:
 *   get:
 *     tags: [Reservaciones]
 *     summary: Obtener reservación por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reservación encontrada
 *   patch:
 *     tags: [Reservaciones]
 *     summary: Actualizar estado de reservación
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
 *             required: [estado]
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [PROGRAMADA, CONFIRMADA, CANCELADA, NO_SHOW, COMPLETADA]
 *     responses:
 *       200:
 *         description: Estado actualizado
 *   delete:
 *     tags: [Reservaciones]
 *     summary: Eliminar reservación
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reservación eliminada
 */
router.get('/:id', ctrl.getById);
router.patch('/:id', ctrl.updateEstado);
router.delete('/:id', ctrl.remove);

module.exports = router;

const { Router } = require('express');
const ctrl = require('../controllers/pagos.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Pagos
 *     description: Registro y consulta de pagos de órdenes
 */

/**
 * @openapi
 * /pagos:
 *   get:
 *     tags: [Pagos]
 *     summary: Listar todos los pagos
 *     responses:
 *       200:
 *         description: Lista de pagos
 *   post:
 *     tags: [Pagos]
 *     summary: Registrar un pago
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [orden_id, metodo, monto]
 *             properties:
 *               orden_id:
 *                 type: integer
 *               metodo:
 *                 type: string
 *                 enum: [EFECTIVO, TARJETA, TRANSFERENCIA]
 *               monto:
 *                 type: number
 *               referencia:
 *                 type: string
 *                 example: VISA-****-1234
 *     responses:
 *       201:
 *         description: Pago registrado
 */
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);

/**
 * @openapi
 * /pagos/orden/{orden_id}:
 *   get:
 *     tags: [Pagos]
 *     summary: Pagos de una orden específica
 *     parameters:
 *       - in: path
 *         name: orden_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pagos de la orden
 */
router.get('/orden/:orden_id', ctrl.getByOrden);

module.exports = router;

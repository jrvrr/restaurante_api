const { Router } = require('express');
const ctrl = require('../controllers/cocina.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Cocina
 *     description: Cola de producción — vista y control del equipo de cocina
 */

/**
 * @openapi
 * /cocina/ordenes:
 *   get:
 *     tags: [Cocina]
 *     summary: Órdenes enviadas a cocina con items pendientes
 *     description: Retorna todas las órdenes en estado ENVIADA_COCINA con sus ítems en preparación o listos
 *     responses:
 *       200:
 *         description: Lista de órdenes activas en cocina
 */
router.get('/ordenes', ctrl.getOrdenesActivas);

/**
 * @openapi
 * /cocina/detalle/{id}/estado:
 *   patch:
 *     tags: [Cocina]
 *     summary: Actualizar estado de un ítem de orden en cocina
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del orden_detalle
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
 *                 enum: [EN_PREPARACION, LISTO, SERVIDO, CANCELADO]
 *     responses:
 *       200:
 *         description: Estado del ítem actualizado
 *       404:
 *         description: Ítem no encontrado
 */
router.patch('/detalle/:id/estado', ctrl.updateItemEstado);

module.exports = router;

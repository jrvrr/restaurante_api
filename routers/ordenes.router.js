const { Router } = require('express');
const ctrl = require('../controllers/ordenes.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Órdenes
 *     description: Órdenes de mesa — apertura, ítems, estados y cierre
 */

/**
 * @openapi
 * /ordenes:
 *   get:
 *     tags: [Órdenes]
 *     summary: Listar todas las órdenes
 *     responses:
 *       200:
 *         description: Lista de órdenes con mesero y mesa
 *   post:
 *     tags: [Órdenes]
 *     summary: Abrir nueva orden
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [mesa_id, mesero_id]
 *             properties:
 *               mesa_id:
 *                 type: integer
 *               mesero_id:
 *                 type: integer
 *               cliente_id:
 *                 type: integer
 *               reservacion_id:
 *                 type: integer
 *               observaciones:
 *                 type: string
 *     responses:
 *       201:
 *         description: Orden abierta
 */
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);

/**
 * @openapi
 * /ordenes/{id}:
 *   get:
 *     tags: [Órdenes]
 *     summary: Obtener orden con su detalle completo
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Orden con detalle embebido
 */
router.get('/:id', ctrl.getById);

/**
 * @openapi
 * /ordenes/{id}/estado:
 *   patch:
 *     tags: [Órdenes]
 *     summary: Cambiar estado de la orden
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
 *                 enum: [ABIERTA, ENVIADA_COCINA, SERVIDA, CERRADA, CANCELADA]
 *     responses:
 *       200:
 *         description: Estado actualizado
 */
router.patch('/:id/estado', ctrl.updateEstado);

/**
 * @openapi
 * /ordenes/{id}/cerrar:
 *   patch:
 *     tags: [Órdenes]
 *     summary: Cerrar una orden (registra fecha_cierre automáticamente)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Orden cerrada
 */
router.patch('/:id/cerrar', ctrl.cerrar);

/**
 * @openapi
 * /ordenes/{id}/detalle:
 *   post:
 *     tags: [Órdenes]
 *     summary: Agregar platillo a la orden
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
 *             required: [platillo_id, cantidad, precio_unit]
 *             properties:
 *               platillo_id:
 *                 type: integer
 *               cantidad:
 *                 type: integer
 *               precio_unit:
 *                 type: number
 *               notas:
 *                 type: string
 *     responses:
 *       201:
 *         description: Item agregado
 */
router.post('/:id/detalle', ctrl.addDetalle);

/**
 * @openapi
 * /ordenes/{id}/detalle/{detalle_id}:
 *   delete:
 *     tags: [Órdenes]
 *     summary: Quitar un item de la orden
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: detalle_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Item eliminado
 */
router.delete('/:id/detalle/:detalle_id', ctrl.removeDetalle);

module.exports = router;

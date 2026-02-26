const { Router } = require('express');
const ctrl = require('../controllers/mesas.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Mesas
 *     description: Gestión de mesas del restaurante
 */

/**
 * @openapi
 * /mesas:
 *   get:
 *     tags: [Mesas]
 *     summary: Listar mesas (filtros opcionales por estado y ubicación)
 *     parameters:
 *       - in: query
 *         name: estado
 *         schema:
 *           type: string
 *           enum: [LIBRE, RESERVADA, OCUPADA, FUERA_SERVICIO]
 *       - in: query
 *         name: ubicacion
 *         schema:
 *           type: string
 *           enum: [SALON, TERRAZA, BARRA, PRIVADO]
 *     responses:
 *       200:
 *         description: Lista de mesas
 *   post:
 *     tags: [Mesas]
 *     summary: Crear nueva mesa
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [numero, capacidad, ubicacion]
 *             properties:
 *               numero:
 *                 type: integer
 *               capacidad:
 *                 type: integer
 *               ubicacion:
 *                 type: string
 *                 enum: [SALON, TERRAZA, BARRA, PRIVADO]
 *               estado:
 *                 type: string
 *                 enum: [LIBRE, RESERVADA, OCUPADA, FUERA_SERVICIO]
 *     responses:
 *       201:
 *         description: Mesa creada
 */
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);

/**
 * @openapi
 * /mesas/{id}:
 *   get:
 *     tags: [Mesas]
 *     summary: Obtener mesa por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Mesa encontrada
 *       404:
 *         description: No encontrada
 *   put:
 *     tags: [Mesas]
 *     summary: Actualizar mesa (estado, capacidad, ubicación)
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
 *               numero:
 *                 type: integer
 *               capacidad:
 *                 type: integer
 *               ubicacion:
 *                 type: string
 *               estado:
 *                 type: string
 *                 enum: [LIBRE, RESERVADA, OCUPADA, FUERA_SERVICIO]
 *     responses:
 *       200:
 *         description: Mesa actualizada
 *   delete:
 *     tags: [Mesas]
 *     summary: Eliminar mesa
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Mesa eliminada
 */
router.get('/:id', ctrl.getById);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;

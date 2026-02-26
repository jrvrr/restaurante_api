const { Router } = require('express');
const ctrl = require('../controllers/empleados.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Empleados
 *     description: Gestión de empleados internos del restaurante
 */

/**
 * @openapi
 * /empleados:
 *   get:
 *     tags: [Empleados]
 *     summary: Listar todos los empleados con su rol
 *     responses:
 *       200:
 *         description: Lista de empleados
 *   post:
 *     tags: [Empleados]
 *     summary: Dar de alta un nuevo empleado
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, apellido_p, rol_id]
 *             properties:
 *               nombre:
 *                 type: string
 *               apellido_p:
 *                 type: string
 *               apellido_m:
 *                 type: string
 *               telefono:
 *                 type: string
 *               email:
 *                 type: string
 *               rol_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Empleado dado de alta
 */
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);

/**
 * @openapi
 * /empleados/{id}:
 *   get:
 *     tags: [Empleados]
 *     summary: Obtener empleado por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Empleado encontrado
 *       404:
 *         description: No encontrado
 *   put:
 *     tags: [Empleados]
 *     summary: Actualizar datos de un empleado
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
 *               apellido_p:
 *                 type: string
 *               apellido_m:
 *                 type: string
 *               telefono:
 *                 type: string
 *               email:
 *                 type: string
 *               rol_id:
 *                 type: integer
 *               activo:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Empleado actualizado
 *   delete:
 *     tags: [Empleados]
 *     summary: Dar de baja lógica a un empleado (activo=false)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Empleado dado de baja
 */
router.get('/:id', ctrl.getById);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.deactivate);

module.exports = router;

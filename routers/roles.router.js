const { Router } = require('express');
const ctrl = require('../controllers/roles.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Roles
 *     description: Gestión de roles internos del restaurante (ADMIN, GERENTE, MESERO, COCINA, CAJERO)
 */

/**
 * @openapi
 * /roles:
 *   get:
 *     tags: [Roles]
 *     summary: Obtener todos los roles
 *     responses:
 *       200:
 *         description: Lista de roles
 *   post:
 *     tags: [Roles]
 *     summary: Crear un nuevo rol
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre]
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: BARMAN
 *               descripcion:
 *                 type: string
 *                 example: Encargado de la barra de bebidas
 *     responses:
 *       201:
 *         description: Rol creado
 */
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);

/**
 * @openapi
 * /roles/{id}:
 *   get:
 *     tags: [Roles]
 *     summary: Obtener un rol por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rol encontrado
 *       404:
 *         description: Rol no encontrado
 *   put:
 *     tags: [Roles]
 *     summary: Actualizar un rol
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
 *               descripcion:
 *                 type: string
 *     responses:
 *       200:
 *         description: Rol actualizado
 *   delete:
 *     tags: [Roles]
 *     summary: Eliminar un rol
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rol eliminado
 */
router.get('/:id', ctrl.getById);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;

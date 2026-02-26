const { Router } = require('express');
const ctrl = require('../controllers/menu.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Menú
 *     description: Categorías del menú y platillos disponibles
 */

/**
 * @openapi
 * /menu/categorias:
 *   get:
 *     tags: [Menú]
 *     summary: Listar categorías del menú
 *     responses:
 *       200:
 *         description: Lista de categorías
 *   post:
 *     tags: [Menú]
 *     summary: Crear categoría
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
 *                 example: SOPAS
 *     responses:
 *       201:
 *         description: Categoría creada
 */
router.get('/categorias', ctrl.getAllCategorias);
router.post('/categorias', ctrl.createCategoria);

/**
 * @openapi
 * /menu/categorias/{id}:
 *   delete:
 *     tags: [Menú]
 *     summary: Eliminar categoría
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Categoría eliminada
 */
router.delete('/categorias/:id', ctrl.removeCategoria);

/**
 * @openapi
 * /menu/platillos:
 *   get:
 *     tags: [Menú]
 *     summary: Listar platillos (filtro opcional por disponibilidad)
 *     parameters:
 *       - in: query
 *         name: disponible
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: Lista de platillos con categoría
 *   post:
 *     tags: [Menú]
 *     summary: Crear platillo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [categoria_id, nombre, precio]
 *             properties:
 *               categoria_id:
 *                 type: integer
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               precio:
 *                 type: number
 *               disponible:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Platillo creado
 */
router.get('/platillos', ctrl.getAllPlatillos);
router.post('/platillos', ctrl.createPlatillo);

/**
 * @openapi
 * /menu/platillos/{id}:
 *   get:
 *     tags: [Menú]
 *     summary: Obtener platillo por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Platillo encontrado
 *   put:
 *     tags: [Menú]
 *     summary: Actualizar platillo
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
 *               categoria_id:
 *                 type: integer
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               precio:
 *                 type: number
 *               disponible:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Platillo actualizado
 *   delete:
 *     tags: [Menú]
 *     summary: Eliminar platillo
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Platillo eliminado
 */
router.get('/platillos/:id', ctrl.getPlatilloById);
router.put('/platillos/:id', ctrl.updatePlatillo);
router.delete('/platillos/:id', ctrl.removePlatillo);

module.exports = router;

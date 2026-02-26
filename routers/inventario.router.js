const { Router } = require('express');
const ctrl = require('../controllers/inventario.controller');

const router = Router();

/**
 * @openapi
 * tags:
 *   - name: Inventario
 *     description: Insumos, proveedores externos, compras y movimientos de inventario
 */

/**
 * @openapi
 * /inventario/insumos:
 *   get:
 *     tags: [Inventario]
 *     summary: Listar todos los insumos
 *     responses:
 *       200:
 *         description: Lista de insumos con stock
 *   post:
 *     tags: [Inventario]
 *     summary: Registrar nuevo insumo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, unidad]
 *             properties:
 *               nombre:
 *                 type: string
 *               unidad:
 *                 type: string
 *                 enum: [KG, G, L, ML, PZA]
 *               stock_actual:
 *                 type: number
 *               stock_minimo:
 *                 type: number
 *     responses:
 *       201:
 *         description: Insumo creado
 */
router.get('/insumos', ctrl.getAllInsumos);
router.post('/insumos', ctrl.createInsumo);

/**
 * @openapi
 * /inventario/insumos/bajos:
 *   get:
 *     tags: [Inventario]
 *     summary: Insumos bajo stock mínimo (alertas)
 *     responses:
 *       200:
 *         description: Insumos con stock_actual < stock_minimo
 */
router.get('/insumos/bajos', ctrl.getInsumosBajos);

/**
 * @openapi
 * /inventario/insumos/{id}:
 *   put:
 *     tags: [Inventario]
 *     summary: Actualizar insumo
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
 *               unidad:
 *                 type: string
 *               stock_actual:
 *                 type: number
 *               stock_minimo:
 *                 type: number
 *               activo:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Insumo actualizado
 */
router.put('/insumos/:id', ctrl.updateInsumo);

/**
 * @openapi
 * /inventario/proveedores:
 *   get:
 *     tags: [Inventario]
 *     summary: Listar proveedores externos (catálogo)
 *     responses:
 *       200:
 *         description: Lista de proveedores
 *   post:
 *     tags: [Inventario]
 *     summary: Registrar proveedor externo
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
 *               telefono:
 *                 type: string
 *               email:
 *                 type: string
 *               rfc:
 *                 type: string
 *               direccion:
 *                 type: string
 *     responses:
 *       201:
 *         description: Proveedor registrado
 */
router.get('/proveedores', ctrl.getAllProveedores);
router.post('/proveedores', ctrl.createProveedor);

/**
 * @openapi
 * /inventario/proveedores/{id}:
 *   put:
 *     tags: [Inventario]
 *     summary: Actualizar proveedor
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
 *               telefono:
 *                 type: string
 *               email:
 *                 type: string
 *               rfc:
 *                 type: string
 *               direccion:
 *                 type: string
 *     responses:
 *       200:
 *         description: Proveedor actualizado
 */
router.put('/proveedores/:id', ctrl.updateProveedor);

/**
 * @openapi
 * /inventario/compras:
 *   get:
 *     tags: [Inventario]
 *     summary: Listar todas las compras a proveedores
 *     responses:
 *       200:
 *         description: Lista de compras con proveedor y comprador
 *   post:
 *     tags: [Inventario]
 *     summary: Registrar nueva compra
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [proveedor_id, comprador_id]
 *             properties:
 *               proveedor_id:
 *                 type: integer
 *               comprador_id:
 *                 type: integer
 *               folio:
 *                 type: string
 *               estado:
 *                 type: string
 *                 enum: [PENDIENTE, RECIBIDA, CANCELADA]
 *               total:
 *                 type: number
 *     responses:
 *       201:
 *         description: Compra registrada
 */
router.get('/compras', ctrl.getAllCompras);
router.post('/compras', ctrl.createCompra);

/**
 * @openapi
 * /inventario/movimientos:
 *   get:
 *     tags: [Inventario]
 *     summary: Historial de movimientos de inventario
 *     responses:
 *       200:
 *         description: Lista de movimientos (entradas, salidas, ajustes)
 */
router.get('/movimientos', ctrl.getAllMovimientos);

module.exports = router;

require('dotenv').config();
const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// ── Routers ──────────────────────────────────────────────
const rolesRouter = require('./routers/roles.router');
const empleadosRouter = require('./routers/empleados.router');
const turnosRouter = require('./routers/turnos.router');
const mesasRouter = require('./routers/mesas.router');
const reservacionesRouter = require('./routers/reservaciones.router');
const ordenesRouter = require('./routers/ordenes.router');
const pagosRouter = require('./routers/pagos.router');
const menuRouter = require('./routers/menu.router');
const inventarioRouter = require('./routers/inventario.router');
const cocinaRouter = require('./routers/cocina.router');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ───────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Swagger configuration ────────────────────────────────
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: '🍽️ Restaurante API',
            version: '1.0.0',
            description: `
## Sistema de gestión para restaurante

API REST completa para la operación interna del restaurante.

### Cargos internos cubiertos
| Rol       | Módulos principales                                   |
|-----------|-------------------------------------------------------|
| ADMIN     | Roles, Empleados, Menú, Inventario                    |
| GERENTE   | Empleados, Turnos, Mesas, Reservaciones               |
| MESERO    | Mesas, Reservaciones, Órdenes                         |
| COCINA    | Cocina (cola de producción)                           |
| CAJERO    | Órdenes, Pagos                                        |

> Los **proveedores** son entidades externas; se gestionan en Inventario solo para supply chain.
      `,
        },
        servers: [
            { url: `http://localhost:${PORT}`, description: 'Servidor local' },
        ],
    },
    apis: ['./routers/*.router.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: '🍽️ Restaurante API Docs',
    customCss: `
    .swagger-ui .topbar { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); }
    .swagger-ui .topbar .download-url-wrapper { display: none; }
    .swagger-ui .info h2 { color: #e94560; }
  `,
}));

app.get('/api-docs/json', (req, res) => res.json(swaggerSpec));

// ── Rutas ────────────────────────────────────────────────
app.use('/roles', rolesRouter);
app.use('/empleados', empleadosRouter);
app.use('/turnos', turnosRouter);
app.use('/mesas', mesasRouter);
app.use('/reservaciones', reservacionesRouter);
app.use('/ordenes', ordenesRouter);
app.use('/pagos', pagosRouter);
app.use('/menu', menuRouter);
app.use('/inventario', inventarioRouter);
app.use('/cocina', cocinaRouter);

// ── Health check ─────────────────────────────────────────
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        app: 'restaurante-api',
        timestamp: new Date().toISOString(),
    });
});

// ── 404 ──────────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.path}` });
});

// ── Error handler ─────────────────────────────────────────
app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor' });
});

// ── Start ─────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🍽️  Restaurante API corriendo en http://localhost:${PORT}`);
    console.log(`📚 Swagger UI en http://localhost:${PORT}/api-docs\n`);
});

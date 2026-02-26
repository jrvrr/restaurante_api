const pool = require('../config/db');

const getOrdenesActivas = () =>
    pool.query(`
    SELECT o.orden_id, o.estado AS orden_estado, m.numero AS mesa_numero,
           od.orden_detalle_id, od.cantidad, od.estado AS item_estado, od.notas,
           p.nombre AS platillo_nombre
    FROM orden o
    JOIN mesa m ON m.mesa_id = o.mesa_id
    JOIN orden_detalle od ON od.orden_id = o.orden_id
    JOIN platillo p ON p.platillo_id = od.platillo_id
    WHERE o.estado = 'ENVIADA_COCINA'
      AND od.estado IN ('CAPTURADO','EN_PREPARACION','LISTO')
    ORDER BY o.orden_id, od.orden_detalle_id
  `);

const updateItemEstado = (detalle_id, estado) =>
    pool.query(
        'UPDATE orden_detalle SET estado=$1 WHERE orden_detalle_id=$2 RETURNING *',
        [estado, detalle_id]
    );

module.exports = { getOrdenesActivas, updateItemEstado };

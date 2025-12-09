const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");
const { v4: uuid } = require("uuid");

// Crear reserva (admin + empleado)
router.post("/", middleware([1, 2]), async (req, res) => {
  const { usuario_id, funcion_id, email, medio_pago } = req.body;

  try {
    const codigo_ticket = "AURA-" + uuid().slice(0, 8).toUpperCase();

    await db.query(
      `INSERT INTO reservas
       (usuario_id, funcion_id, email, medio_pago, codigo_ticket, fecha_reserva)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [usuario_id, funcion_id, email, medio_pago, codigo_ticket]
    );

    res.json({
      status: "ok",
      msg: "Reserva generada",
      codigo_ticket,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al generar la reserva");
  }
});

// Listar reservas (solo admin)
router.get("/", middleware([1]), async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM reservas");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener reservas");
  }
});

module.exports = router;
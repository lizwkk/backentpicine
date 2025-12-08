const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");
const { v4: uuid } = require("uuid");

// Crear reserva
router.post("/", middleware([1, 2]), async function (req, res) {
  const { usuario_id, funcion_id, email, medio_pago } = req.body;

  try {
    const codigo_ticket = "AURA-" + uuid().slice(0, 8).toUpperCase();

    const sql =
      "INSERT INTO reservas (usuario_id, funcion_id, email, medio_pago, codigo_ticket, fecha_reserva) VALUES (?, ?, ?, ?, ?, NOW())";

    await db.query(sql, [
      usuario_id,
      funcion_id,
      email,
      medio_pago,
      codigo_ticket,
    ]);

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

// Listar reservas
router.get("/", middleware([1]), async function (req, res) {
  try {
    const [rows] = await db.query("SELECT * FROM reservas");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al obtener reservas");
  }
});

module.exports = router;
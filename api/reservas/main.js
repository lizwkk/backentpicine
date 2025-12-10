const enviarTicket = require("../utils/mail");
const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");
const { v4: uuid } = require("uuid");

router.post("/", middleware([1, 2]), async (req, res) => {
  try {
    const { funcion_id, email, medio_pago } = req.body;

    const codigo_ticket = "AURA-" + uuid().slice(0, 8).toUpperCase();

    await db.query(
      `INSERT INTO reservas 
       (funcion_id, email, medio_pago, codigo_ticket, fecha_reserva)
       VALUES (?, ?, ?, ?, NOW())`,
      [funcion_id, email, medio_pago, codigo_ticket]
    );

    await enviarTicket(
      email,
      codigo_ticket,
      "Avatar 2",
      "Sala 1",
      "12/03/2025",
      "21:30"
    );

    res.json({
      status: "ok",
      msg: "Reserva generada",
      codigo_ticket
    });

  } catch (error) {
    console.error(error);
    res.status(500).send("Error al generar la reserva");
  }
});

module.exports = router;
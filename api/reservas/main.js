const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");
const { v4: uuid } = require("uuid");

// ===============================
// CREAR RESERVA
// ===============================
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

// ==========================
// LISTAR RESERVAS (admin)
// ==========================
router.get("/", middleware([1]), async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT r.id, r.email, r.medio_pago, r.codigo_ticket, r.fecha_reserva,
             f.fecha, f.hora,
             p.titulo AS pelicula,
             s.nombre AS sala
      FROM reservas r
      INNER JOIN funciones f ON r.funcion_id = f.id
      INNER JOIN peliculas p ON f.pelicula_id = p.id
      INNER JOIN salas s ON f.sala_id = s.id
    `);

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener reservas");
  }
});

module.exports = router;

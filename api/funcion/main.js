const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// Obtener funciones
router.get("/", middleware([1, 2]), async function (req, res) {
  try {
    const [rows] = await db.query(`
      SELECT f.id, f.pelicula_id, f.sala_id, f.fecha, f.hora,
             p.titulo AS pelicula,
             s.nombre AS sala
      FROM funciones f
      INNER JOIN peliculas p ON f.pelicula_id = p.id
      INNER JOIN salas s ON f.sala_id = s.id
    `);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener funciones");
  }
});

// Crear función (solo admin)
router.post("/", middleware([1]), async function (req, res) {
  const { pelicula_id, sala_id, fecha, hora } = req.body;

  try {
    const sql =
      "INSERT INTO funciones (pelicula_id, sala_id, fecha, hora) VALUES (?,?,?,?)";

    await db.query(sql, [pelicula_id, sala_id, fecha, hora]);

    res.json({ status: "ok", msg: "Función creada" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al crear función");
  }
});

module.exports = router;
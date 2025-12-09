const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// Listar salas (admin + empleado)
router.get("/", middleware([1, 2]), async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM salas");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener salas");
  }
});

// Crear sala (solo admin)
router.post("/", middleware([1]), async (req, res) => {
  const { nombre } = req.body;

  try {
    await db.query("INSERT INTO salas (nombre) VALUES (?)", [nombre]);
    res.json({ status: "ok", msg: "Sala creada" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al crear sala");
  }
});

module.exports = router;

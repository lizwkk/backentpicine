const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// Obtener categorías
router.get("/", middleware([1, 2]), async function (req, res) {
  try {
    const [rows] = await db.query("SELECT * FROM categorias");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener categorías");
  }
});

// Crear categoría (solo admin)
router.post("/", middleware([1]), async function (req, res) {
  const { nombre } = req.body;

  try {
    await db.query("INSERT INTO categorias (nombre) VALUES (?)", [nombre]);
    res.json({ status: "ok", msg: "Categoría creada" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al crear categoría");
  }
});

module.exports = router;
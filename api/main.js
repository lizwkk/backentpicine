const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// Obtener lista de usuarios (solo admin)
router.get("/", middleware([1]), async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, user, rol_id FROM usuarios");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener usuarios");
  }
});

module.exports = router;
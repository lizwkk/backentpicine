const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// Listar películas – admin + empleado
router.get("/", middleware([1, 2]), async function (req, res) {
  try {
    const [rows] = await db.query("SELECT * FROM peliculas");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error");
  }
});

// Crear película – SOLO admin
router.post("/", middleware([1]), async function (req, res) {
  const { titulo, genero, duracion, categoria_id } = req.body;

  try {
    const sql =
      "INSERT INTO peliculas (titulo, genero, duracion, categoria_id) VALUES (?,?,?,?)";

    await db.query(sql, [titulo, genero, duracion, categoria_id]);

    res.json({ status: "ok", msg: "Película creada" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error");
  }
});

module.exports = router;
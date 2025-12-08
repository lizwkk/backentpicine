const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// ------------------------------
// LISTAR CATEGORÍAS (Público)
// ------------------------------
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM categorias");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Ocurrió un error al obtener categorías");
  }
});

// ------------------------------
// CREAR CATEGORÍA (Solo Admin)
// ------------------------------
router.post("/", middleware, async (req, res) => {
  const { nombre } = req.body;

  try {
    const sql = "INSERT INTO categorias (nombre) VALUES (?)";
    await db.query(sql, [nombre]);

    res.status(201).send("Categoría creada");
  } catch (error) {
    console.error(error);
    res.status(500).send("Ocurrió un error al crear la categoría");
  }
});

// ------------------------------
// EDITAR CATEGORÍA (Solo Admin)
// ------------------------------
router.put("/:categoria_id", middleware, async (req, res) => {
  const { categoria_id } = req.params;
  const { nombre } = req.body;

  try {
    const sql = "UPDATE categorias SET nombre=? WHERE id=?";
    await db.query(sql, [nombre, categoria_id]);

    res.status(200).send("Categoría actualizada");
  } catch (error) {
    console.error(error);
    res.status(500).send("Ocurrió un error al actualizar la categoría");
  }
});

// ------------------------------
// ELIMINAR CATEGORÍA (Solo Admin)
// ------------------------------
router.delete("/:categoria_id", middleware, async (req, res) => {
  const { categoria_id } = req.params;

  try {
    const sql = "DELETE FROM categorias WHERE id=?";
    await db.query(sql, [categoria_id]);

    res.status(200).send("Categoría eliminada");
  } catch (error) {
    console.error(error);
    res.status(500).send("Ocurrió un error al eliminar la categoría");
  }
});

module.exports = router;
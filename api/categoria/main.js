const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// GET categorias
router.get("/", middleware, (req, res) => {
  const sql = "SELECT * FROM categorias";

  db.query(sql)
    .then(([rows]) => {
      res.json(rows);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Error al obtener categorias" });
    });
});

// POST categoria
router.post("/", middleware, (req, res) => {
  const { nombre } = req.body;

  const sql = "INSERT INTO categorias (nombre) VALUES (?)";

  db.query(sql, [nombre])
    .then(() => {
      res.status(201).send("Categoría creada");
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Error al crear categoría" });
    });
});

// PUT categoria
router.put("/:id", middleware, (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;

  const sql = "UPDATE categorias SET nombre=? WHERE id=?";

  db.query(sql, [nombre, id])
    .then(() => {
      res.send("Categoría actualizada");
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Error al actualizar categoría" });
    });
});

// DELETE categoria
router.delete("/:id", middleware, (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM categorias WHERE id=?";

  db.query(sql, [id])
    .then(() => {
      res.send("Categoría eliminada");
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Error al eliminar categoría" });
    });
});

module.exports = router;
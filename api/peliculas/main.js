const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../middleware");

// GET todas las películas
router.get("/", middleware(), (req, res) => {
  const sql = "SELECT * FROM peliculas";

  db.query(sql)
    .then(([peliculas]) => {
      res.status(200).json(peliculas);
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send("Ocurrió un error");
    });
});

// POST crear película
router.post("/", middleware(), (req, res) => {
  const { titulo, genero, duracion, categoria_id } = req.body;

  const sql = `
    INSERT INTO peliculas (titulo, genero, duracion, categoria_id)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [titulo, genero, duracion, categoria_id])
    .then(() => {
      res.status(201).send("Película creada");
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send("Ocurrió un error");
    });
});

// PUT actualizar película
router.put("/:pelicula_id", middleware(), (req, res) => {
  const { pelicula_id } = req.params;
  const { titulo, genero, duracion, categoria_id } = req.body;

  const sql = `
    UPDATE peliculas 
    SET titulo=?, genero=?, duracion=?, categoria_id=?
    WHERE id=?
  `;

  db.query(sql, [titulo, genero, duracion, categoria_id, pelicula_id])
    .then(() => {
      res.status(200).send("Película actualizada");
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send("Ocurrió un error");
    });
});

// DELETE eliminar película
router.delete("/:pelicula_id", middleware(), (req, res) => {
  const { pelicula_id } = req.params;

  const sql = "DELETE FROM peliculas WHERE id=?";

  db.query(sql, [pelicula_id])
    .then(() => {
      res.status(200).send("Película eliminada");
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send("Ocurrió un error");
    });
});

module.exports = router;
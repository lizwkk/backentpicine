const router = require("express").Router();
const db = require("../../conexion");
const middleware = require("../usuarios/middleware");

router.get("/", middleware([1, 2]), (req, res) => {
  const sql = "SELECT * FROM peliculas";
  db.query(sql)
    .then(([peliculas]) => res.json({ peliculas }))
    .catch((error) => res.status(500).send("Error al obtener películas"));
});

router.post("/", middleware([1]), (req, res) => {
  const { titulo, genero, duracion } = req.body;
  
  if (!titulo || !genero || !duracion) {
    return res.status(400).send("Faltan datos");
  }

  const sql = "INSERT INTO peliculas (titulo, genero, duracion) VALUES (?, ?, ?)";
  db.query(sql, [titulo, genero, duracion])
    .then(() => res.send("Película agregada"))
    .catch((error) => res.status(500).send("Error al agregar película"));
});

module.exports = router;
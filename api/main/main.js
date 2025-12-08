const router = require("express").Router();

// importar módulos
const loginRouter = require("../usuarios/login");     // ✔ corregido
const usuariosRouter = require("../usuarios/main");
const peliculasRouter = require("../peliculas/main");
const categoriasRouter = require("../categoria/main");
const salasRouter = require("../salas/main");
const funcionesRouter = require("../funcion/main");
const reservasRouter = require("../reservas/main");

// rutas reales bajo /api
router.use("/login", loginRouter);
router.use("/usuarios", usuariosRouter);
router.use("/peliculas", peliculasRouter);
router.use("/categorias", categoriasRouter);
router.use("/salas", salasRouter);
router.use("/funciones", funcionesRouter);
router.use("/reservas", reservasRouter);

module.exports = router;
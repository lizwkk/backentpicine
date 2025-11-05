const router = require("express").Router();

// importa los routers de cada módulo
//const peliculasRouter = require("./peliculas/main");
const usuariosRouter = require("./usuarios/main");
// const categoriasRouter = require("./categoria/main");
//const salasRouter = require("./salas/main");
//const funcionesRouter = require("./funcion/main");

const { middleware } = require("./middleware");

// rutas públicasS
router.use("/usuarios", usuariosRouter);
//rutas solo admin meparece
//router.use("/peliculas", middleware, peliculasRouter);
// router.use("/categorias", middleware, categoriasRouter);

//router.use("/salas", middleware, salasRouter);
//router.use("/funciones", middleware, funcionesRouter);

// endpoint principal de la api cine 
router.get("/", function(req, res, next){
 console.log("Endpoint  de la API de Cine");
 res.send(" enpoint de la api main");
});        


module.exports = router;

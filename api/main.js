const router = require("express").Router();
const peliculasRouter = require("./peliculas/main");
const usuariosRouter = require("./usuarios/main");

const middleware = require('./middleware');

router.use("/peliculas", peliculasRouter)
router.use("/usuarios", usuariosRouter)



router.get("/", function(req, res, next){
    console.log("endpoint de API main");
    res.send("endpoint de API main");
})

module.exports = router


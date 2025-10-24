const router = require('express').Router();
const db = require('../../conexion');

const {hashPass} = require("@damianegreco/hashpass")

const loginRouter = require("./login");

router.use("/login", loginRouter);

router.get("/", function(req,res,next){

    let sql = 'SELECT * FROM usuarios';
    db.query(sql)
    .then(([usuarios]) =>{
        res.status(200).json({usuarios})
    })
    .catch((error) =>{
        console.error(error);
        res.status(500).send("Ourrió un error");
    })

})

router.post("/", function(req,res,next){

    const { user, pass} = req.body;

    let sql = "INSERT INTO usuarios ( user, pass)";
    sql +=" VALUES (?, ?)"

    const passNueva = hashPass(pass);

    db.query(sql, [user, passNueva])
    .then(() =>{
        res.status(201).send("Usuario guardado con exito");
    })
    .catch((error) =>{
        console.error(error);
        res.status(500).send("Ocurrió un error");
    })
})


module.exports= router;
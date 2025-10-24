const router = require("express").Router();

const {TOKEN_SECRET} = process.env;

const {verificarPass, generarToken} = require("@damianegreco/hashpass")

const db = require('../../conexion');

router.post("/", function(req, res, next){
    const {user, pass} = req.body;

    let sql = "SELECT id, user, pass FROM usuarios ";
    sql += "WHERE user = ?"

    db.query(sql, [user])
    .then(([usuarios]) =>{
        if(usuarios.length === 1){
            //el usuario existe
            const usuario = usuarios[0];
            if(verificarPass(pass, usuario.pass)){
                //la contraseña es correcta

                const datos ={
                    id : usuario.id,
                    user : usuario.user
                }


                const token = generarToken(TOKEN_SECRET, 6, datos);

                res.json({status:"ok", token});
            }else{
                console.log("contraseña incorrecta");
                res.status(401).send("Usuario o contraseña incorrecto")
            }

        }else{
            console.log("usuario no encontrado");
            res.status(401).send("Usuario o contraseña incorrecto")
        }
    })
    .catch((error) =>{
        console.error(error);
        res.status(500).send("Ocurrió un error");
    })
})

module.exports = router;
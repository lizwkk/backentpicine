const router = require("express").Router();
const { TOKEN_SECRET } = process.env;
const { verificarPass, generarToken } = require("@damianegreco/hashpass");
const db = require("../../conexion");

router.post("/", function (req, res) {
  const { user, pass } = req.body;

  let sql = "SELECT id, user, pass, rol_id FROM usuarios WHERE user = ?";

  db.query(sql, [user])
    .then(([usuarios]) => {
      if (usuarios.length === 1) {
        const usuario = usuarios[0];

        if (verificarPass(pass, usuario.pass)) {
          const datos = {
            id: usuario.id,
            user: usuario.user,
            rol_id: usuario.rol_id,   // 🔥 NECESARIO PARA EL MIDDLEWARE
          };

          const token = generarToken(TOKEN_SECRET, 6, datos);

          return res.json({ status: "ok", token });
        }

        return res.status(401).send("Usuario o contraseña incorrecto");
      }

      res.status(401).send("Usuario o contraseña incorrecto");
    })
    .catch((error) => {
      console.error(error);
      res.status(500).send("Ocurrió un error");
    });
});

module.exports = router;
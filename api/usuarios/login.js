const router = require("express").Router();
const { TOKEN_SECRET } = process.env;
const bcrypt = require("bcrypt");           // <-- bcrypt
const { generarToken } = require("@damianegreco/hashpass");
const db = require("../../conexion");

router.post("/", async function (req, res) {
  const { user, pass } = req.body;

  let sql = "SELECT id, user, pass, rol_id FROM usuarios WHERE user = ?";

  try {
    const [usuarios] = await db.query(sql, [user]);

    if (usuarios.length === 1) {
      const usuario = usuarios[0];

      // 🟣 Comparar contraseña usando bcrypt
      const esCorrecta = await bcrypt.compare(pass, usuario.pass);

      if (!esCorrecta) {
        return res.status(401).send("Usuario o contraseña incorrecto");
      }

      // 🟣 Si la contraseña es correcta generamos el token
      const datos = {
        id: usuario.id,
        user: usuario.user,
        rol_id: usuario.rol_id
      };

      const token = generarToken(TOKEN_SECRET, 6, datos);

      return res.json({ status: "ok", token });
    }

    return res.status(401).send("Usuario o contraseña incorrecto");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Ocurrió un error en el servidor");
  }
});

module.exports = router;
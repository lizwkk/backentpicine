const { verificarToken } = require("@damianegreco/hashpass");
const { TOKEN_SECRET } = process.env;

function middleware(roles = []) {
  return function (req, res, next) {
    const token = req.headers.authorization;

    const verificacion = verificarToken(token, TOKEN_SECRET);

    if (verificacion?.data && roles.includes(verificacion.data.rol_id)) {
      req.user = verificacion.data;
      return next();
    }

    res.status(401).send("Sin autorización");
  };
}

module.exports = middleware;
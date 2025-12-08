const { verificarToken } = require("@damianegreco/hashpass");
const { TOKEN_SECRET } = process.env;

// middleware que acepta roles opcionales
function middleware(roles = []) {
  return function (req, res, next) {
    // si no vienen headers, Express no pasó correctamente
    if (!req || !req.headers) {
      return res.status(401).send("Request inválido");
    }

    let token = req.headers.authorization;

    if (!token) {
      return res.status(401).send("Token no proporcionado");
    }

    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const verificacion = verificarToken(token, TOKEN_SECRET);

    if (!verificacion?.data) {
      return res.status(401).send("Token inválido");
    }

    // Si hay roles, validar
    if (roles.length > 0 && !roles.includes(verificacion.data.rol_id)) {
      return res.status(403).send("No autorizado");
    }

    req.user = verificacion.data;
    next();
  };
}

module.exports = middleware;
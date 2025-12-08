const { verificarToken } = require('@damianegreco/hashpass');
const { TOKEN_SECRET } = process.env;

function middleware(req, res, next) {
  let token = req.headers.authorization;

  if (token?.startsWith("Bearer ")) {
    token = token.split(" ")[1];
  }

  const verificacion = verificarToken(token, TOKEN_SECRET);

  if (verificacion?.data) {
    req.user = verificacion.data;
    return next();
  }

  return res.status(401).send("Sin permisos");
}

module.exports = middleware;
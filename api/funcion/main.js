const router = require("express").Router();
router.get("/", (req, res) => res.send("Endpoint funciones OK"));
module.exports = router;
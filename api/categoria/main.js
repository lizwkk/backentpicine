const router = require("express").Router();
router.get("/", (req, res) => res.send("Endpoint categorías OK"));
module.exports = router;
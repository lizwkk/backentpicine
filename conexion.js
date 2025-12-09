const mysql = require("mysql2/promise");

const { DBNAME, DBUSER, DBPASS } = process.env;

const db = mysql.createPool({
  host: "127.0.0.1",   // ← IMPORTANTE
  user: DBUSER,
  password: DBPASS,
  database: DBNAME,
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = db;
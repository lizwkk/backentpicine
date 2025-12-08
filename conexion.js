const mysql = require("mysql2/promise");

const { DBNAME, DBUSER, DBPASS, DBHOST } = process.env;

const db = mysql.createPool({
  host: DBHOST,
  user: DBUSER,
  password: DBPASS,
  database: DBNAME,
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = db;
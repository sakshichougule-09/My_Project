const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "pharmauser",     // ✅ NEW USER
  password: "pharma123", // ✅ SAME AS SQL
  database: "product_db",
  port: 3306,
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
  } else {
    console.log("✅ MySQL Connected Successfully");
  }
});

module.exports = db;

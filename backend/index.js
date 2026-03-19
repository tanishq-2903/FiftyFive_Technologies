const express = require("express");
const mysql = require("mysql2");

const app = express();

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || "db",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "test"
});

// Retry connection (VERY IMPORTANT)
function connectDB() {
  db.connect((err) => {
    if (err) {
      console.log("❌ DB not ready, retrying...");
      setTimeout(connectDB, 3000);
    } else {
      console.log("✅ Connected to MySQL");
    }
  });
}

connectDB();

// Health API
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
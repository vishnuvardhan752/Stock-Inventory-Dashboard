const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "inventory_db"
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("Connected to MySQL");
});

// GET
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// POST
app.post("/products", (req, res) => {
  const { name, category, quantity, price, supplier } = req.body;

  db.query(
    "INSERT INTO products (name, category, quantity, price, supplier) VALUES (?, ?, ?, ?, ?)",
    [name, category, quantity, price, supplier],
    (err) => {
      if (err) return res.send(err);
      res.send("Added");
    }
  );
});

// DELETE
app.delete("/products/:id", (req, res) => {
  db.query("DELETE FROM products WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.send(err);
    res.send("Deleted");
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();
const PORT = 5000;

// ---------- MIDDLEWARE ----------
app.use(cors());
app.use(express.json());

// ---------- DATABASE CONNECTION ----------
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "ecommerce",
});

// ---------- TEST DATABASE ----------
app.get("/testdb", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    res.json({ ok: true, result: rows[0].result });
  } catch (err) {
    console.error("DB test error:", err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ---------- REGISTER ----------
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const [existing] = await db.query("SELECT id FROM login WHERE email = ?", [email]);
    if (existing.length)
      return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      "INSERT INTO login (name, email, password) VALUES (?, ?, ?)",
      [name || null, email, hashed]
    );

    res.status(201).json({ message: "Registered successfully", userId: result.insertId });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const [rows] = await db.query("SELECT * FROM login WHERE email = ?", [email]);

    if (rows.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = rows[0];

    let isMatch = false;
    if (user.password.startsWith("$2a$") || user.password.startsWith("$2b$")) {
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      isMatch = password === user.password;
    }

    if (!isMatch)
      return res.status(400).json({ message: "Invalid password" });

    res.json({
      message: "Login successful",
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

app.get("/paybills", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM paybills");
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("Error fetching paybills:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.post("/paybills", async (req, res) => {
  try {
    const { bill_name, bill_icon, description } = req.body;

    if (!bill_name)
      return res.status(400).json({ message: "Bill name required" });

    const [result] = await db.query(
      "INSERT INTO paybills (bill_name, bill_icon, description) VALUES (?, ?, ?)",
      [bill_name, bill_icon, description]
    );

    res.json({
      success: true,
      message: "Paybill added successfully",
      id: result.insertId,
    });
  } catch (err) {
    console.error("Error adding paybill:", err);
    res.status(500).json({ message: "Server error" });
  }
});



app.get("/categories", (req, res) => {
  const sql = "SELECT * FROM categories";
  db.query(sql, (err, data) => {
    if (err) {
      console.error("Error fetching categories:", err);
      return res.status(500).json({ error: "Database error" });
    }
    const formatted = data.map((cat) => ({
      ...cat,
      image: `/images/${cat.image}`,
    }));
    res.json({ data: formatted });
  });
});


app.get("/mobiles", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM mobiles");
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("Error fetching mobiles:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


app.get("/entertainment", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM entertainment");
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("Error fetching entertainment:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));

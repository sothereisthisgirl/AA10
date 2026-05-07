const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});


// ======================
// GET TODOS
// ======================
app.get("/todos", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM todos ORDER BY task_date ASC"
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
  }
});


// ======================
// CREATE TODO
// ======================
app.post("/todos", async (req, res) => {
  try {
    const { text, task_date } = req.body;

    const result = await pool.query(
      `INSERT INTO todos (text, task_date)
       VALUES($1, $2)
       RETURNING *`,
      [text, task_date]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
  }
});


// ======================
// DELETE TODO
// ======================
app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM todos WHERE id = $1",
      [id]
    );

    res.json("Todo deleted");
  } catch (err) {
    console.error(err.message);
  }
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
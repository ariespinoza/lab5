const pool = require("../db");

const getAllRoles = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM rol ORDER BY nombrerol");
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener roles:", error);
    res.status(500).json({ error: "Error al obtener roles" });
  }
};

module.exports = {
  getAllRoles,
};
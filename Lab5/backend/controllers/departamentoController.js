const pool = require("../db");

const getAllDepartamentos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM departamento ORDER BY nombre");
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener departamentos:", error);
    res.status(500).json({ error: "Error al obtener departamentos" });
  }
};

module.exports = {
  getAllDepartamentos,
};
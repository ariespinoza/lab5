// db.js
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

dotenv.config();

// Configuración de la conexión a la base de datos MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0

});

// Función para verificar la conexión
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("Conexión exitosa");
    connection.release();
  } catch (error) {
    console.error("Error al conectar", error);
  }
}

testConnection();

module.exports = pool;
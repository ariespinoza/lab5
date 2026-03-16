// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const usuarioRoutes = require("./routes/usuarioRoutes");
const departamentoRoutes = require("./routes/departamentoRoutes");
const rolRoutes = require("./routes/rolRoutes");


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/departamentos", departamentoRoutes);
app.use("/api/roles", rolRoutes);

// Ruta de inicio
app.get("/", (req, res) => {
  res.send("API de usuarios funcionando correctamente");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
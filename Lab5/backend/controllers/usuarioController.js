const pool = require("../db");

// Obtener todos los usuarios
exports.getAllUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        u.idusuario,
        u.nombre,
        u.apellidopaterno,
        u.apellidomaterno,
        u.correo,
        u.iddepartamento,
        d.nombre AS departamento,
        u.idrol,
        r.nombrerol AS rol
      FROM usuario u
      INNER JOIN departamento d 
        ON u.iddepartamento = d.iddepartamento
      INNER JOIN rol r 
        ON u.idrol = r.idrol
      ORDER BY u.idusuario
    `);

    res.json(rows);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

// Obtener un usuario por ID
exports.getUsuarioById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      "SELECT * FROM usuario WHERE idusuario = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("Error al obtener usuario por id:", error);
    res.status(500).json({ error: "Error al obtener usuario" });
  }
};

// Crear un nuevo usuario
exports.createUsuario = async (req, res) => {
  try {
    const {nombre, apellidopaterno, apellidomaterno, correo, iddepartamento, idrol,} = req.body;

    // Validación básica
    if (!nombre || !apellidopaterno || !correo || !iddepartamento || !idrol) {
      return res.status(400).json({
        error:
          "Los campos nombre, apellidopaterno, correo, iddepartamento e idrol son obligatorios",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO usuario
      (nombre, apellidopaterno, apellidomaterno, correo, iddepartamento, idrol)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, apellidopaterno, apellidomaterno || null, correo, iddepartamento, idrol]
    );

    res.status(201).json({
      message: "Usuario creado correctamente",
      idusuario: result.insertId,
    });
  } catch (error) {
    console.error("Error al crear usuario:", error);
    res.status(500).json({ error: "Error al crear usuario" });
  }
};


// Actualizar un usuario existente
exports.updateUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const {nombre, apellidopaterno, apellidomaterno, correo, iddepartamento, idrol,} = req.body;

    // Validación básica
    if (!nombre || !apellidopaterno || !correo || !iddepartamento || !idrol) {
      return res.status(400).json({
        error:
          "Los campos nombre, apellidopaterno, correo, iddepartamento e idrol son obligatorios",
      });
    }

    // Verificar si el usuario existe
    const [existe] = await pool.query(
      "SELECT * FROM usuario WHERE idusuario = ?",
      [id]
    );

    if (existe.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Actualizar el usuario
    await pool.query(
      `UPDATE usuario
       SET nombre = ?, apellidopaterno = ?, apellidomaterno = ?, correo = ?, iddepartamento = ?, idrol = ?
       WHERE idusuario = ?`,
      [nombre, apellidopaterno, apellidomaterno || null, correo, iddepartamento, idrol, id]
    );

    res.json({ message: "Usuario actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
};

//Eliminar un usuario
exports.deleteUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar si el usuario existe
    const [existe] = await pool.query(
      "SELECT * FROM usuario WHERE idusuario = ?",
      [id]
    );

    if (existe.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Eliminar el usuario
    await pool.query("DELETE FROM usuario WHERE idusuario = ?", [id]);

    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
};
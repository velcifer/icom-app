import { pool } from "../database.js";

// Listar perfiles
export const listarPerfiles = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Perfil ORDER BY id");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener perfiles" });
  }
};

// Obtener perfil por ID
export const obtenerPerfil = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Perfil WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: "Perfil no encontrado" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener perfil" });
  }
};

// Crear perfil
export const crearPerfil = async (req, res) => {
  const { codPerfil, nombrePerfil, codCliente } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO Perfil (codPerfil, nombrePerfil, codCliente) VALUES (?, ?, ?)",
      [codPerfil, nombrePerfil, codCliente]
    );
    res.json({ id: result.insertId, codPerfil, nombrePerfil, codCliente });
  } catch (error) {
    res.status(500).json({ error: "Error al crear perfil" });
  }
};

// Editar perfil
export const editarPerfil = async (req, res) => {
  const { codPerfil, nombrePerfil, codCliente } = req.body;
  try {
    await pool.query(
      "UPDATE Perfil SET codPerfil = ?, nombrePerfil = ?, codCliente = ? WHERE id = ?",
      [codPerfil, nombrePerfil, codCliente, req.params.id]
    );
    res.json({ id: req.params.id, codPerfil, nombrePerfil, codCliente });
  } catch (error) {
    res.status(500).json({ error: "Error al editar perfil" });
  }
};

// Eliminar perfil
export const eliminarPerfil = async (req, res) => {
  try {
    await pool.query("DELETE FROM Perfil WHERE id = ?", [req.params.id]);
    res.json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar perfil" });
  }
};

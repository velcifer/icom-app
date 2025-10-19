
import express from 'express';
const router = express.Router();
import pool from '../database.js';

// Listar todas las categorías
router.get('/listar', async (req, res) => {
  try {
    const [categorias] = await pool.query('SELECT * FROM categorias');
    res.json(categorias);
  } catch (err) {
    res.status(500).json({ error: 'Error al listar categorías' });
  }
});

// Obtener una categoría por ID
router.get('/obtener/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [categoria] = await pool.query('SELECT * FROM categorias WHERE id = ?', [id]);
    res.json(categoria || {});
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener la categoría' });
  }
});

// Crear una nueva categoría
router.post('/crear', async (req, res) => {
  try {
    const { codCategoria, nomCategoria } = req.body;
    await pool.query('INSERT INTO categorias (codCategoria, nomCategoria) VALUES (?, ?)', [codCategoria, nomCategoria]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Error al crear la categoría' });
  }
});

// Editar una categoría existente
router.put('/editar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { codCategoria, nomCategoria } = req.body;
    await pool.query('UPDATE categorias SET codCategoria = ?, nomCategoria = ? WHERE id = ?', [codCategoria, nomCategoria, id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Error al editar la categoría' });
  }
});

// Eliminar una categoría
router.delete('/eliminar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM categorias WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Error al eliminar la categoría' });
  }
});

export default router;

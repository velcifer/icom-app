import { pool } from "../database.js";

export const renderAddLink = async (req, res) => {
  try {
    // Cargar categorías desde la base de datos
    const [categorias] = await pool.query("SELECT * FROM Categorias ORDER BY nomCategoria");
    res.render("links/add", { categorias });
  } catch (error) {
    console.error('Error al cargar categorías:', error);
    res.render("links/add", { categorias: [] });
  }
};

export const addLink = async (req, res) => {
  try {
    const { title, url, description, nomCategoria } = req.body;
    
    // Validar que la categoría existe
    const [categorias] = await pool.query('SELECT * FROM Categorias WHERE nomCategoria = ?', [nomCategoria]);
    if (categorias.length === 0) {
      await req.setFlash("error", "La categoría seleccionada no es válida");
      return res.status(400).json({ error: "Categoría inválida" });
    }

    // Insertar el nuevo link
    await pool.query("INSERT INTO links SET ?", [
      {
        title,
        url,
        description,
        nomCategoria,
        user_id: req.user.id,
      },
    ]);
    
    await req.setFlash("success", "Reporte guardado exitosamente");
    res.redirect("/links");
  } catch (error) {
    console.error('Error al guardar el reporte:', error);
    await req.setFlash("error", "Error al guardar el reporte. Por favor, intente nuevamente.");
    res.status(500).json({ error: "Error al guardar el reporte" });
  }
};


export const renderLinks = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, url, description, nomCategoria, user_id, created_at FROM links WHERE user_id = ?",
      [req.user.id]
    );
    
    // Cargar categorías desde la base de datos
    const [categorias] = await pool.query("SELECT * FROM Categorias ORDER BY nomCategoria");
    
    res.render("links/list", { links: rows, categorias });
  } catch (error) {
    console.error('Error al cargar links:', error);
    res.render("links/list", { links: [], categorias: [] });
  }
};
//** new metodo inicio **/
export const renderUserinicio = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM links WHERE user_id = ?", [
    req.user.id,
  ]);
  res.render("links/list", { links: rows });
};

export const deleteLink = async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM links WHERE ID = ?", [id]);
  await req.setFlash("success", `Link ${id} Removed Successfully`);
  return res.redirect("/links");
};

export const renderEditLink = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Editando link con ID:', id);
    
    const [rows] = await pool.query("SELECT * FROM links WHERE id = ?", [id]);
    console.log('Resultado de la consulta:', rows);
    
    if (rows.length === 0) {
      console.log('No se encontró el link con ID:', id);
      await req.setFlash("error", "Link no encontrado");
      return res.redirect("/links");
    }
    
    // Cargar categorías desde la base de datos
    const [categorias] = await pool.query("SELECT * FROM Categorias ORDER BY nomCategoria");
    
    console.log('Renderizando edit.hbs con link:', rows[0]);
    res.render("links/edit", { link: rows[0], categorias });
  } catch (error) {
    console.error('Error en renderEditLink:', error);
    await req.setFlash("error", "Error al cargar el link para editar");
    res.redirect("/links");
  }
};


export const editLink = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, url, nomCategoria } = req.body;
    console.log('Actualizando link con ID:', id, 'Datos:', req.body);
    
    // Validar que la categoría existe
    const [categorias] = await pool.query('SELECT * FROM Categorias WHERE nomCategoria = ?', [nomCategoria]);
    if (categorias.length === 0) {
      await req.setFlash("error", "La categoría seleccionada no es válida");
      return res.status(400).json({ error: "Categoría inválida" });
    }
    
    const newLink = {
      title,
      description,
      url,
      nomCategoria,
    };
    
    await pool.query("UPDATE links set ? WHERE id = ?", [newLink, id]);
    await req.setFlash("success", "Reporte actualizado exitosamente");
    res.redirect("/links");
  } catch (error) {
    console.error('Error en editLink:', error);
    await req.setFlash("error", "Error al actualizar el reporte");
    res.status(500).json({ error: "Error al actualizar el reporte" });
  }
};

// Controladores para Categorías
export const crearCategoria = async (req, res) => {
  try {
    const { codCategoria, nomCategoria } = req.body;
    console.log('Creando categoría:', { codCategoria, nomCategoria });
    
    await pool.query("INSERT INTO Categorias (codCategoria, nomCategoria) VALUES (?, ?)", 
      [codCategoria, nomCategoria]);
    
    await req.setFlash("success", "Categoría creada exitosamente");
    res.redirect("/links/Inicio");
  } catch (error) {
    console.error('Error al crear categoría:', error);
    await req.setFlash("error", "Error al crear la categoría");
    res.redirect("/links/Inicio");
  }
};

export const listarCategorias = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Categorias ORDER BY nomCategoria");
    console.log('Categorías listadas:', rows);
    res.json(rows);
  } catch (error) {
    console.error('Error al listar categorías:', error);
    res.status(500).json({ error: "Error al obtener categorías" });
  }
};

export const eliminarCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM Categorias WHERE id = ?", [id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error al eliminar categoría:', error);
    res.status(500).json({ success: false, error: "Error al eliminar categoría" });
  }
};

// Controladores para Perfiles
export const crearPerfil = async (req, res) => {
  try {
    const { codPerfil, nombrePerfil, codCliente } = req.body;
    console.log('Creando perfil:', { codPerfil, nombrePerfil, codCliente });
    
    await pool.query("INSERT INTO Perfil (codPerfil, nombrePerfil, codCliente) VALUES (?, ?, ?)", 
      [codPerfil, nombrePerfil, codCliente]);
    
    await req.setFlash("success", "Perfil creado exitosamente");
    res.redirect("/links/Inicio");
  } catch (error) {
    console.error('Error al crear perfil:', error);
    await req.setFlash("error", "Error al crear el perfil");
    res.redirect("/links/Inicio");
  }
};

export const listarPerfiles = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Perfil ORDER BY id");
    res.json(rows);
  } catch (error) {
    console.error('Error al listar perfiles:', error);
    res.status(500).json({ error: "Error al obtener perfiles" });
  }
};

export const eliminarPerfil = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM Perfil WHERE id = ?", [id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error al eliminar perfil:', error);
    res.status(500).json({ success: false, error: "Error al eliminar perfil" });
  }
};

import { Router } from "express";
import { isLoggedIn } from "../middlewares/protectedRoutes.js";
import { validator } from "../middlewares/validator.middleware.js";
import {renderAddLink,addLink,renderLinks,deleteLink,editLink,renderEditLink,crearCategoria,listarCategorias,eliminarCategoria,crearPerfil,listarPerfiles,eliminarPerfil} from "../controllers/links.controller.js";
import { createLinkSchema } from "../schemas/task.schema.js";
import { pool } from "../database.js";

const router = Router();

router.get("/", isLoggedIn, renderLinks);
router.get("/add", isLoggedIn, renderAddLink);
router.post("/add", isLoggedIn, validator(createLinkSchema), addLink);
router.get("/delete/:id", isLoggedIn, deleteLink);
router.get("/edit/:id", isLoggedIn, renderEditLink);
router.post("/edit/:id", isLoggedIn, editLink);

// Rutas para Categorías
router.post("/categorias/crear", isLoggedIn, crearCategoria);
router.get("/categorias/listar", isLoggedIn, listarCategorias);
router.delete("/categorias/eliminar/:id", isLoggedIn, eliminarCategoria);

// Rutas para Perfiles
router.post("/perfiles/crear", isLoggedIn, crearPerfil);
router.get("/perfiles/listar", isLoggedIn, listarPerfiles);
router.delete("/perfiles/eliminar/:id", isLoggedIn, eliminarPerfil);

router.get('/Inicio', async (req, res) => {
    try {
        const [categorias] = await pool.query("SELECT * FROM Categorias ORDER BY nomCategoria");
        res.render('links/Inicio', { categorias });
    } catch (error) {
        console.error('Error al cargar categorías:', error);
        res.render('links/Inicio', { categorias: [] });
    }
});

export default router;

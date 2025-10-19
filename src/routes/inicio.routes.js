import { Router } from "express";
import { renderinicio } from "../controllers/inicio.controller.js";
import { isNotLoggedIn } from "../middlewares/protectedRoutes.js";

const router = Router();

router.get("/inicio", isNotLoggedIn, renderinicio);

// app.get('/inicio', (req, res) => {
//   // Supongamos que guardas el perfil en la sesión
//   const perfilUsuario = req.session.perfil; // "admin" | "user" | "invitado"
//   res.render('inicio', { perfil: perfilUsuario });
// })

export default router;
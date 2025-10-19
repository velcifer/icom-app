import { Router } from "express";
import {
  renderSignUp,
  signUp,
  renderSignIn,
  signIn,
  logout,
  listarRoles,
  verificarEstructuraDB,
  renderForgotPassword,
  verifyUser,
  resetPassword,
} from "../controllers/auth.controller.js";
import { validator } from "../middlewares/validator.middleware.js";
import { signinSchema, signupSchema, verifyUserSchema, resetPasswordSchema } from "../schemas/auth.schema.js";

const router = Router();

// SIGNUP
router.get("/signup", renderSignUp);
router.post("/signup", validator(signupSchema), signUp);

// SINGIN
router.get("/signin", renderSignIn);
router.post("/signin", validator(signinSchema), signIn);

// LOGOUT
router.get("/logout", logout);

// FORGOT PASSWORD
router.get("/forgot-password", renderForgotPassword);
router.post("/forgot-password", validator(verifyUserSchema), verifyUser);
router.post("/reset-password", validator(resetPasswordSchema), resetPassword);

// RUTAS ADICIONALES PARA GESTIÓN DE ROLES
router.get("/api/roles", listarRoles);
router.get("/api/verificar-db", verificarEstructuraDB);

export default router;

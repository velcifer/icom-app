
import { Router } from "express";
import auth from "./auth.routes.js";
import index from "./index.routes.js";
import links from "./links.routes.js";
import user from "./user.routes.js";
import perfil from "./perfil.routes.js";

const router = Router();

router.use(index);
router.use(auth);
router.use(user);
router.use("/links", links);
router.use("/perfiles", perfil);

export default router;

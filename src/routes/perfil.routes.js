
import { Router } from 'express';
import {
  listarPerfiles,
  obtenerPerfil,
  crearPerfil,
  editarPerfil,
  eliminarPerfil
} from '../controllers/perfil.controller.js';

const router = Router();

router.get('/listar', listarPerfiles);
router.get('/obtener/:id', obtenerPerfil);
router.post('/crear', crearPerfil);
router.put('/editar/:id', editarPerfil);
router.delete('/eliminar/:id', eliminarPerfil);

export default router;

import { Router } from "express";
import { crearUsuario, obtenerUsuarios, obtenerUsuarioById, eliminarUsuario, actualizarUsuario } from "../controllers/usuarios.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";
const router=Router()

// RUTAS

router.get('/usuarios', obtenerUsuarios)
router.get('/usuarios/:id', obtenerUsuarioById)
router.post('/usuarios',auth, crearUsuario)
router.delete('/usuarios/:id', auth, eliminarUsuario)
router.put('/usuarios/:id', auth, actualizarUsuario)


export default router
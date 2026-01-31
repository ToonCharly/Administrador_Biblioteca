import { Router } from 'express';
import { UsuarioController } from '../controllers/usuario.controller';

const router = Router();
const usuarioController = new UsuarioController();

// Rutas de usuarios morosos (deben ir primero)
router.get('/morosos/5-10-semanas', usuarioController.getUsuariosMorosos5a10);
router.get('/morosos/mas-10-semanas', usuarioController.getUsuariosMorososMas10);

// CRUD
router.post('/', usuarioController.createUsuario);
router.get('/', usuarioController.getAllUsuarios);
router.get('/:id', usuarioController.getUsuarioById);
router.put('/:id', usuarioController.updateUsuario);
router.delete('/:id', usuarioController.deleteUsuario);

export default router;

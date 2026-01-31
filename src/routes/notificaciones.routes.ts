import { Router } from 'express';
import { NotificacionesController } from '../controllers/notificaciones.controller';

const router = Router();
const notificacionesController = new NotificacionesController();

router.get('/proximos-vencer', notificacionesController.getProximosVencer);
router.get('/libros-agotados', notificacionesController.getLibrosAgotados);

export default router;

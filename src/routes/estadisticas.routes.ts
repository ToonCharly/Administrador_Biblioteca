import { Router } from 'express';
import { EstadisticasController } from '../controllers/estadisticas.controller';

const router = Router();
const estadisticasController = new EstadisticasController();

router.get('/dashboard', estadisticasController.getDashboard);
router.get('/prestamos-por-mes', estadisticasController.getPrestamosPorMes);
router.get('/top-usuarios', estadisticasController.getTopUsuarios);
router.get('/disponibilidad', estadisticasController.getDisponibilidad);

export default router;

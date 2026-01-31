import { Router } from 'express';
import { PrestamoController } from '../controllers/prestamo.controller';

const router = Router();
const prestamoController = new PrestamoController();

// Rutas específicas primero
router.get('/activos', prestamoController.getPrestamosActivos);
router.get('/usuario/:id', prestamoController.getHistorialUsuario);

// Operaciones
router.post('/', prestamoController.createPrestamo);
router.put('/:id/devolver', prestamoController.devolverPrestamo);

export default router;

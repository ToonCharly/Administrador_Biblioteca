import { Router } from 'express';
import usuarioRoutes from './usuario.routes';
import libroRoutes from './libro.routes';
import autorRoutes from './autor.routes';
import generoRoutes from './genero.routes';
import prestamoRoutes from './prestamo.routes';
import estadisticasRoutes from './estadisticas.routes';
import notificacionesRoutes from './notificaciones.routes';

const router = Router();

// Registrar todas las rutas
router.use('/usuarios', usuarioRoutes);
router.use('/libros', libroRoutes);
router.use('/autores', autorRoutes);
router.use('/generos', generoRoutes);
router.use('/prestamos', prestamoRoutes);
router.use('/estadisticas', estadisticasRoutes);
router.use('/notificaciones', notificacionesRoutes);

export default router;

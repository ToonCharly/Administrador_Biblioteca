import { Router } from 'express';
import { LibroController } from '../controllers/libro.controller';

const router = Router();
const libroController = new LibroController();

// Rutas de estadísticas (deben ir primero para evitar conflictos con :id)
router.get('/mas-prestados', libroController.getLibrosMasPrestados);
router.get('/menos-prestados', libroController.getLibrosMenosPrestados);
router.get('/estadisticas-semestre', libroController.getEstadisticasSemestre);
router.get('/genero-mas-solicitado', libroController.getGeneroMasSolicitado);
router.get('/aleatorios', libroController.getLibrosAleatorios);
router.get('/buscar', libroController.searchLibros);

// CRUD
router.post('/', libroController.createLibro);
router.get('/', libroController.getAllLibros);
router.get('/:id', libroController.getLibroById);
router.put('/:id', libroController.updateLibro);
router.delete('/:id', libroController.deleteLibro);

export default router;

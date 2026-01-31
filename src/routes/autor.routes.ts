import { Router } from 'express';
import { AutorController } from '../controllers/autor.controller';

const router = Router();
const autorController = new AutorController();

// Rutas específicas primero
router.get('/pais-mas-autores', autorController.getPaisMasAutores);
router.get('/paises-publicaciones', autorController.getPaisesPublicaciones);

// CRUD endpoints
router.post('/', autorController.createAutor);
router.get('/', autorController.getAllAutores);
router.get('/:id', autorController.getAutorById);
router.put('/:id', autorController.updateAutor);
router.delete('/:id', autorController.deleteAutor);

export default router;

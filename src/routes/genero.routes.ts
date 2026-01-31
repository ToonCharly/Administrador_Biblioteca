import { Router } from 'express';
import { GeneroController } from '../controllers/genero.controller';

const router = Router();
const generoController = new GeneroController();

// CRUD endpoints para géneros
router.post('/', generoController.createGenero);
router.get('/', generoController.getAllGeneros);
router.get('/:id', generoController.getGeneroById);
router.put('/:id', generoController.updateGenero);
router.delete('/:id', generoController.deleteGenero);

export default router;
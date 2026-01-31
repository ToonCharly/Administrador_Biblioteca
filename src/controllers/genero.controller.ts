import { Request, Response } from 'express';
import { GeneroService } from '../services/genero.service';

export class GeneroController {
  private generoService: GeneroService;

  constructor() {
    this.generoService = new GeneroService();
  }

  // POST /api/generos - Crear género
  createGenero = async (req: Request, res: Response): Promise<void> => {
    try {
      const genero = await this.generoService.createGenero(req.body);
      res.status(201).json({
        success: true,
        message: 'Género creado exitosamente',
        data: genero
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear género',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/generos/:id - Obtener género por ID
  getGeneroById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const genero = await this.generoService.getGeneroById(id);
      
      if (!genero) {
        res.status(404).json({
          success: false,
          message: 'Género no encontrado'
        });
        return;
      }

      res.json({
        success: true,
        data: genero
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener género',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/generos - Obtener todos los géneros
  getAllGeneros = async (req: Request, res: Response): Promise<void> => {
    try {
      const generos = await this.generoService.getAllGeneros();
      res.json({
        success: true,
        data: generos,
        count: generos.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener géneros',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // PUT /api/generos/:id - Actualizar género
  updateGenero = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const genero = await this.generoService.updateGenero(id, req.body);

      if (!genero) {
        res.status(404).json({
          success: false,
          message: 'Género no encontrado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Género actualizado exitosamente',
        data: genero
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al actualizar género',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // DELETE /api/generos/:id - Eliminar género
  deleteGenero = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      await this.generoService.deleteGenero(id);
      res.json({
        success: true,
        message: 'Género eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al eliminar género',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };
}

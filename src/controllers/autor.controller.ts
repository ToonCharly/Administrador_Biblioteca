import { Request, Response } from 'express';
import { AutorService } from '../services/autor.service';

export class AutorController {
  private autorService: AutorService;

  constructor() {
    this.autorService = new AutorService();
  }

  // GET /api/autores/pais-mas-autores
  getPaisMasAutores = async (req: Request, res: Response): Promise<void> => {
    try {
      const pais = await this.autorService.getPaisMasAutores();
      res.json({
        success: true,
        data: pais
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener país con más autores',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/autores/paises-publicaciones
  getPaisesPublicaciones = async (req: Request, res: Response): Promise<void> => {
    try {
      const paises = await this.autorService.getPaisesPublicaciones();
      res.json({
        success: true,
        data: paises
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener países con más y menos publicaciones',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // POST /api/autores - Crear autor
  createAutor = async (req: Request, res: Response): Promise<void> => {
    try {
      const autor = await this.autorService.createAutor(req.body);
      res.status(201).json({
        success: true,
        message: 'Autor creado exitosamente',
        data: autor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear autor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/autores/:id - Obtener autor por ID
  getAutorById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const autor = await this.autorService.getAutorById(id);
      
      if (!autor) {
        res.status(404).json({
          success: false,
          message: 'Autor no encontrado'
        });
        return;
      }

      res.json({
        success: true,
        data: autor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener autor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/autores - Obtener todos los autores
  getAllAutores = async (req: Request, res: Response): Promise<void> => {
    try {
      const autores = await this.autorService.getAllAutores();
      res.json({
        success: true,
        data: autores,
        count: autores.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener autores',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // PUT /api/autores/:id - Actualizar autor
  updateAutor = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const autor = await this.autorService.updateAutor(id, req.body);

      if (!autor) {
        res.status(404).json({
          success: false,
          message: 'Autor no encontrado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Autor actualizado exitosamente',
        data: autor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al actualizar autor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // DELETE /api/autores/:id - Eliminar autor
  deleteAutor = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      await this.autorService.deleteAutor(id);
      res.json({
        success: true,
        message: 'Autor eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al eliminar autor',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };
}

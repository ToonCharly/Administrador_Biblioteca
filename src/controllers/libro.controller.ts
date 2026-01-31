import { Request, Response } from 'express';
import { LibroService } from '../services/libro.service';

export class LibroController {
  private libroService: LibroService;

  constructor() {
    this.libroService = new LibroService();
  }

  // GET /api/libros/mas-prestados
  getLibrosMasPrestados = async (req: Request, res: Response): Promise<void> => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const libros = await this.libroService.getLibrosMasPrestados(limit);
      res.json({
        success: true,
        data: libros,
        count: libros.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener libros más prestados',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/libros/menos-prestados
  getLibrosMenosPrestados = async (req: Request, res: Response): Promise<void> => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const libros = await this.libroService.getLibrosMenosPrestados(limit);
      res.json({
        success: true,
        data: libros,
        count: libros.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener libros menos prestados',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/libros/estadisticas-semestre
  getEstadisticasSemestre = async (req: Request, res: Response): Promise<void> => {
    try {
      const estadisticas = await this.libroService.getEstadisticasSemestre();
      res.json({
        success: true,
        data: estadisticas
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener estadísticas del semestre',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/libros/genero-mas-solicitado
  getGeneroMasSolicitado = async (req: Request, res: Response): Promise<void> => {
    try {
      const genero = await this.libroService.getGeneroMasSolicitado();
      res.json({
        success: true,
        data: genero
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener género más solicitado',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/libros/aleatorios
  getLibrosAleatorios = async (req: Request, res: Response): Promise<void> => {
    try {
      const libros = await this.libroService.getLibrosAleatorios();
      res.json({
        success: true,
        data: libros,
        count: libros.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener libros aleatorios',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // CRUD Operations

  // POST /api/libros
  createLibro = async (req: Request, res: Response): Promise<void> => {
    try {
      const libro = await this.libroService.createLibro(req.body);
      res.status(201).json({
        success: true,
        message: 'Libro creado exitosamente',
        data: libro
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear libro',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/libros/:id
  getLibroById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const libro = await this.libroService.getLibroById(parseInt(id));
      if (!libro) {
        res.status(404).json({
          success: false,
          message: 'Libro no encontrado'
        });
        return;
      }
      res.json({
        success: true,
        data: libro
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener libro',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/libros
  getAllLibros = async (req: Request, res: Response): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const result = await this.libroService.getAllLibros(page, limit);
      res.json({
        success: true,
        data: result.libros,
        pagination: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit)
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener libros',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // PUT /api/libros/:id
  updateLibro = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const libro = await this.libroService.updateLibro(parseInt(id), req.body);
      if (!libro) {
        res.status(404).json({
          success: false,
          message: 'Libro no encontrado'
        });
        return;
      }
      res.json({
        success: true,
        message: 'Libro actualizado exitosamente',
        data: libro
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al actualizar libro',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // DELETE /api/libros/:id
  deleteLibro = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const deleted = await this.libroService.deleteLibro(parseInt(id));
      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Libro no encontrado'
        });
        return;
      }
      res.json({
        success: true,
        message: 'Libro eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al eliminar libro',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/libros/buscar?q=termino
  searchLibros = async (req: Request, res: Response): Promise<void> => {
    try {
      const { q } = req.query;
      if (!q) {
        res.status(400).json({
          success: false,
          message: 'El parámetro de búsqueda es requerido'
        });
        return;
      }
      const libros = await this.libroService.searchLibros(q as string);
      res.json({
        success: true,
        data: libros,
        count: libros.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al buscar libros',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };
}

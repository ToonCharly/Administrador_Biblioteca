import { Request, Response } from 'express';
import { NotificacionesService } from '../services/notificaciones.service';

export class NotificacionesController {
  private notificacionesService: NotificacionesService;

  constructor() {
    this.notificacionesService = new NotificacionesService();
  }

  // GET /api/notificaciones/proximos-vencer
  getProximosVencer = async (req: Request, res: Response): Promise<void> => {
    try {
      const prestamos = await this.notificacionesService.getProximosVencer();
      res.json({
        success: true,
        data: prestamos,
        count: prestamos.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener préstamos próximos a vencer',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/notificaciones/libros-agotados
  getLibrosAgotados = async (req: Request, res: Response): Promise<void> => {
    try {
      const libros = await this.notificacionesService.getLibrosAgotados();
      res.json({
        success: true,
        data: libros,
        count: libros.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener libros agotados',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };
}

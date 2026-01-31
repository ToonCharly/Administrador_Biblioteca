import { Request, Response } from 'express';
import { EstadisticasService } from '../services/estadisticas.service';

export class EstadisticasController {
  private estadisticasService: EstadisticasService;

  constructor() {
    this.estadisticasService = new EstadisticasService();
  }

  // GET /api/estadisticas/dashboard
  getDashboard = async (req: Request, res: Response): Promise<void> => {
    try {
      const stats = await this.estadisticasService.getDashboard();
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener estadísticas del dashboard',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/estadisticas/prestamos-por-mes
  getPrestamosPorMes = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = await this.estadisticasService.getPrestamosPorMes();
      res.json({
        success: true,
        data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener préstamos por mes',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/estadisticas/top-usuarios
  getTopUsuarios = async (req: Request, res: Response): Promise<void> => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const usuarios = await this.estadisticasService.getTopUsuarios(limit);
      res.json({
        success: true,
        data: usuarios,
        count: usuarios.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener top usuarios',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/estadisticas/disponibilidad
  getDisponibilidad = async (req: Request, res: Response): Promise<void> => {
    try {
      const disponibilidad = await this.estadisticasService.getDisponibilidad();
      res.json({
        success: true,
        data: disponibilidad,
        count: disponibilidad.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener disponibilidad',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };
}

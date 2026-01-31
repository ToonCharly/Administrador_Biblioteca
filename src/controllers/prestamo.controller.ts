import { Request, Response } from 'express';
import { PrestamoCrudService } from '../services/prestamo-crud.service';

export class PrestamoController {
  private prestamoService: PrestamoCrudService;

  constructor() {
    this.prestamoService = new PrestamoCrudService();
  }

  // POST /api/prestamos
  createPrestamo = async (req: Request, res: Response): Promise<void> => {
    try {
      const prestamo = await this.prestamoService.createPrestamo(req.body);
      res.status(201).json({
        success: true,
        message: 'Préstamo registrado exitosamente',
        data: prestamo
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al registrar préstamo',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // PUT /api/prestamos/:id/devolver
  devolverPrestamo = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const devuelto = await this.prestamoService.devolverPrestamo(parseInt(id));
      if (!devuelto) {
        res.status(404).json({
          success: false,
          message: 'Préstamo no encontrado o ya devuelto'
        });
        return;
      }
      res.json({
        success: true,
        message: 'Devolución registrada exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al registrar devolución',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/prestamos/activos
  getPrestamosActivos = async (req: Request, res: Response): Promise<void> => {
    try {
      const prestamos = await this.prestamoService.getPrestamosActivos();
      res.json({
        success: true,
        data: prestamos,
        count: prestamos.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener préstamos activos',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/prestamos/usuario/:id
  getHistorialUsuario = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const historial = await this.prestamoService.getHistorialUsuario(parseInt(id));
      res.json({
        success: true,
        data: historial,
        count: historial.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener historial',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };
}

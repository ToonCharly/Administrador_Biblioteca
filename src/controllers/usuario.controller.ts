import { Request, Response } from 'express';
import { UsuarioService } from '../services/usuario.service';

export class UsuarioController {
  private usuarioService: UsuarioService;

  constructor() {
    this.usuarioService = new UsuarioService();
  }

  // GET /api/usuarios/morosos/5-10-semanas
  getUsuariosMorosos5a10 = async (req: Request, res: Response): Promise<void> => {
    try {
      const usuarios = await this.usuarioService.getUsuariosMorosos5a10Semanas();
      res.json({
        success: true,
        data: usuarios,
        count: usuarios.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener usuarios morosos de 5-10 semanas',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/usuarios/morosos/mas-10-semanas
  getUsuariosMorososMas10 = async (req: Request, res: Response): Promise<void> => {
    try {
      const usuarios = await this.usuarioService.getUsuariosMorososMas10Semanas();
      res.json({
        success: true,
        data: usuarios,
        count: usuarios.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener usuarios morosos de más de 10 semanas',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // CRUD Operations

  // POST /api/usuarios
  createUsuario = async (req: Request, res: Response): Promise<void> => {
    try {
      const usuario = await this.usuarioService.createUsuario(req.body);
      res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: usuario
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear usuario',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/usuarios/:id
  getUsuarioById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const usuario = await this.usuarioService.getUsuarioById(parseInt(id));
      if (!usuario) {
        res.status(404).json({
          success: false,
          message: 'Usuario no encontrado'
        });
        return;
      }
      res.json({
        success: true,
        data: usuario
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener usuario',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // GET /api/usuarios
  getAllUsuarios = async (req: Request, res: Response): Promise<void> => {
    try {
      const usuarios = await this.usuarioService.getAllUsuarios();
      res.json({
        success: true,
        data: usuarios,
        count: usuarios.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener usuarios',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // PUT /api/usuarios/:id
  updateUsuario = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const usuario = await this.usuarioService.updateUsuario(parseInt(id), req.body);
      if (!usuario) {
        res.status(404).json({
          success: false,
          message: 'Usuario no encontrado'
        });
        return;
      }
      res.json({
        success: true,
        message: 'Usuario actualizado exitosamente',
        data: usuario
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al actualizar usuario',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };

  // DELETE /api/usuarios/:id
  deleteUsuario = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const deleted = await this.usuarioService.deleteUsuario(parseInt(id));
      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Usuario no encontrado'
        });
        return;
      }
      res.json({
        success: true,
        message: 'Usuario eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al eliminar usuario',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  };
}

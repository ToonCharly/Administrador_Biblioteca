import { PrestamoCrudRepository } from '../repositories/prestamo-crud.repository';
import { CreatePrestamoDTO } from '../models/types';

export class PrestamoCrudService {
  private prestamoRepository: PrestamoCrudRepository;

  constructor() {
    this.prestamoRepository = new PrestamoCrudRepository();
  }

  // Crear préstamo
  async createPrestamo(prestamo: CreatePrestamoDTO) {
    const id = await this.prestamoRepository.create(prestamo);
    return await this.prestamoRepository.getById(id);
  }

  // Devolver préstamo
  async devolverPrestamo(id: number) {
    return await this.prestamoRepository.devolver(id);
  }

  // Obtener préstamos activos
  async getPrestamosActivos() {
    return await this.prestamoRepository.getActivos();
  }

  // Historial de usuario
  async getHistorialUsuario(idUsuario: number) {
    return await this.prestamoRepository.getHistorialUsuario(idUsuario);
  }
}

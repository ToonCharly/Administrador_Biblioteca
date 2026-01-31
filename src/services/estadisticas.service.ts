import { EstadisticasRepository } from '../repositories/estadisticas.repository';

export class EstadisticasService {
  private estadisticasRepository: EstadisticasRepository;

  constructor() {
    this.estadisticasRepository = new EstadisticasRepository();
  }

  // Dashboard general
  async getDashboard() {
    return await this.estadisticasRepository.getDashboard();
  }

  // Préstamos por mes
  async getPrestamosPorMes() {
    return await this.estadisticasRepository.getPrestamosPorMes();
  }

  // Top usuarios
  async getTopUsuarios(limit: number = 10) {
    return await this.estadisticasRepository.getTopUsuarios(limit);
  }

  // Disponibilidad
  async getDisponibilidad() {
    return await this.estadisticasRepository.getDisponibilidad();
  }
}

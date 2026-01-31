import { NotificacionesRepository } from '../repositories/notificaciones.repository';

export class NotificacionesService {
  private notificacionesRepository: NotificacionesRepository;

  constructor() {
    this.notificacionesRepository = new NotificacionesRepository();
  }

  // Préstamos próximos a vencer
  async getProximosVencer() {
    return await this.notificacionesRepository.getProximosVencer();
  }

  // Libros agotados
  async getLibrosAgotados() {
    return await this.notificacionesRepository.getLibrosAgotados();
  }
}

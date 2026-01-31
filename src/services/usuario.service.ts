import { UsuarioRepository } from '../repositories/usuario.repository';
import { CreateUsuarioDTO, UpdateUsuarioDTO } from '../models/types';

export class UsuarioService {
  private usuarioRepository: UsuarioRepository;

  constructor() {
    this.usuarioRepository = new UsuarioRepository();
  }

  // Obtener usuarios morosos de 5-10 semanas
  async getUsuariosMorosos5a10Semanas() {
    return await this.usuarioRepository.getUsuariosMorosos(5, 10);
  }

  // Obtener usuarios morosos de más de 10 semanas
  async getUsuariosMorososMas10Semanas() {
    return await this.usuarioRepository.getUsuariosMorosos(10);
  }

  // CRUD Operations

  // Crear usuario
  async createUsuario(usuario: CreateUsuarioDTO) {
    const id = await this.usuarioRepository.create(usuario);
    return await this.usuarioRepository.getById(id);
  }

  // Obtener usuario por ID
  async getUsuarioById(id: number) {
    return await this.usuarioRepository.getById(id);
  }

  // Obtener todos los usuarios
  async getAllUsuarios() {
    return await this.usuarioRepository.getAll();
  }

  // Actualizar usuario
  async updateUsuario(id: number, usuario: UpdateUsuarioDTO) {
    await this.usuarioRepository.update(id, usuario);
    return await this.usuarioRepository.getById(id);
  }

  // Eliminar usuario
  async deleteUsuario(id: number) {
    return await this.usuarioRepository.delete(id);
  }
}

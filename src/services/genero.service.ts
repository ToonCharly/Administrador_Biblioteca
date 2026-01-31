import { GeneroRepository } from '../repositories/genero.repository';
import { CreateGeneroDTO, UpdateGeneroDTO, Genero } from '../models/types';

export class GeneroService {
  private generoRepository: GeneroRepository;

  constructor() {
    this.generoRepository = new GeneroRepository();
  }

  // CRUD - Crear género
  async createGenero(genero: CreateGeneroDTO): Promise<Genero> {
    return await this.generoRepository.create(genero);
  }

  // CRUD - Obtener género por ID
  async getGeneroById(id: number): Promise<Genero | null> {
    return await this.generoRepository.getById(id);
  }

  // CRUD - Obtener todos los géneros
  async getAllGeneros(): Promise<Genero[]> {
    return await this.generoRepository.getAll();
  }

  // CRUD - Actualizar género
  async updateGenero(id: number, genero: UpdateGeneroDTO): Promise<Genero | null> {
    await this.generoRepository.update(id, genero);
    return await this.generoRepository.getById(id);
  }

  // CRUD - Eliminar género
  async deleteGenero(id: number): Promise<void> {
    await this.generoRepository.delete(id);
  }
}

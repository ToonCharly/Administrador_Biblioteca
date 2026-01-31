import { AutorRepository } from '../repositories/autor.repository';
import { CreateAutorDTO, UpdateAutorDTO, AutorCompleto, Autor } from '../models/types';

export class AutorService {
  private autorRepository: AutorRepository;

  constructor() {
    this.autorRepository = new AutorRepository();
  }

  // Obtener país con más autores
  async getPaisMasAutores() {
    const resultado = await this.autorRepository.getPaisMasAutores();
    return resultado[0] || null;
  }

  // Obtener países con más y menos publicaciones
  async getPaisesPublicaciones() {
    const paisesConMas = await this.autorRepository.getPaisesMasPublicaciones(5);
    const paisesConMenos = await this.autorRepository.getPaisesMenosPublicaciones(5);

    return {
      paises_con_mas_publicaciones: paisesConMas,
      paises_con_menos_publicaciones: paisesConMenos
    };
  }

  // CRUD - Crear autor
  async createAutor(autor: CreateAutorDTO): Promise<AutorCompleto> {
    const nuevoAutor = await this.autorRepository.create(autor);
    const autorCompleto = await this.autorRepository.getById(nuevoAutor.id_autor);
    return autorCompleto!;
  }

  // CRUD - Obtener autor por ID
  async getAutorById(id: number): Promise<AutorCompleto | null> {
    return await this.autorRepository.getById(id);
  }

  // CRUD - Obtener todos los autores
  async getAllAutores(): Promise<AutorCompleto[]> {
    return await this.autorRepository.getAll();
  }

  // CRUD - Actualizar autor
  async updateAutor(id: number, autor: UpdateAutorDTO): Promise<AutorCompleto | null> {
    await this.autorRepository.update(id, autor);
    return await this.autorRepository.getById(id);
  }

  // CRUD - Eliminar autor
  async deleteAutor(id: number): Promise<void> {
    await this.autorRepository.delete(id);
  }
}

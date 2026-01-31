import { LibroRepository } from '../repositories/libro.repository';
import { PrestamoRepository } from '../repositories/prestamo.repository';
import { CreateLibroDTO, UpdateLibroDTO } from '../models/types';

export class LibroService {
  private libroRepository: LibroRepository;
  private prestamoRepository: PrestamoRepository;

  constructor() {
    this.libroRepository = new LibroRepository();
    this.prestamoRepository = new PrestamoRepository();
  }

  // Obtener libros más prestados
  async getLibrosMasPrestados(limit: number = 10) {
    return await this.libroRepository.getLibrosMasPrestados(limit);
  }

  // Obtener libros menos prestados
  async getLibrosMenosPrestados(limit: number = 10) {
    return await this.libroRepository.getLibrosMenosPrestados(limit);
  }

  // Obtener libros más prestados en el último semestre junto con el usuario top
  async getEstadisticasSemestre() {
    const librosMasPrestados = await this.libroRepository.getLibrosMasPrestadosSemestre(10);
    const usuarioTop = await this.prestamoRepository.getUsuarioTopPrestamos();

    return {
      libros_mas_prestados: librosMasPrestados,
      usuario_que_mas_presto: usuarioTop[0] || null
    };
  }

  // Obtener género más solicitado
  async getGeneroMasSolicitado() {
    const resultado = await this.libroRepository.getGeneroMasSolicitado();
    return resultado[0] || null;
  }

  // Obtener 4 libros aleatorios
  async getLibrosAleatorios() {
    return await this.libroRepository.getLibrosAleatorios(4);
  }

  // CRUD Operations

  // Crear libro
  async createLibro(libro: CreateLibroDTO) {
    const id = await this.libroRepository.create(libro);
    return await this.libroRepository.getById(id);
  }

  // Obtener libro por ID
  async getLibroById(id: number) {
    return await this.libroRepository.getById(id);
  }

  // Obtener todos los libros
  async getAllLibros(page: number = 1, limit: number = 10) {
    return await this.libroRepository.getAll(page, limit);
  }

  // Actualizar libro
  async updateLibro(id: number, libro: UpdateLibroDTO) {
    await this.libroRepository.update(id, libro);
    return await this.libroRepository.getById(id);
  }

  // Eliminar libro
  async deleteLibro(id: number) {
    return await this.libroRepository.delete(id);
  }

  // Buscar libros
  async searchLibros(searchTerm: string) {
    return await this.libroRepository.search(searchTerm);
  }
}

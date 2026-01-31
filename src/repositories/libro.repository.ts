import { database } from '../config/database';
import { 
  LibroPrestado, 
  LibroSemestre, 
  GeneroMasSolicitado,
  LibroAleatorio,
  CreateLibroDTO,
  UpdateLibroDTO,
  LibroCompleto,
  Libro
} from '../models/types';

export class LibroRepository {
  // Obtener libros más prestados
  async getLibrosMasPrestados(limit: number = 10): Promise<LibroPrestado[]> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        a.nombre_autor,
        COUNT(p.id_prestamo) as total_prestamos
      FROM libros l
      INNER JOIN autores a ON l.id_autor = a.id_autor
      LEFT JOIN prestamos p ON l.id_libro = p.id_libro
      GROUP BY l.id_libro, l.titulo, a.nombre_autor
      ORDER BY total_prestamos DESC
      LIMIT ?
    `;

    return await database.query<LibroPrestado[]>(sql, [limit]);
  }

  // Obtener libros menos prestados
  async getLibrosMenosPrestados(limit: number = 10): Promise<LibroPrestado[]> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        a.nombre_autor,
        COUNT(p.id_prestamo) as total_prestamos
      FROM libros l
      INNER JOIN autores a ON l.id_autor = a.id_autor
      LEFT JOIN prestamos p ON l.id_libro = p.id_libro
      GROUP BY l.id_libro, l.titulo, a.nombre_autor
      ORDER BY total_prestamos ASC
      LIMIT ?
    `;

    return await database.query<LibroPrestado[]>(sql, [limit]);
  }

  // Obtener libros más prestados en el último semestre
  async getLibrosMasPrestadosSemestre(limit: number = 10): Promise<LibroSemestre[]> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        a.nombre_autor,
        COUNT(p.id_prestamo) as total_prestamos
      FROM libros l
      INNER JOIN autores a ON l.id_autor = a.id_autor
      LEFT JOIN prestamos p ON l.id_libro = p.id_libro
      WHERE p.fecha_prestamo >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
      GROUP BY l.id_libro, l.titulo, a.nombre_autor
      ORDER BY total_prestamos DESC
      LIMIT ?
    `;

    return await database.query<LibroSemestre[]>(sql, [limit]);
  }

  // Obtener género más solicitado
  async getGeneroMasSolicitado(): Promise<GeneroMasSolicitado[]> {
    const sql = `
      SELECT 
        g.id_genero,
        g.nombre_genero,
        COUNT(p.id_prestamo) as total_solicitudes
      FROM generos g
      INNER JOIN libros l ON g.id_genero = l.id_genero
      LEFT JOIN prestamos p ON l.id_libro = p.id_libro
      GROUP BY g.id_genero, g.nombre_genero
      ORDER BY total_solicitudes DESC
      LIMIT 1
    `;

    return await database.query<GeneroMasSolicitado[]>(sql);
  }

  // Obtener libros aleatorios
  async getLibrosAleatorios(cantidad: number = 4): Promise<LibroAleatorio[]> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        g.nombre_genero,
        a.nombre_autor,
        p.nombre_pais
      FROM libros l
      INNER JOIN generos g ON l.id_genero = g.id_genero
      INNER JOIN autores a ON l.id_autor = a.id_autor
      INNER JOIN paises p ON a.id_pais = p.id_pais
      ORDER BY RAND()
      LIMIT ?
    `;

    return await database.query<LibroAleatorio[]>(sql, [cantidad]);
  }

  // CRUD Operations
  
  // Crear nuevo libro
  async create(libro: CreateLibroDTO): Promise<number> {
    const sql = 'INSERT INTO libros (titulo, id_genero, id_autor) VALUES (?, ?, ?)';
    const result: any = await database.query(sql, [libro.titulo, libro.id_genero, libro.id_autor]);
    return result.insertId;
  }

  // Obtener libro por ID
  async getById(id: number): Promise<LibroCompleto | null> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        g.nombre_genero,
        a.nombre_autor,
        p.nombre_pais
      FROM libros l
      INNER JOIN generos g ON l.id_genero = g.id_genero
      INNER JOIN autores a ON l.id_autor = a.id_autor
      INNER JOIN paises p ON a.id_pais = p.id_pais
      WHERE l.id_libro = ?
    `;
    const result = await database.query<LibroCompleto[]>(sql, [id]);
    return result.length > 0 ? result[0] : null;
  }

  // Obtener todos los libros con paginación
  async getAll(page: number = 1, limit: number = 10): Promise<{libros: LibroCompleto[], total: number}> {
    const offset = (page - 1) * limit;
    
    const sqlCount = 'SELECT COUNT(*) as total FROM libros';
    const countResult: any = await database.query(sqlCount);
    const total = countResult[0].total;

    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        g.nombre_genero,
        a.nombre_autor,
        p.nombre_pais
      FROM libros l
      INNER JOIN generos g ON l.id_genero = g.id_genero
      INNER JOIN autores a ON l.id_autor = a.id_autor
      INNER JOIN paises p ON a.id_pais = p.id_pais
      ORDER BY l.titulo ASC
      LIMIT ? OFFSET ?
    `;
    const libros = await database.query<LibroCompleto[]>(sql, [limit, offset]);
    
    return { libros, total };
  }

  // Actualizar libro
  async update(id: number, libro: UpdateLibroDTO): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];

    if (libro.titulo) {
      fields.push('titulo = ?');
      values.push(libro.titulo);
    }
    if (libro.id_genero) {
      fields.push('id_genero = ?');
      values.push(libro.id_genero);
    }
    if (libro.id_autor) {
      fields.push('id_autor = ?');
      values.push(libro.id_autor);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const sql = `UPDATE libros SET ${fields.join(', ')} WHERE id_libro = ?`;
    const result: any = await database.query(sql, values);
    return result.affectedRows > 0;
  }

  // Eliminar libro
  async delete(id: number): Promise<boolean> {
    const sql = 'DELETE FROM libros WHERE id_libro = ?';
    const result: any = await database.query(sql, [id]);
    return result.affectedRows > 0;
  }

  // Buscar libros por título o autor
  async search(searchTerm: string): Promise<LibroCompleto[]> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        g.nombre_genero,
        a.nombre_autor,
        p.nombre_pais
      FROM libros l
      INNER JOIN generos g ON l.id_genero = g.id_genero
      INNER JOIN autores a ON l.id_autor = a.id_autor
      INNER JOIN paises p ON a.id_pais = p.id_pais
      WHERE l.titulo LIKE ? OR a.nombre_autor LIKE ?
      ORDER BY l.titulo ASC
    `;
    const searchPattern = `%${searchTerm}%`;
    return await database.query<LibroCompleto[]>(sql, [searchPattern, searchPattern]);
  }
}

import { database } from '../config/database';
import { PaisAutores, PaisPublicaciones, CreateAutorDTO, UpdateAutorDTO, AutorCompleto, Autor } from '../models/types';

export class AutorRepository {
  // Obtener país con más autores
  async getPaisMasAutores(): Promise<PaisAutores[]> {
    const sql = `
      SELECT 
        p.id_pais,
        p.nombre_pais,
        COUNT(a.id_autor) as total_autores
      FROM paises p
      LEFT JOIN autores a ON p.id_pais = a.id_pais
      GROUP BY p.id_pais, p.nombre_pais
      ORDER BY total_autores DESC
      LIMIT 1
    `;

    return await database.query<PaisAutores[]>(sql);
  }

  // Obtener países con más publicaciones
  async getPaisesMasPublicaciones(limit: number = 5): Promise<PaisPublicaciones[]> {
    const sql = `
      SELECT 
        p.id_pais,
        p.nombre_pais,
        COUNT(l.id_libro) as total_publicaciones
      FROM paises p
      LEFT JOIN autores a ON p.id_pais = a.id_pais
      LEFT JOIN libros l ON a.id_autor = l.id_autor
      GROUP BY p.id_pais, p.nombre_pais
      ORDER BY total_publicaciones DESC
      LIMIT ?
    `;

    return await database.query<PaisPublicaciones[]>(sql, [limit]);
  }

  // Obtener países con menos publicaciones
  async getPaisesMenosPublicaciones(limit: number = 5): Promise<PaisPublicaciones[]> {
    const sql = `
      SELECT 
        p.id_pais,
        p.nombre_pais,
        COUNT(l.id_libro) as total_publicaciones
      FROM paises p
      LEFT JOIN autores a ON p.id_pais = a.id_pais
      LEFT JOIN libros l ON a.id_autor = l.id_autor
      GROUP BY p.id_pais, p.nombre_pais
      ORDER BY total_publicaciones ASC
      LIMIT ?
    `;

    return await database.query<PaisPublicaciones[]>(sql, [limit]);
  }

  // CRUD - Crear autor
  async create(autor: CreateAutorDTO): Promise<Autor> {
    const sql = 'INSERT INTO autores (nombre_autor, id_pais) VALUES (?, ?)';
    const result: any = await database.query(sql, [autor.nombre_autor, autor.id_pais]);
    
    return {
      id_autor: result.insertId,
      nombre_autor: autor.nombre_autor,
      id_pais: autor.id_pais
    };
  }

  // CRUD - Obtener autor por ID
  async getById(id: number): Promise<AutorCompleto | null> {
    const sql = `
      SELECT a.id_autor, a.nombre_autor, a.id_pais, p.nombre_pais
      FROM autores a
      INNER JOIN paises p ON a.id_pais = p.id_pais
      WHERE a.id_autor = ?
    `;
    const result = await database.query<AutorCompleto[]>(sql, [id]);
    return result.length > 0 ? result[0] : null;
  }

  // CRUD - Obtener todos los autores
  async getAll(): Promise<AutorCompleto[]> {
    const sql = `
      SELECT a.id_autor, a.nombre_autor, a.id_pais, p.nombre_pais
      FROM autores a
      INNER JOIN paises p ON a.id_pais = p.id_pais
      ORDER BY a.nombre_autor ASC
    `;
    return await database.query<AutorCompleto[]>(sql);
  }

  // CRUD - Actualizar autor
  async update(id: number, autor: UpdateAutorDTO): Promise<void> {
    const fields: string[] = [];
    const values: any[] = [];

    if (autor.nombre_autor !== undefined) {
      fields.push('nombre_autor = ?');
      values.push(autor.nombre_autor);
    }
    if (autor.id_pais !== undefined) {
      fields.push('id_pais = ?');
      values.push(autor.id_pais);
    }

    if (fields.length === 0) return;

    values.push(id);
    const sql = `UPDATE autores SET ${fields.join(', ')} WHERE id_autor = ?`;
    await database.query(sql, values);
  }

  // CRUD - Eliminar autor
  async delete(id: number): Promise<void> {
    const sql = 'DELETE FROM autores WHERE id_autor = ?';
    await database.query(sql, [id]);
  }
}

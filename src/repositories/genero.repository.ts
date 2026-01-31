import { database } from '../config/database';
import { Genero, CreateGeneroDTO, UpdateGeneroDTO } from '../models/types';

export class GeneroRepository {
  // CRUD - Crear género
  async create(genero: CreateGeneroDTO): Promise<Genero> {
    const sql = 'INSERT INTO generos (nombre_genero) VALUES (?)';
    const result: any = await database.query(sql, [genero.nombre_genero]);
    
    return {
      id_genero: result.insertId,
      nombre_genero: genero.nombre_genero
    };
  }

  // CRUD - Obtener género por ID
  async getById(id: number): Promise<Genero | null> {
    const sql = 'SELECT * FROM generos WHERE id_genero = ?';
    const result = await database.query<Genero[]>(sql, [id]);
    return result.length > 0 ? result[0] : null;
  }

  // CRUD - Obtener todos los géneros
  async getAll(): Promise<Genero[]> {
    const sql = 'SELECT * FROM generos ORDER BY nombre_genero ASC';
    return await database.query<Genero[]>(sql);
  }

  // CRUD - Actualizar género
  async update(id: number, genero: UpdateGeneroDTO): Promise<void> {
    if (genero.nombre_genero === undefined) return;
    
    const sql = 'UPDATE generos SET nombre_genero = ? WHERE id_genero = ?';
    await database.query(sql, [genero.nombre_genero, id]);
  }

  // CRUD - Eliminar género
  async delete(id: number): Promise<void> {
    const sql = 'DELETE FROM generos WHERE id_genero = ?';
    await database.query(sql, [id]);
  }
}

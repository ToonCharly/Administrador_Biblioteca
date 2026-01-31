import { database } from '../config/database';
import { UsuarioMoroso, Usuario, CreateUsuarioDTO, UpdateUsuarioDTO } from '../models/types';

export class UsuarioRepository {
  // Obtener usuarios morosos por rango de semanas
  async getUsuariosMorosos(semanasMin: number, semanasMax?: number): Promise<UsuarioMoroso[]> {
    let sql = `
      SELECT 
        u.id_usuario,
        u.nombre,
        u.email,
        l.id_libro,
        l.titulo,
        p.fecha_prestamo,
        TIMESTAMPDIFF(WEEK, p.fecha_prestamo, CURDATE()) as semanas_retraso
      FROM prestamos p
      INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
      INNER JOIN libros l ON p.id_libro = l.id_libro
      WHERE p.fecha_devolucion IS NULL
        AND TIMESTAMPDIFF(WEEK, p.fecha_prestamo, CURDATE()) >= ?
    `;

    const params: number[] = [semanasMin];

    if (semanasMax) {
      sql += ' AND TIMESTAMPDIFF(WEEK, p.fecha_prestamo, CURDATE()) <= ?';
      params.push(semanasMax);
    }

    sql += ' ORDER BY semanas_retraso DESC';

    return await database.query<UsuarioMoroso[]>(sql, params);
  }

  // CRUD Operations

  // Crear usuario
  async create(usuario: CreateUsuarioDTO): Promise<number> {
    const sql = 'INSERT INTO usuarios (nombre, email, fecha_registro) VALUES (?, ?, CURDATE())';
    const result: any = await database.query(sql, [usuario.nombre, usuario.email]);
    return result.insertId;
  }

  // Obtener usuario por ID
  async getById(id: number): Promise<Usuario | null> {
    const sql = 'SELECT * FROM usuarios WHERE id_usuario = ?';
    const result = await database.query<Usuario[]>(sql, [id]);
    return result.length > 0 ? result[0] : null;
  }

  // Obtener todos los usuarios
  async getAll(): Promise<Usuario[]> {
    const sql = 'SELECT * FROM usuarios ORDER BY nombre ASC';
    return await database.query<Usuario[]>(sql);
  }

  // Actualizar usuario
  async update(id: number, usuario: UpdateUsuarioDTO): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];

    if (usuario.nombre) {
      fields.push('nombre = ?');
      values.push(usuario.nombre);
    }
    if (usuario.email) {
      fields.push('email = ?');
      values.push(usuario.email);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const sql = `UPDATE usuarios SET ${fields.join(', ')} WHERE id_usuario = ?`;
    const result: any = await database.query(sql, values);
    return result.affectedRows > 0;
  }

  // Eliminar usuario
  async delete(id: number): Promise<boolean> {
    const sql = 'DELETE FROM usuarios WHERE id_usuario = ?';
    const result: any = await database.query(sql, [id]);
    return result.affectedRows > 0;
  }
}

import { database } from '../config/database';
import { CreatePrestamoDTO, PrestamoCompleto } from '../models/types';

export class PrestamoCrudRepository {
  // Crear préstamo
  async create(prestamo: CreatePrestamoDTO): Promise<number> {
    const sql = 'INSERT INTO prestamos (id_usuario, id_libro, fecha_prestamo) VALUES (?, ?, CURDATE())';
    const result: any = await database.query(sql, [prestamo.id_usuario, prestamo.id_libro]);
    return result.insertId;
  }

  // Registrar devolución
  async devolver(id: number): Promise<boolean> {
    const sql = 'UPDATE prestamos SET fecha_devolucion = CURDATE() WHERE id_prestamo = ? AND fecha_devolucion IS NULL';
    const result: any = await database.query(sql, [id]);
    return result.affectedRows > 0;
  }

  // Obtener préstamos activos
  async getActivos(): Promise<PrestamoCompleto[]> {
    const sql = `
      SELECT 
        p.id_prestamo,
        p.id_usuario,
        u.nombre as nombre_usuario,
        u.email as email_usuario,
        p.id_libro,
        l.titulo as titulo_libro,
        p.fecha_prestamo,
        p.fecha_devolucion,
        DATEDIFF(CURDATE(), p.fecha_prestamo) as dias_prestado
      FROM prestamos p
      INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
      INNER JOIN libros l ON p.id_libro = l.id_libro
      WHERE p.fecha_devolucion IS NULL
      ORDER BY p.fecha_prestamo DESC
    `;
    return await database.query<PrestamoCompleto[]>(sql);
  }

  // Historial de préstamos por usuario
  async getHistorialUsuario(idUsuario: number): Promise<PrestamoCompleto[]> {
    const sql = `
      SELECT 
        p.id_prestamo,
        p.id_usuario,
        u.nombre as nombre_usuario,
        u.email as email_usuario,
        p.id_libro,
        l.titulo as titulo_libro,
        p.fecha_prestamo,
        p.fecha_devolucion,
        DATEDIFF(COALESCE(p.fecha_devolucion, CURDATE()), p.fecha_prestamo) as dias_prestado
      FROM prestamos p
      INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
      INNER JOIN libros l ON p.id_libro = l.id_libro
      WHERE p.id_usuario = ?
      ORDER BY p.fecha_prestamo DESC
    `;
    return await database.query<PrestamoCompleto[]>(sql, [idUsuario]);
  }

  // Obtener préstamo por ID
  async getById(id: number): Promise<PrestamoCompleto | null> {
    const sql = `
      SELECT 
        p.id_prestamo,
        p.id_usuario,
        u.nombre as nombre_usuario,
        u.email as email_usuario,
        p.id_libro,
        l.titulo as titulo_libro,
        p.fecha_prestamo,
        p.fecha_devolucion,
        DATEDIFF(COALESCE(p.fecha_devolucion, CURDATE()), p.fecha_prestamo) as dias_prestado
      FROM prestamos p
      INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
      INNER JOIN libros l ON p.id_libro = l.id_libro
      WHERE p.id_prestamo = ?
    `;
    const result = await database.query<PrestamoCompleto[]>(sql, [id]);
    return result.length > 0 ? result[0] : null;
  }
}

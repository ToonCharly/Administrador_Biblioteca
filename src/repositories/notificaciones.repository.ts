import { database } from '../config/database';
import { PrestamoProximoVencer, LibroAgotado } from '../models/types';

export class NotificacionesRepository {
  // Préstamos próximos a vencer (en 3 días o menos)
  async getProximosVencer(): Promise<PrestamoProximoVencer[]> {
    const sql = `
      SELECT 
        p.id_prestamo,
        p.id_usuario,
        u.nombre as nombre_usuario,
        u.email as email_usuario,
        p.id_libro,
        l.titulo as titulo_libro,
        p.fecha_prestamo,
        14 - DATEDIFF(CURDATE(), p.fecha_prestamo) as dias_restantes
      FROM prestamos p
      INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
      INNER JOIN libros l ON p.id_libro = l.id_libro
      WHERE p.fecha_devolucion IS NULL
        AND DATEDIFF(CURDATE(), p.fecha_prestamo) BETWEEN 11 AND 14
      ORDER BY dias_restantes ASC
    `;
    return await database.query<PrestamoProximoVencer[]>(sql);
  }

  // Libros sin stock disponible (todos prestados)
  async getLibrosAgotados(): Promise<LibroAgotado[]> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        a.nombre_autor,
        COUNT(p.id_prestamo) as prestamos_pendientes
      FROM libros l
      INNER JOIN autores a ON l.id_autor = a.id_autor
      INNER JOIN prestamos p ON l.id_libro = p.id_libro
      WHERE p.fecha_devolucion IS NULL
      GROUP BY l.id_libro, l.titulo, a.nombre_autor
      ORDER BY prestamos_pendientes DESC
    `;
    return await database.query<LibroAgotado[]>(sql);
  }
}

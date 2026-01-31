import { database } from '../config/database';
import { UsuarioTopPrestamos } from '../models/types';

export class PrestamoRepository {
  // Obtener usuario que más prestó en el último semestre
  async getUsuarioTopPrestamos(): Promise<UsuarioTopPrestamos[]> {
    const sql = `
      SELECT 
        u.id_usuario,
        u.nombre,
        u.email,
        COUNT(p.id_prestamo) as total_prestamos
      FROM usuarios u
      INNER JOIN prestamos p ON u.id_usuario = p.id_usuario
      WHERE p.fecha_prestamo >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
      GROUP BY u.id_usuario, u.nombre, u.email
      ORDER BY total_prestamos DESC
      LIMIT 1
    `;

    return await database.query<UsuarioTopPrestamos[]>(sql);
  }
}

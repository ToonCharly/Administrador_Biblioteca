import { database } from '../config/database';
import { 
  DashboardStats, 
  PrestamosPorMes, 
  UsuarioActivo,
  LibroDisponibilidad 
} from '../models/types';

export class EstadisticasRepository {
  // Obtener estadísticas para dashboard
  async getDashboard(): Promise<DashboardStats> {
    // Total libros
    const sqlLibros = 'SELECT COUNT(*) as total FROM libros';
    const librosResult: any = await database.query(sqlLibros);
    
    // Total usuarios
    const sqlUsuarios = 'SELECT COUNT(*) as total FROM usuarios';
    const usuariosResult: any = await database.query(sqlUsuarios);
    
    // Préstamos activos
    const sqlActivos = 'SELECT COUNT(*) as total FROM prestamos WHERE fecha_devolucion IS NULL';
    const activosResult: any = await database.query(sqlActivos);
    
    // Usuarios morosos
    const sqlMorosos = `
      SELECT COUNT(DISTINCT id_usuario) as total 
      FROM prestamos 
      WHERE fecha_devolucion IS NULL 
        AND TIMESTAMPDIFF(WEEK, fecha_prestamo, CURDATE()) >= 2
    `;
    const morososResult: any = await database.query(sqlMorosos);
    
    // Libros más prestados (top 5)
    const sqlTopLibros = `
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
      LIMIT 5
    `;
    const topLibros: any = await database.query(sqlTopLibros);
    
    // Género más solicitado
    const sqlGenero = `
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
    const generoResult: any = await database.query(sqlGenero);

    return {
      total_libros: librosResult[0].total,
      total_usuarios: usuariosResult[0].total,
      prestamos_activos: activosResult[0].total,
      usuarios_morosos: morososResult[0].total,
      libros_mas_prestados: topLibros as any,
      genero_mas_solicitado: generoResult.length > 0 ? generoResult[0] as any : null
    };
  }

  // Préstamos por mes (últimos 12 meses)
  async getPrestamosPorMes(): Promise<PrestamosPorMes[]> {
    const sql = `
      SELECT 
        DATE_FORMAT(fecha_prestamo, '%Y-%m') as mes,
        COUNT(*) as total
      FROM prestamos
      WHERE fecha_prestamo >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
      GROUP BY DATE_FORMAT(fecha_prestamo, '%Y-%m')
      ORDER BY mes ASC
    `;
    return await database.query<PrestamosPorMes[]>(sql);
  }

  // Top usuarios más activos
  async getTopUsuarios(limit: number = 10): Promise<UsuarioActivo[]> {
    const sql = `
      SELECT 
        u.id_usuario,
        u.nombre,
        u.email,
        COUNT(p.id_prestamo) as total_prestamos,
        SUM(CASE WHEN p.fecha_devolucion IS NULL THEN 1 ELSE 0 END) as prestamos_activos
      FROM usuarios u
      LEFT JOIN prestamos p ON u.id_usuario = p.id_usuario
      GROUP BY u.id_usuario, u.nombre, u.email
      HAVING total_prestamos > 0
      ORDER BY total_prestamos DESC
      LIMIT ?
    `;
    return await database.query<UsuarioActivo[]>(sql, [limit]);
  }

  // Disponibilidad de libros
  async getDisponibilidad(): Promise<LibroDisponibilidad[]> {
    const sql = `
      SELECT 
        l.id_libro,
        l.titulo,
        1 as total_copias,
        COUNT(CASE WHEN p.fecha_devolucion IS NULL THEN 1 END) as copias_prestadas,
        1 - COUNT(CASE WHEN p.fecha_devolucion IS NULL THEN 1 END) as copias_disponibles
      FROM libros l
      LEFT JOIN prestamos p ON l.id_libro = p.id_libro
      GROUP BY l.id_libro, l.titulo
      ORDER BY l.titulo ASC
    `;
    return await database.query<LibroDisponibilidad[]>(sql);
  }
}

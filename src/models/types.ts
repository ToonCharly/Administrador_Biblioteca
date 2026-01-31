// Interfaces base
export interface Usuario {
  id_usuario: number;
  nombre: string;
  email: string;
  fecha_registro: Date;
}

export interface Libro {
  id_libro: number;
  titulo: string;
  id_genero: number;
  id_autor: number;
}

export interface Autor {
  id_autor: number;
  nombre_autor: string;
  id_pais: number;
}

export interface Genero {
  id_genero: number;
  nombre_genero: string;
}

export interface Pais {
  id_pais: number;
  nombre_pais: string;
}

export interface Prestamo {
  id_prestamo: number;
  id_usuario: number;
  id_libro: number;
  fecha_prestamo: Date;
  fecha_devolucion: Date | null;
}

// DTOs para respuestas
export interface UsuarioMoroso {
  id_usuario: number;
  nombre: string;
  email: string;
  id_libro: number;
  titulo: string;
  fecha_prestamo: Date;
  semanas_retraso: number;
}

export interface LibroPrestado {
  id_libro: number;
  titulo: string;
  nombre_autor: string;
  total_prestamos: number;
}

export interface LibroSemestre {
  id_libro: number;
  titulo: string;
  nombre_autor: string;
  total_prestamos: number;
}

export interface UsuarioTopPrestamos {
  id_usuario: number;
  nombre: string;
  email: string;
  total_prestamos: number;
}

export interface GeneroMasSolicitado {
  id_genero: number;
  nombre_genero: string;
  total_solicitudes: number;
}

export interface LibroAleatorio {
  id_libro: number;
  titulo: string;
  nombre_genero: string;
  nombre_autor: string;
  nombre_pais: string;
}

export interface PaisAutores {
  id_pais: number;
  nombre_pais: string;
  total_autores: number;
}

export interface PaisPublicaciones {
  id_pais: number;
  nombre_pais: string;
  total_publicaciones: number;
}

// DTOs para CRUD y funcionalidades adicionales
export interface CreateLibroDTO {
  titulo: string;
  id_genero: number;
  id_autor: number;
}

export interface UpdateLibroDTO {
  titulo?: string;
  id_genero?: number;
  id_autor?: number;
}

export interface LibroCompleto {
  id_libro: number;
  titulo: string;
  nombre_genero: string;
  nombre_autor: string;
  nombre_pais: string;
}

export interface CreateUsuarioDTO {
  nombre: string;
  email: string;
}

export interface UpdateUsuarioDTO {
  nombre?: string;
  email?: string;
}

export interface CreatePrestamoDTO {
  id_usuario: number;
  id_libro: number;
}

export interface PrestamoCompleto {
  id_prestamo: number;
  id_usuario: number;
  nombre_usuario: string;
  email_usuario: string;
  id_libro: number;
  titulo_libro: string;
  fecha_prestamo: Date;
  fecha_devolucion: Date | null;
  dias_prestado: number;
}

export interface DashboardStats {
  total_libros: number;
  total_usuarios: number;
  prestamos_activos: number;
  usuarios_morosos: number;
  libros_mas_prestados: LibroPrestado[];
  genero_mas_solicitado: GeneroMasSolicitado | null;
}

export interface PrestamosPorMes {
  mes: string;
  total: number;
}

export interface UsuarioActivo {
  id_usuario: number;
  nombre: string;
  email: string;
  total_prestamos: number;
  prestamos_activos: number;
}

export interface LibroDisponibilidad {
  id_libro: number;
  titulo: string;
  total_copias: number;
  copias_prestadas: number;
  copias_disponibles: number;
}

export interface PrestamoProximoVencer {
  id_prestamo: number;
  id_usuario: number;
  nombre_usuario: string;
  email_usuario: string;
  id_libro: number;
  titulo_libro: string;
  fecha_prestamo: Date;
  dias_restantes: number;
}

export interface LibroAgotado {
  id_libro: number;
  titulo: string;
  nombre_autor: string;
  prestamos_pendientes: number;
}

// DTOs para CRUD de Autores
export interface CreateAutorDTO {
  nombre_autor: string;
  id_pais: number;
}

export interface UpdateAutorDTO {
  nombre_autor?: string;
  id_pais?: number;
}

export interface AutorCompleto {
  id_autor: number;
  nombre_autor: string;
  id_pais: number;
  nombre_pais: string;
}

// DTOs para CRUD de Géneros
export interface CreateGeneroDTO {
  nombre_genero: string;
}

export interface UpdateGeneroDTO {
  nombre_genero?: string;
}

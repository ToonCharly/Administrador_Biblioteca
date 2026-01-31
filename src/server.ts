import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { config } from './config/config';
import routes from './routes';

class Server {
  private app: Application;
  private port: number | string;

  constructor() {
    this.app = express();
    this.port = config.port;
    this.middlewares();
    this.routes();
  }

  private middlewares(): void {
    // CORS
    this.app.use(cors());
    
    // Lectura del body con límite de tamaño
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Configurar headers para UTF-8 y seguridad
    this.app.use((req, res, next) => {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader('X-XSS-Protection', '1; mode=block');
      next();
    });

    // Logger de peticiones
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      const timestamp = new Date().toISOString();
      console.log(`[${timestamp}] ${req.method} ${req.path}`);
      next();
    });
  }

  private routes(): void {
    // Health check
    this.app.get('/health', (req: Request, res: Response) => {
      res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
      });
    });

    // Ruta de prueba
    this.app.get('/', (req: Request, res: Response) => {
      res.json({
        message: 'API Biblioteca - Backend funcionando correctamente',
        version: '2.0.0',
        documentation: '/api-docs',
        endpoints: {
          usuarios: {
            morosos_5_10_semanas: '/api/usuarios/morosos/5-10-semanas',
            morosos_mas_10_semanas: '/api/usuarios/morosos/mas-10-semanas',
            crud: {
              crear: 'POST /api/usuarios',
              listar: 'GET /api/usuarios',
              obtener: 'GET /api/usuarios/:id',
              actualizar: 'PUT /api/usuarios/:id',
              eliminar: 'DELETE /api/usuarios/:id'
            }
          },
          libros: {
            mas_prestados: '/api/libros/mas-prestados',
            menos_prestados: '/api/libros/menos-prestados',
            estadisticas_semestre: '/api/libros/estadisticas-semestre',
            genero_mas_solicitado: '/api/libros/genero-mas-solicitado',
            aleatorios: '/api/libros/aleatorios',
            buscar: '/api/libros/buscar?q=termino',
            crud: {
              crear: 'POST /api/libros',
              listar: 'GET /api/libros',
              obtener: 'GET /api/libros/:id',
              actualizar: 'PUT /api/libros/:id',
              eliminar: 'DELETE /api/libros/:id'
            }
          },
          autores: {
            pais_mas_autores: '/api/autores/pais-mas-autores',
            paises_publicaciones: '/api/autores/paises-publicaciones',
            crud: {
              crear: 'POST /api/autores',
              listar: 'GET /api/autores',
              obtener: 'GET /api/autores/:id',
              actualizar: 'PUT /api/autores/:id',
              eliminar: 'DELETE /api/autores/:id'
            }
          },
          generos: {
            crud: {
              crear: 'POST /api/generos',
              listar: 'GET /api/generos',
              obtener: 'GET /api/generos/:id',
              actualizar: 'PUT /api/generos/:id',
              eliminar: 'DELETE /api/generos/:id'
            }
          },
          prestamos: {
            crear: 'POST /api/prestamos',
            devolver: 'PUT /api/prestamos/:id/devolver',
            activos: 'GET /api/prestamos/activos',
            historial_usuario: 'GET /api/prestamos/usuario/:id'
          },
          estadisticas: {
            dashboard: 'GET /api/estadisticas/dashboard',
            prestamos_por_mes: 'GET /api/estadisticas/prestamos-por-mes',
            top_usuarios: 'GET /api/estadisticas/top-usuarios',
            disponibilidad: 'GET /api/estadisticas/disponibilidad'
          },
          notificaciones: {
            proximos_vencer: 'GET /api/notificaciones/proximos-vencer',
            libros_agotados: 'GET /api/notificaciones/libros-agotados'
          }
        }
      });
    });

    // Rutas de la API
    this.app.use('/api', routes);

    // Ruta 404
    this.app.use((req: Request, res: Response) => {
      res.status(404).json({
        success: false,
        message: 'Ruta no encontrada',
        path: req.path
      });
    });

    // Manejador global de errores
    this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
      console.error('❌ Error:', err);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Error desconocido'
      });
    });
  }

  public listen(): void {
    this.app.listen(this.port, () => {
      console.log('═══════════════════════════════════════');
      console.log('🚀 Servidor corriendo en puerto', this.port);
      console.log('📚 API Biblioteca Backend');
      console.log('🌐 URL: http://localhost:' + this.port);
      console.log('🏥 Health: http://localhost:' + this.port + '/health');
      console.log('📝 Ambiente:', process.env.NODE_ENV || 'development');
      console.log('═══════════════════════════════════════');
    });
  }

  public getApp(): Application {
    return this.app;
  }
}

export default Server;

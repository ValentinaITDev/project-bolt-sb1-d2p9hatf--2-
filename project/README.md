# Altius Academy - Plataforma Educativa de Refuerzo Académico

## 🎯 Descripción
Altius Academy es una plataforma educativa completa diseñada específicamente para el refuerzo académico de estudiantes de primaria. La aplicación facilita la gestión de tareas interactivas, seguimiento del progreso académico y comunicación entre todos los actores del proceso educativo.

## 🚀 Tecnologías

### Frontend
- **React 18** con TypeScript
- **Vite** como bundler
- **Tailwind CSS** para estilos
- **Shadcn/UI** para componentes
- **React Router** para navegación
- **Zustand** para manejo de estado global
- **Axios** para peticiones HTTP
- **React Hook Form** para formularios
- **Chart.js** para gráficos

### Backend
- **Java Spring Boot 3.2.1**
- **Spring Security** con JWT
- **MySQL** para datos relacionales
- **MongoDB** para actividades interactivas
- **Swagger** para documentación de API
- **Maven** como gestor de dependencias

## 👥 Roles y Funcionalidades

### 🎓 Estudiante
- Dashboard personalizado con progreso académico
- Resolución de tareas interactivas (quiz, completar espacios)
- Visualización de notas y mejoras
- Calendario de entregas y evaluaciones
- Subida de archivos para tareas

### 👨‍🏫 Profesor  
- Creación de tareas tipo cuestionario
- Asignación de tareas por curso y materia
- Seguimiento del estado de entregas
- Calificación automática para preguntas cerradas
- Gestión de materiales educativos

### 📊 Coordinador
- Dashboard con estadísticas institucionales
- Reportes de rendimiento por grado y materia
- Seguimiento de profesores y sus actividades
- Exportación de reportes

### 👨‍👩‍👧‍👦 Padre de Familia
- Seguimiento del progreso de sus hijos
- Visualización de notas y mejoras
- Comunicación con profesores
- Calendario de eventos académicos

### 🏛️ Secretaría de Educación
- Dashboard global con todas las instituciones
- Estadísticas generales del programa
- Comparativas de mejora académica
- Reportes ejecutivos

### ⚙️ Administrador
- Gestión completa de usuarios y roles
- Administración de instituciones
- Configuración del sistema
- Monitoreo y mantenimiento

## 🏗️ Estructura del Proyecto

```
altius-academy/
├── frontend/                    # Aplicación React
│   ├── src/
│   │   ├── components/         # Componentes reutilizables
│   │   ├── pages/             # Páginas principales
│   │   ├── stores/            # Estado global (Zustand)
│   │   ├── services/          # Servicios y API
│   │   ├── hooks/             # Custom hooks
│   │   ├── types/             # Definiciones de tipos
│   │   └── lib/               # Utilidades
│   ├── public/                # Archivos estáticos
│   ├── package.json
│   └── vite.config.ts
├── backend/                    # API Spring Boot
│   ├── src/main/java/com/altiusacademy/
│   │   ├── controller/        # Controladores REST
│   │   ├── service/           # Lógica de negocio
│   │   ├── repository/        # Acceso a datos
│   │   ├── model/             # Entidades y DTOs
│   │   ├── security/          # Configuración de seguridad
│   │   └── config/            # Configuraciones
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql
│   └── pom.xml
└── README.md
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- Java 17+
- MySQL 8.0+
- MongoDB 5.0+ (opcional para actividades avanzadas)
- Maven 3.8+

### Frontend Setup
```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build
```

### Backend Setup
```bash
# Navegar al directorio backend
cd backend

# Configurar base de datos en application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/altius_academy
spring.datasource.username=your_username
spring.datasource.password=your_password

# Ejecutar aplicación
./mvnw spring-boot:run
# o en Windows
mvnw.cmd spring-boot:run
```

## 🔧 Variables de Entorno

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=Altius Academy
```

### Backend (application.properties)
```properties
# Database MySQL
spring.datasource.url=jdbc:mysql://localhost:3306/altius_academy
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:password}

# JWT
jwt.secret=${JWT_SECRET:altiusAcademySecretKey2025VerySecureKey}
jwt.expiration=86400000

# CORS
cors.allowed-origins=http://localhost:5173
```

## 📡 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registro de usuario

### Usuarios
- `GET /api/users/profile` - Perfil del usuario
- `PUT /api/users/profile` - Actualizar perfil
- `GET /api/admin/users` - Listar usuarios (Admin)

### Materias
- `GET /api/subjects` - Listar materias
- `POST /api/subjects` - Crear materia
- `PUT /api/subjects/{id}` - Actualizar materia

### Tareas
- `GET /api/tasks` - Listar tareas
- `POST /api/tasks` - Crear tarea
- `POST /api/tasks/{id}/submit` - Entregar tarea

## 🎨 Funcionalidades Destacadas

### ✨ Actividades Interactivas
- Cuestionarios de opción múltiple
- Preguntas de verdadero/falso
- Ejercicios de completar espacios
- Calificación automática
- Retroalimentación inmediata

### 📈 Seguimiento de Progreso
- Comparativas antes/después del refuerzo
- Gráficos de mejora por materia
- Métricas de rendimiento institucional
- Reportes exportables

### 🔐 Sistema de Roles
- Autenticación JWT segura
- Rutas protegidas por rol
- Permisos granulares
- Gestión de sesiones

### 📱 Diseño Responsivo
- Optimizado para tablets educativas
- Interfaz adaptada a estudiantes de primaria
- Navegación intuitiva
- Componentes accesibles

## 🧪 Testing

### Frontend
```bash
# Ejecutar tests unitarios
npm run test

# Coverage
npm run test:coverage
```

### Backend
```bash
# Tests unitarios
./mvnw test

# Tests de integración
./mvnw verify
```

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
# Build
npm run build

# Deploy to static hosting
npm run deploy
```

### Backend (Docker)
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/altius-academy-backend.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

## 📚 Documentación

- **API Documentation**: http://localhost:8080/swagger-ui.html
- **Frontend Storybook**: http://localhost:6006 (si está configurado)

## 🤝 Contribución

1. Fork el proyecto
2. Crear branch para feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Abrir Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 👨‍💻 Equipo de Desarrollo

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Java Spring Boot + Spring Security
- **Base de Datos**: MySQL + MongoDB
- **Deploy**: Docker + CI/CD

## 📞 Soporte

Para soporte técnico o consultas:
- Email: soporte@altiusacademy.edu.co
- Issues: GitHub Issues

---

**Altius Academy** - Elevando el nivel académico a través de la tecnología educativa 🚀
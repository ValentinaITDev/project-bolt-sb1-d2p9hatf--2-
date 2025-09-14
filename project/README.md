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

### Backend (Estructura sugerida)
- **Java Spring Boot 3.x**
- **Spring Security** con JWT
- **MySQL** para datos relacionales
- **MongoDB** para actividades interactivas
- **Swagger** para documentación de API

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

## 🏗️ Arquitectura del Proyecto

### Frontend Structure
```
src/
├── components/           # Componentes reutilizables
│   ├── ui/              # Componentes base (Button, Card, etc.)
│   ├── Layout.tsx       # Layout principal
│   ├── ProtectedRoute.tsx
│   └── LoadingSpinner.tsx
├── pages/               # Páginas principales
│   ├── dashboards/      # Dashboards por rol
│   ├── Home.tsx
│   ├── Login.tsx
│   └── Dashboard.tsx
├── stores/              # Estado global (Zustand)
│   └── authStore.ts
├── services/            # Servicios y API
│   └── api.ts
├── hooks/               # Custom hooks
│   └── useFormValidation.ts
├── types/               # Definiciones de tipos
│   └── index.ts
└── lib/                 # Utilidades
    └── utils.ts
```

### Backend Structure (Sugerida)
```
backend/
src/main/java/com/altiusacademy/
├── controller/          # Controladores REST
├── service/            # Lógica de negocio
├── repository/         # Acceso a datos
├── model/              # Entidades y DTOs
├── security/           # Configuración de seguridad
└── config/             # Configuraciones
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- Java 17+
- MySQL 8.0+
- MongoDB 5.0+

### Frontend Setup
```bash
# Clonar el repositorio
git clone <repository-url>
cd altius-academy-frontend

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build
```

### Backend Setup (Estructura sugerida)
```bash
# Navegar al directorio backend
cd altius-academy-backend

# Configurar application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/altius_academy
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.data.mongodb.uri=mongodb://localhost:27017/altius_academy_activities

# Ejecutar aplicación
./mvnw spring-boot:run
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
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# MongoDB
spring.data.mongodb.uri=mongodb://localhost:27017/altius_academy_activities

# JWT
jwt.secret=${JWT_SECRET}
jwt.expiration=86400000

# CORS
cors.allowed-origins=http://localhost:5173
```

## 📡 API Endpoints (Estructura sugerida)

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/refresh` - Renovar token

### Usuarios
- `GET /api/users/profile` - Perfil del usuario
- `PUT /api/users/profile` - Actualizar perfil
- `GET /api/users/role/{role}` - Usuarios por rol

### Materias
- `GET /api/materias` - Listar materias
- `POST /api/materias` - Crear materia
- `PUT /api/materias/{id}` - Actualizar materia
- `DELETE /api/materias/{id}` - Eliminar materia

### Tareas
- `GET /api/tareas` - Listar tareas
- `POST /api/tareas` - Crear tarea
- `POST /api/tareas/{id}/submit` - Entregar tarea
- `PUT /api/tareas/submissions/{id}/grade` - Calificar

### Notas
- `GET /api/notas/student/{id}` - Notas por estudiante
- `GET /api/notas/subject/{id}` - Notas por materia
- `GET /api/notas/student/{id}/comparative` - Comparativa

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
- Documentación: [docs.altiusacademy.edu.co]
- Issues: GitHub Issues

---

**Altius Academy** - Elevando el nivel académico a través de la tecnología educativa 🚀
# Admin Dashboard - Portfolio FL

Sistema de autenticación y gestión de contenido para el portfolio de Florencia Lopez.

## Características

- Autenticación segura con JWT
- Gestión completa de contenido:
  - **Hero Section**: Editar saludo, título, descripción y redes sociales
  - **Proyectos**: Crear, editar y eliminar proyectos con todas sus propiedades
  - **Experiencia**: Gestionar timeline de experiencia profesional
  - **Frases**: Administrar testimonios y frases destacadas
  - **Configuración**: Editar información general del sitio

## Instalación

### 1. Instalar MongoDB

Si no tienes MongoDB instalado localmente:

```bash
# macOS (con Homebrew)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Ubuntu/Debian
sudo apt-get install mongodb

# Windows
# Descargar desde https://www.mongodb.com/try/download/community
```

### 2. Configurar Variables de Entorno

Ya existe un archivo `.env.local` con la configuración por defecto:

```env
MONGODB_URI=mongodb://localhost:27017/portfoliofl
JWT_SECRET=dev-secret-key-change-in-production-12345
NODE_ENV=development
```

**IMPORTANTE para Producción**: Cambia `JWT_SECRET` por un string aleatorio seguro.

### 3. Inicializar Base de Datos

Ejecuta el script de seed para crear el usuario admin:

```bash
npm run seed
```

Esto creará el usuario admin con las siguientes credenciales:
- **Username**: `florencia`
- **Password**: `admin123`

⚠️ **IMPORTANTE**: Cambia la contraseña después del primer login!

### 4. Iniciar el Servidor

```bash
npm run dev
```

## Uso

### Acceder al Dashboard

1. Ve a `http://localhost:3000/admin/login`
2. Inicia sesión con las credenciales:
   - Username: `florencia`
   - Password: `admin123`
3. Serás redirigido al dashboard principal

### Gestionar Contenido

#### Hero & Social

- Editar texto del hero (saludo, título, subtítulo, descripción)
- Agregar/editar/eliminar redes sociales
- Configurar URL del CV

#### Proyectos

- Ver lista de todos los proyectos
- Crear nuevo proyecto con:
  - Título, descripción, categoría
  - Thumbnail e imágenes
  - Links (Figma, sitio live, GitHub)
  - Tags y orden de visualización
  - Marcar como destacado
  - Agregar README en Markdown
- Editar proyectos existentes
- Eliminar proyectos

#### Experiencia Profesional

- Crear entradas de experiencia laboral
- Especificar empresa, puesto, ubicación
- Definir período (fecha inicio/fin o "actual")
- Agregar descripción y logros
- Asignar tags y orden

#### Frases y Testimonios

- Agregar frases o testimonios
- Incluir autor, rol y empresa
- Activar/desactivar frases
- Ordenar por prioridad

#### Configuración General

- Nombre y descripción del sitio
- Email y teléfono de contacto
- Texto del footer y copyright
- Logo y favicon

### Cerrar Sesión

Haz clic en "Cerrar Sesión" en la esquina superior derecha del dashboard.

## API Endpoints

### Autenticación

- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/me` - Verificar sesión actual

### Contenido (requieren autenticación)

- `GET/PUT /api/content/hero` - Hero section
- `GET/POST /api/content/projects` - Lista de proyectos
- `GET/PUT/DELETE /api/content/projects/[id]` - Proyecto individual
- `GET/POST /api/content/career` - Experiencia profesional
- `GET/PUT/DELETE /api/content/career/[id]` - Experiencia individual
- `GET/POST /api/content/phrases` - Frases
- `GET/PUT/DELETE /api/content/phrases/[id]` - Frase individual
- `GET/PUT /api/content/settings` - Configuración general

## Estructura de Archivos

```
src/
├── models/              # Modelos de Mongoose
│   ├── Admin.ts
│   ├── Hero.ts
│   ├── Project.ts
│   ├── Career.ts
│   ├── Phrase.ts
│   └── Settings.ts
├── lib/                 # Utilidades
│   ├── db.ts           # Conexión a MongoDB
│   └── auth.ts         # Helpers de JWT
├── middleware/
│   └── auth.ts         # Middleware de autenticación
├── pages/
│   ├── admin/
│   │   ├── login.tsx   # Página de login
│   │   └── index.tsx   # Dashboard principal
│   └── api/
│       ├── auth/       # Endpoints de auth
│       └── content/    # Endpoints de contenido
└── components/
    └── admin/          # Componentes del dashboard
        ├── HeroEditor.tsx
        ├── ProjectsEditor.tsx
        ├── CareerEditor.tsx
        ├── PhrasesEditor.tsx
        └── SettingsEditor.tsx
```

## Seguridad

- Las contraseñas se hashean con bcrypt
- Los tokens JWT se almacenan en cookies httpOnly
- Todos los endpoints de contenido requieren autenticación
- Las cookies son secure en producción

## Deploy a Producción

### Variables de Entorno

Configura estas variables en tu plataforma de hosting (Vercel, etc.):

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=un-string-aleatorio-muy-seguro-y-largo
NODE_ENV=production
```

### MongoDB Atlas (Recomendado para producción)

1. Crea una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crea un cluster gratuito
3. Obtén la connection string
4. Configúrala en `MONGODB_URI`

### Después del Deploy

1. Ejecuta el seed en producción (una sola vez):
   - Puedes usar el terminal de tu hosting
   - O crear un endpoint temporal para ejecutar el seed
2. Cambia la contraseña del admin inmediatamente
3. Elimina o desactiva cualquier endpoint de seed público

## Troubleshooting

### Error: No se puede conectar a MongoDB

- Verifica que MongoDB esté corriendo: `brew services list` (macOS)
- Revisa la URI en `.env.local`
- Asegúrate de tener permisos en la carpeta de datos de MongoDB

### Error: Token inválido

- Las cookies expiran después de 7 días
- Cierra sesión y vuelve a iniciar

### Error: No se guardan los cambios

- Verifica que estés autenticado
- Revisa la consola del navegador para errores
- Asegúrate de que MongoDB esté corriendo

## Próximos Pasos

- [ ] Cambiar contraseña del admin
- [ ] Agregar tu contenido real (proyectos, experiencia, etc.)
- [ ] Personalizar los textos del hero
- [ ] Configurar tus redes sociales
- [ ] Ajustar la configuración general

## Soporte

Para cualquier problema o pregunta, contacta al desarrollador.

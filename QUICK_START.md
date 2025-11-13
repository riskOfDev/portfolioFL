# Inicio Rápido - Admin Dashboard

## 1. Instalar MongoDB (si no lo tienes)

```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Ubuntu/Debian
sudo apt-get install mongodb

# Windows - Descargar desde:
# https://www.mongodb.com/try/download/community
```

## 2. Crear Usuario Admin

```bash
npm run seed
```

Esto crea el usuario:
- **Username**: `florencia`
- **Password**: `admin123`

## 3. Iniciar el Servidor

```bash
npm run dev
```

## 4. Acceder al Dashboard

Abre tu navegador en:
```
http://localhost:3000/admin/login
```

Inicia sesión con:
- Username: `florencia`
- Password: `admin123`

## 5. Lo que puedes gestionar

Una vez dentro, puedes editar:

- **Hero & Social** - Texto principal y redes sociales
- **Proyectos** - Crear, editar y eliminar proyectos
- **Experiencia** - Tu timeline profesional
- **Frases** - Testimonios y frases destacadas
- **Configuración** - Info general del sitio

## Notas Importantes

- Cambia la contraseña después del primer login
- MongoDB debe estar corriendo para que funcione
- Los cambios se guardan en la base de datos
- Lee `ADMIN_README.md` para documentación completa

## Troubleshooting

**Error de conexión a MongoDB**
```bash
# Verifica que esté corriendo
brew services list  # macOS
sudo service mongodb status  # Linux
```

**Olvidé la contraseña**
```bash
# Vuelve a ejecutar el seed
npm run seed
```

## Producción

Cuando quieras hacer deploy a producción:

1. Crea una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Obtén tu connection string
3. Configura las variables de entorno en Vercel:
   ```
   MONGODB_URI=tu-mongo-atlas-uri
   JWT_SECRET=un-secreto-muy-seguro-y-aleatorio
   NODE_ENV=production
   ```

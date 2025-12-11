# Back_Frankk

Backend API RESTful construido con Node.js y arquitectura MVC.

## 📋 Descripción

Back_Frankk es una API backend robusta desarrollada con Node.js, siguiendo los principios de arquitectura MVC (Model-View-Controller) para garantizar un código mantenible, escalable y bien estructurado.

## 🚀 Tecnologías

- **Node.js** - Entorno de ejecución para JavaScript
- **Express.js** - Framework web para Node.js
- **MySQL** - Sistema de gestión de bases de datos relacionales
- **JavaScript** - Lenguaje de programación principal
- **JWT** - Autenticación basada en tokens (si aplica)

## 📦 Instalación

### Prerrequisitos

Asegúrate de tener instalado:
- Node.js (versión 14 o superior)
- npm o yarn
- MySQL Server
- Git

### Pasos de instalación

1. Clona el repositorio:
```bash
git clone https://github.com/3scanor5069/Back_Frankk.git
```

2. Navega al directorio del proyecto:
```bash
cd Back_Frankk
```

3. Instala las dependencias:
```bash
npm install
```
o
```bash
yarn install
```

4. Configura las variables de entorno:
   - Copia el archivo `.env` de ejemplo o crea uno nuevo
   - Configura tus credenciales de base de datos y otras variables necesarias

```env
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=frank_furt
PORT=3000
JWT_SECRET=tu_secreto_jwt
```

5. Importa la base de datos:
```bash
mysql -u tu_usuario -p frank_furt < frank_furt\ (1).sql
```

## 🔧 Uso

### Modo desarrollo

Para iniciar el servidor en modo desarrollo:

```bash
npm start
```
o
```bash
npm run dev
```

El servidor se ejecutará en `http://localhost:3000` (o el puerto configurado en tu archivo `.env`).

### Modo producción

```bash
npm run start:prod
```

## 📁 Estructura del Proyecto

```
Back_Frankk/
├── config/           # Configuraciones de la aplicación
│   └── database.js   # Configuración de la base de datos
├── controllers/      # Controladores (lógica de negocio)
├── middleware/       # Middlewares personalizados
├── models/           # Modelos de datos
├── routes/           # Definición de rutas de la API
├── services/         # Servicios y lógica de negocio adicional
├── .env              # Variables de entorno (no incluir en git)
├── frank_furt (1).sql # Esquema de la base de datos
├── package.json      # Dependencias y scripts del proyecto
└── server.js         # Punto de entrada de la aplicación
```

## 🛣️ Arquitectura

El proyecto sigue el patrón **MVC (Model-View-Controller)**:

- **Models**: Definen la estructura de los datos y la interacción con la base de datos
- **Controllers**: Contienen la lógica de negocio y procesan las peticiones
- **Routes**: Definen los endpoints de la API y los mapean a los controladores
- **Middleware**: Funciones que se ejecutan antes de llegar a los controladores (autenticación, validación, etc.)
- **Services**: Lógica de negocio reutilizable y operaciones complejas
- **Config**: Configuraciones centralizadas de la aplicación

## 🔌 API Endpoints

La documentación de los endpoints estará disponible una vez que el servidor esté en funcionamiento.

Endpoints principales (ejemplos):
```
GET    /api/...       - Obtener recursos
POST   /api/...       - Crear recurso
PUT    /api/...       - Actualizar recurso
DELETE /api/...       - Eliminar recurso
```

## 🗄️ Base de Datos

El proyecto utiliza MySQL como sistema de gestión de base de datos. El esquema completo se encuentra en el archivo `frank_furt (1).sql`.

Para restaurar la base de datos:
```bash
mysql -u usuario -p frank_furt < frank_furt\ (1).sql
```

## 🔐 Seguridad

- Variables de entorno para información sensible
- Middleware de autenticación y autorización
- Validación de datos de entrada
- Protección contra inyección SQL
- CORS configurado

## 🧪 Testing

```bash
npm test
```

## 📝 Variables de Entorno

Asegúrate de configurar las siguientes variables en tu archivo `.env`:

```env
# Base de datos
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=frank_furt
DB_PORT=3306

# Servidor
PORT=3000
NODE_ENV=development

# JWT (si aplica)
JWT_SECRET=tu_secreto_super_seguro
JWT_EXPIRE=7d

# CORS (opcional)
CORS_ORIGIN=http://localhost:3001
```

## 🚀 Despliegue

### Usando Node.js

```bash
npm run start:prod
```

### Usando PM2

```bash
pm2 start server.js --name back-frankk
pm2 save
pm2 startup
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz un Fork del proyecto
2. Crea una rama para tu característica (`git checkout -b feature/NuevaCaracteristica`)
3. Haz commit de tus cambios (`git commit -m 'Añade nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la licencia MIT - ver el archivo LICENSE para más detalles.

## 👤 Autor

**3scanor5069**

- GitHub: [@3scanor5069](https://github.com/3scanor5069)

## 🔗 Enlaces Relacionados

- [Frontend Repository](https://github.com/3scanor5069/Front_Frankk) - Repositorio del frontend

## 📞 Contacto

Si tienes alguna pregunta o sugerencia, no dudes en abrir un issue en el repositorio.

## 🐛 Reporte de Bugs

Para reportar bugs, por favor abre un issue en GitHub con:
- Descripción detallada del problema
- Pasos para reproducir el error
- Comportamiento esperado vs comportamiento actual
- Screenshots (si aplica)

---

⭐️ Si este proyecto te fue útil, considera darle una estrella en GitHub!

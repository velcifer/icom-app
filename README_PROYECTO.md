# 📦 Aplicación de Reportes Node.js + MySQL

Sistema web para gestión de links/reportes con autenticación, roles de usuario y categorías.

## 🚀 Características

- ✅ Autenticación de usuarios (Login/Registro)
- ✅ Sistema de roles y perfiles
- ✅ Gestión de links/reportes con categorías
- ✅ Dashboard interactivo
- ✅ Sesiones persistentes en MySQL
- ✅ **Encriptación de credenciales sensibles** (AES-256-CBC)
- ✅ Compatible con cPanel
- ✅ Responsive design

## 📋 Requisitos

- Node.js v14 o superior
- MySQL 5.7 o superior
- cPanel con soporte para Node.js (para producción)

## 🛠️ Tecnologías

- **Backend**: Node.js + Express
- **Base de datos**: MySQL (AWS RDS)
- **Template engine**: Handlebars
- **Autenticación**: Passport.js
- **Sesiones**: express-session + MySQL store
- **Seguridad**: AES-256-CBC encryption

## 📁 Estructura del proyecto

```
nodejs-mysql-links-master/
├── src/
│   ├── controllers/        # Controladores de rutas
│   ├── routes/            # Definición de rutas
│   ├── views/             # Plantillas Handlebars
│   ├── lib/               # Librerías y helpers
│   │   └── crypto-helper.js  # Encriptación/desencriptación
│   ├── middlewares/       # Middlewares personalizados
│   ├── public/            # Archivos estáticos (CSS, imágenes)
│   ├── schemas/           # Validaciones con Zod
│   ├── config.js          # Configuración (con desencriptación)
│   ├── database.js        # Pool de conexiones MySQL
│   └── index.js           # Punto de entrada
├── database/
│   └── db.sql             # Schema de la base de datos
├── package.json
└── [Archivos de documentación]
```

## 🚀 Instalación Local

### 1. Clonar el repositorio

```bash
git clone [tu-repo]
cd nodejs-mysql-links-master
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

**Opción A: Sin encriptación** (desarrollo local)

```bash
# Copiar el archivo de ejemplo
cp env.example .env

# Editar .env con tus credenciales
```

**Opción B: Con encriptación** (producción)

```bash
# Ejecutar el script de encriptación
node encriptar-credenciales.js

# Seguir las instrucciones en pantalla
```

### 4. Crear base de datos

```bash
# Conectar a MySQL
mysql -u root -p

# Ejecutar el schema
source database/db.sql
```

O desde phpMyAdmin: importar `database/db.sql`

### 5. Iniciar la aplicación

**Desarrollo:**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

La aplicación estará disponible en: `http://localhost:4002`

## 🔐 Seguridad de Credenciales

Este proyecto incluye un sistema de encriptación para proteger credenciales sensibles.

### Guías de seguridad:

- **`GUIA_RAPIDA_SEGURIDAD.txt`** - Inicio rápido (5 minutos)
- **`SEGURIDAD_CREDENCIALES.md`** - Guía completa y detallada

### Scripts de encriptación:

```bash
# Encriptar todas las credenciales
node encriptar-credenciales.js

# Encriptar un valor específico
node encriptar-valor-rapido.js

# Desencriptar para verificar
node desencriptar-valor.js

# Generar SECRET seguro
node generar-secret.js
```

## 🌐 Despliegue en cPanel

### Guías de despliegue:

1. **`LEEME_PRIMERO.txt`** - Índice de toda la documentación
2. **`INICIO_RAPIDO_CPANEL.txt`** - Guía rápida (5-10 minutos)
3. **`INSTRUCCIONES_CPANEL.md`** - Guía completa paso a paso
4. **`CHECKLIST_DESPLIEGUE.md`** - Lista de verificación
5. **`COMANDOS_UTILES_CPANEL.md`** - Referencia de comandos SSH

### Pasos rápidos:

```bash
# 1. Preparar archivos localmente
node verificar-antes-subir.js

# 2. Encriptar credenciales (opcional pero recomendado)
node encriptar-credenciales.js

# 3. Comprimir archivos necesarios
# Incluir: src/, package.json, package-lock.json, .env, .htaccess
# Excluir: node_modules/, .git/

# 4. Subir a cPanel y seguir INICIO_RAPIDO_CPANEL.txt
```

## 👤 Usuario por defecto

**Email:** `DEMO@gmail.com`  
**Password:** `123456`

⚠️ **Cambia estas credenciales después del primer login**

## 📊 Base de datos

### Tablas principales:

- **users** - Usuarios del sistema
- **links** - Links/reportes
- **Categorias** - Categorías de links
- **Roles** - Roles de usuario
- **Perfil** - Perfiles de usuario
- **Sessions** - Sesiones de usuario
- **Clientes** - Información de clientes
- **asigreportes** - Asignación de reportes

## 🔧 Scripts disponibles

```json
{
  "dev": "nodemon con debug de sesiones",
  "start": "Iniciar en producción"
}
```

## 🛡️ Seguridad implementada

- ✅ Contraseñas hasheadas con bcrypt
- ✅ Sesiones seguras con express-session
- ✅ Validación de datos con Zod
- ✅ Protección de rutas con middlewares
- ✅ Validación de roles
- ✅ **Encriptación AES-256-CBC para credenciales**
- ✅ HTTPS listo (con certificado SSL)

## 📝 Variables de entorno

### Sin encriptación:

```env
PORT=4002
DATABASE_HOST=tu-host
DATABASE_USER=tu-usuario
DATABASE_PASSWORD=tu-password
DATABASE_NAME=linksdb
DATABASE_PORT=3306
SECRET=tu-secret-key
```

### Con encriptación:

```env
ENCRYPTION_ENABLED=true
MASTER_PASSWORD=[configurar en cPanel, NO en archivo]
PORT=4002
DATABASE_HOST=[valor encriptado]
DATABASE_USER=[valor encriptado]
DATABASE_PASSWORD=[valor encriptado]
DATABASE_NAME=[valor encriptado]
SECRET=[valor encriptado]
DATABASE_PORT=3306
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

ISC

## 🆘 Soporte

- Para problemas de despliegue: lee `INSTRUCCIONES_CPANEL.md`
- Para seguridad: lee `SEGURIDAD_CREDENCIALES.md`
- Para comandos SSH: consulta `COMANDOS_UTILES_CPANEL.md`

## 📞 Contacto

[Tu información de contacto]

---

**Versión:** 1.0.2  
**Última actualización:** Octubre 2025




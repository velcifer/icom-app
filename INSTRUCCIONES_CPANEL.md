# 📋 GUÍA COMPLETA DE DESPLIEGUE EN CPANEL

## 🎯 REQUISITOS PREVIOS
- Acceso a cPanel con Node.js habilitado
- Base de datos MySQL ya configurada (✅ Ya la tienes)
- Acceso SSH (opcional pero recomendado)
- Node.js v14 o superior instalado en cPanel

---

## 📦 PASO 1: PREPARAR ARCHIVOS LOCALMENTE

### 1.1 Crear archivo de variables de entorno
Crea un archivo `.env` en la raíz del proyecto con esta configuración:

```env
PORT=4002
DATABASE_HOST=db-instancia-icom.cd6kcym6upni.us-east-2.rds.amazonaws.com
DATABASE_USER=admin
DATABASE_PASSWORD=rooticom
DATABASE_NAME=linksdb
DATABASE_PORT=3306
SECRET=tu_clave_secreta_super_segura_aqui_cambiar
```

⚠️ **IMPORTANTE**: Cambia el valor de `SECRET` por una clave segura y única.

### 1.2 Verificar package.json
Asegúrate de que el archivo `package.json` tenga estos scripts:
```json
"scripts": {
  "start": "node src/index.js",
  "dev": "cross-env DEBUG=express-mysql-session* nodemon src/index.js"
}
```

---

## 🌐 PASO 2: SUBIR ARCHIVOS A CPANEL

### Opción A: Mediante File Manager de cPanel (Recomendado para principiantes)

1. **Comprimir el proyecto localmente**
   - En tu computadora, comprime estos archivos/carpetas en un archivo `.zip`:
     ```
     ✅ src/
     ✅ package.json
     ✅ package-lock.json
     ✅ .env (el que acabas de crear)
     ✅ .htaccess
     ❌ NO incluyas: node_modules/, .git/, docker-compose.yml, Dockerfile
     ```
   - Nombra el archivo: `nodejs-reportes-app.zip`

2. **Acceder a cPanel File Manager**
   - Ingresa a tu cPanel
   - Busca "File Manager" o "Administrador de archivos"
   - Navega a tu directorio (normalmente `public_html` o `home/tuusuario`)
   - Si quieres la app en un subdirectorio, crea una carpeta (ej: `nodejs-app`)

3. **Subir y extraer**
   - Click en "Upload" o "Subir"
   - Selecciona `nodejs-reportes-app.zip`
   - Espera a que termine la carga
   - Vuelve al File Manager
   - Selecciona el archivo `.zip`
   - Click en "Extract" o "Extraer"
   - Elimina el archivo `.zip` después de extraer

### Opción B: Mediante FTP/SFTP

1. **Usar FileZilla o similar**
   - Host: `ftp.tudominio.com` o IP de tu servidor
   - Usuario: tu usuario de cPanel
   - Contraseña: tu contraseña de cPanel
   - Puerto: 21 (FTP) o 22 (SFTP)

2. **Subir archivos**
   - Conecta al servidor
   - Navega a tu directorio destino
   - Sube todos los archivos EXCEPTO `node_modules/`
   - Estructura a subir:
     ```
     /tudominio.com/nodejs-app/
       ├── src/
       ├── package.json
       ├── package-lock.json
       ├── .env
       └── .htaccess
     ```

---

## 🔧 PASO 3: CONFIGURAR NODE.JS EN CPANEL

### 3.1 Acceder a Node.js App Manager

1. En cPanel, busca **"Setup Node.js App"** o **"Aplicación Node.js"**
2. Click en "Create Application" o "Crear Aplicación"

### 3.2 Configurar la aplicación

Llena los siguientes campos:

| Campo | Valor |
|-------|-------|
| **Node.js version** | Selecciona la última versión estable (mínimo v14) |
| **Application mode** | Production |
| **Application root** | Ruta donde subiste los archivos<br>Ejemplo: `nodejs-app` o `public_html/nodejs-app` |
| **Application URL** | Tu dominio o subdominio<br>Ejemplo: `tudominio.com` o `app.tudominio.com` |
| **Application startup file** | `src/index.js` |
| **Environment variables** | Deja vacío (usaremos .env) |

3. Click en **"Create"** o **"Crear"**

---

## 📱 PASO 4: INSTALAR DEPENDENCIAS VÍA SSH

### 4.1 Conectar por SSH

```bash
ssh tuusuario@tudominio.com
# o
ssh tuusuario@IP_del_servidor
```

Ingresa tu contraseña cuando te lo pida.

### 4.2 Navegar al directorio del proyecto

```bash
cd public_html/nodejs-app
# o la ruta donde subiste los archivos
```

### 4.3 Instalar dependencias

```bash
# Cargar el entorno de Node.js (el path te lo da cPanel en Setup Node.js App)
source /home/tuusuario/nodevenv/public_html/nodejs-app/14/bin/activate

# Instalar dependencias
npm install --production
```

⏱️ Este proceso puede tomar 2-5 minutos dependiendo de tu conexión.

---

## 🚀 PASO 5: INICIAR LA APLICACIÓN

### 5.1 Desde el Panel de cPanel

1. Regresa a **"Setup Node.js App"** en cPanel
2. Busca tu aplicación en la lista
3. Click en **"Start"** o **"Iniciar"**
4. Verifica que el estado cambie a **"Running"** o **"En ejecución"**

### 5.2 Verificar logs

En el mismo panel de Node.js App:
- Click en tu aplicación
- Busca el botón **"Show logs"** o **"Ver logs"**
- Deberías ver: `Server is in port 4002`

---

## ✅ PASO 6: VERIFICAR BASE DE DATOS

### 6.1 Asegúrate de que las tablas existan

1. En cPanel, abre **"phpMyAdmin"**
2. Selecciona tu base de datos `linksdb`
3. Verifica que existan estas tablas:
   - ✅ users
   - ✅ links
   - ✅ Perfil
   - ✅ Roles
   - ✅ Categorias
   - ✅ Sessions
   - ✅ Clientes
   - ✅ asigreportes

### 6.2 Si las tablas NO existen

Ejecuta el script SQL desde phpMyAdmin:
1. Click en la pestaña **"SQL"**
2. Copia y pega el contenido del archivo `database/db.sql`
3. Click en **"Go"** o **"Continuar"**

---

## 🌐 PASO 7: CONFIGURAR DOMINIO (Opcional)

### Opción 1: Usar en subdirectorio
Si tu app está en `public_html/nodejs-app`:
- Accede con: `https://tudominio.com/nodejs-app`

### Opción 2: Usar un subdominio
1. En cPanel, ve a **"Subdomains"** o **"Subdominios"**
2. Crea uno nuevo (ej: `app.tudominio.com`)
3. Configura el **Document Root** apuntando a tu carpeta de Node.js
4. En **"Setup Node.js App"**, actualiza el **Application URL** con tu subdominio

### Opción 3: Usar el dominio principal
1. Asegúrate de que el **Document Root** apunte a la carpeta correcta
2. Configura el `.htaccess` para redirigir al puerto de Node.js

---

## 🔍 PASO 8: PROBAR LA APLICACIÓN

1. **Abrir navegador**
   - Visita: `https://tudominio.com` o `https://app.tudominio.com`
   - Deberías ver la página de inicio de tu aplicación

2. **Probar login**
   - Usuario de prueba:
     - Email: `DEMO@gmail.com`
     - Password: `123456` (necesitarás cambiar esto después)

3. **Verificar funcionalidades**
   - ✅ Login/Logout
   - ✅ Crear links
   - ✅ Editar links
   - ✅ Dashboard

---

## 🔄 PASO 9: REINICIAR LA APLICACIÓN (Cuando hagas cambios)

### Desde cPanel:
1. Ve a **"Setup Node.js App"**
2. Click en **"Restart"** junto a tu aplicación

### Desde SSH:
```bash
cd ~/public_html/nodejs-app
source /home/tuusuario/nodevenv/public_html/nodejs-app/14/bin/activate
npm run restart
```

O usa el comando que cPanel te proporciona en el panel de Node.js App.

---

## 🐛 SOLUCIÓN DE PROBLEMAS COMUNES

### ❌ Error: "Cannot find module"
**Solución:**
```bash
cd ~/public_html/nodejs-app
source /home/tuusuario/nodevenv/public_html/nodejs-app/14/bin/activate
npm install
```

### ❌ Error: "ECONNREFUSED" (No conecta a la BD)
**Solución:**
1. Verifica el archivo `.env`
2. Asegúrate de que el host de la BD sea accesible desde tu servidor
3. Verifica credenciales en phpMyAdmin

### ❌ Error: "Port already in use"
**Solución:**
1. Cambia el puerto en `.env`
2. Actualiza el `.htaccess` con el nuevo puerto
3. Reinicia la aplicación

### ❌ La aplicación no inicia
**Solución:**
1. Revisa los logs en cPanel (Setup Node.js App > Show Logs)
2. Verifica que `src/index.js` sea el archivo correcto
3. Asegúrate de que todas las dependencias estén instaladas

### ❌ Error 500 o página en blanco
**Solución:**
1. Verifica el `.htaccess`
2. Revisa los permisos de archivos (deben ser 644 para archivos y 755 para carpetas)
3. Revisa error_log en cPanel

---

## 🔐 RECOMENDACIONES DE SEGURIDAD

### 1. Cambiar credenciales por defecto
```sql
-- Conecta a phpMyAdmin y ejecuta:
UPDATE users SET password = 'nueva_contraseña_hasheada' WHERE email = 'DEMO@gmail.com';
```

### 2. Cambiar SECRET en .env
Genera una clave segura:
```bash
# En tu terminal local:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Copia el resultado y actualiza `SECRET` en tu archivo `.env`

### 3. Configurar HTTPS
En cPanel:
1. Ve a **"SSL/TLS Status"**
2. Activa **"AutoSSL"** o instala un certificado Let's Encrypt

### 4. Proteger archivos sensibles
Asegúrate de que `.env` NO sea accesible públicamente:
```bash
# En .htaccess añade:
<Files .env>
    Order allow,deny
    Deny from all
</Files>
```

---

## 📊 MONITOREO Y MANTENIMIENTO

### Ver logs de la aplicación:
- **Desde cPanel**: Setup Node.js App > Show Logs
- **Desde SSH**: 
  ```bash
  cd ~/public_html/nodejs-app
  tail -f logs/app.log  # si configuraste logs
  ```

### Hacer backup regular:
1. **Base de datos**: Desde phpMyAdmin > Export
2. **Archivos**: Desde File Manager > Compress > Download

---

## 📞 CHECKLIST FINAL

- [ ] Archivos subidos a cPanel
- [ ] Archivo `.env` configurado correctamente
- [ ] Aplicación Node.js creada en cPanel
- [ ] Dependencias instaladas (`npm install`)
- [ ] Base de datos verificada y tablas creadas
- [ ] Aplicación iniciada y en estado "Running"
- [ ] Navegador muestra la página de inicio
- [ ] Login funciona correctamente
- [ ] SECRET cambiado en `.env`
- [ ] HTTPS configurado
- [ ] Backup inicial realizado

---

## 🎉 ¡LISTO!

Tu aplicación debería estar funcionando en:
- **URL**: https://tudominio.com
- **Puerto interno**: 4002
- **Base de datos**: Conectada a AWS RDS

Si tienes problemas, revisa la sección de **Solución de Problemas** o los logs de la aplicación.

---

## 📝 NOTAS ADICIONALES

- **Node.js en cPanel**: Algunos proveedores limitan los recursos. Verifica con tu hosting.
- **PM2**: Si tu hosting lo permite, considera usar PM2 para mejor gestión de procesos.
- **Monitoring**: Considera herramientas como New Relic o LogRocket para producción.

---

**Fecha de creación**: Octubre 2025  
**Versión de Node.js requerida**: v14 o superior  
**Base de datos**: MySQL 5.7 o superior

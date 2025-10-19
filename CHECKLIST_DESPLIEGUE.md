# ✅ CHECKLIST DE DESPLIEGUE EN CPANEL

Marca cada paso conforme lo completes:

---

## 🔧 PREPARACIÓN LOCAL (Antes de subir)

- [ ] **1. Verificar que el proyecto funciona localmente**
  - [ ] Ejecuta: `npm install`
  - [ ] Ejecuta: `npm run dev`
  - [ ] Verifica que funcione en `http://localhost:4002`

- [ ] **2. Crear archivo de variables de entorno**
  - [ ] Copia `env.example` y renómbralo a `.env`
  - [ ] Abre `.env` y verifica las credenciales de la BD
  - [ ] Cambia el valor de `SECRET` por algo aleatorio y seguro
  - [ ] Guarda el archivo `.env`

- [ ] **3. Ejecutar verificación pre-despliegue**
  - [ ] Ejecuta: `node verificar-antes-subir.js`
  - [ ] Corrige cualquier error que aparezca
  - [ ] Resuelve las advertencias importantes

- [ ] **4. Preparar archivos para subir**
  - [ ] Crea una carpeta temporal llamada `deploy`
  - [ ] Copia estos archivos/carpetas a `deploy`:
    - [ ] `src/` (toda la carpeta)
    - [ ] `package.json`
    - [ ] `package-lock.json`
    - [ ] `.env`
    - [ ] `.htaccess`
  - [ ] Comprime la carpeta `deploy` en `nodejs-reportes-app.zip`
  - [ ] Verifica que el .zip NO contenga `node_modules/`

---

## 🌐 SUBIR A CPANEL

- [ ] **5. Acceder a cPanel**
  - [ ] Abre tu navegador
  - [ ] Ve a: `https://tudominio.com:2083` o el URL de tu cPanel
  - [ ] Ingresa tu usuario y contraseña

- [ ] **6. Subir archivos mediante File Manager**
  - [ ] En cPanel, busca y abre "File Manager"
  - [ ] Navega a tu directorio destino (ej: `public_html`)
  - [ ] Crea una carpeta nueva llamada `nodejs-app` (o el nombre que prefieras)
  - [ ] Entra a la carpeta `nodejs-app`
  - [ ] Click en "Upload" (Subir)
  - [ ] Selecciona `nodejs-reportes-app.zip`
  - [ ] Espera a que termine la carga (puede tomar 1-2 minutos)
  - [ ] Vuelve al File Manager
  - [ ] Click derecho en `nodejs-reportes-app.zip` > "Extract" (Extraer)
  - [ ] Confirma la extracción
  - [ ] Elimina el archivo `.zip` después de extraer

---

## ⚙️ CONFIGURAR NODE.JS EN CPANEL

- [ ] **7. Crear aplicación Node.js**
  - [ ] En cPanel, busca "Setup Node.js App"
  - [ ] Click en "Create Application"
  - [ ] Llena el formulario:
    - [ ] **Node.js version**: Selecciona v14, v16 o v18
    - [ ] **Application mode**: Production
    - [ ] **Application root**: `nodejs-app` (o la ruta donde subiste)
    - [ ] **Application URL**: Tu dominio principal o subdominio
    - [ ] **Application startup file**: `src/index.js`
  - [ ] Click en "Create" (Crear)
  - [ ] Copia el comando de activación que aparece (lo necesitarás)

---

## 🔌 INSTALAR DEPENDENCIAS

- [ ] **8. Conectar por SSH**
  - [ ] Abre tu terminal o PuTTY
  - [ ] Ejecuta: `ssh tuusuario@tudominio.com`
  - [ ] Ingresa tu contraseña
  - [ ] Deberías ver el prompt del servidor

- [ ] **9. Navegar al directorio del proyecto**
  - [ ] Ejecuta: `cd public_html/nodejs-app` (o tu ruta)
  - [ ] Verifica que estés en el lugar correcto: `ls -la`
  - [ ] Deberías ver las carpetas `src/`, `package.json`, etc.

- [ ] **10. Activar entorno Node.js**
  - [ ] Pega el comando que copiaste en el paso 7
  - [ ] Ejemplo: `source /home/tuusuario/nodevenv/public_html/nodejs-app/14/bin/activate`
  - [ ] Verifica: `node --version` (debe mostrar la versión)

- [ ] **11. Instalar dependencias**
  - [ ] Ejecuta: `npm install --production`
  - [ ] Espera a que termine (2-5 minutos)
  - [ ] Verifica que se creó la carpeta `node_modules/`

---

## 🚀 INICIAR APLICACIÓN

- [ ] **12. Iniciar desde cPanel**
  - [ ] Vuelve a cPanel
  - [ ] Ve a "Setup Node.js App"
  - [ ] Busca tu aplicación en la lista
  - [ ] Click en "Start" o "Iniciar"
  - [ ] Espera unos segundos
  - [ ] Verifica que el estado sea "Running" (verde)

- [ ] **13. Verificar logs**
  - [ ] En la misma página, click en "Show logs" o "Ver logs"
  - [ ] Busca el mensaje: `Server is in port 4002`
  - [ ] Si hay errores en rojo, anótalos y revisa la sección de troubleshooting

---

## 🗄️ VERIFICAR BASE DE DATOS

- [ ] **14. Abrir phpMyAdmin**
  - [ ] En cPanel, busca "phpMyAdmin"
  - [ ] Click para abrir
  - [ ] En el panel izquierdo, busca `linksdb`

- [ ] **15. Verificar tablas**
  - [ ] Click en `linksdb`
  - [ ] Verifica que existan estas tablas:
    - [ ] `users`
    - [ ] `links`
    - [ ] `Perfil`
    - [ ] `Roles`
    - [ ] `Categorias`
    - [ ] `Sessions`
    - [ ] `Clientes`
    - [ ] `asigreportes`

- [ ] **16. Verificar datos iniciales**
  - [ ] Click en tabla `users`
  - [ ] Verifica que exista al menos 1 usuario
  - [ ] Click en tabla `Categorias`
  - [ ] Verifica que existan las 4 categorías por defecto

---

## 🌐 PROBAR LA APLICACIÓN

- [ ] **17. Abrir en el navegador**
  - [ ] Ve a: `https://tudominio.com`
  - [ ] Deberías ver la página de inicio
  - [ ] Si ves error 404 o 500, revisa troubleshooting

- [ ] **18. Probar inicio de sesión**
  - [ ] Click en "Iniciar Sesión" o "Login"
  - [ ] Usa estas credenciales:
    - Email: `DEMO@gmail.com`
    - Password: `123456`
  - [ ] Deberías poder entrar al dashboard

- [ ] **19. Probar funcionalidades básicas**
  - [ ] Intenta crear un nuevo link
  - [ ] Intenta editar un link existente
  - [ ] Verifica que las categorías se muestren
  - [ ] Intenta cerrar sesión y volver a entrar

---

## 🔐 CONFIGURACIÓN DE SEGURIDAD

- [ ] **20. Cambiar credenciales por defecto**
  - [ ] En phpMyAdmin, ve a tabla `users`
  - [ ] Cambia el email y password del usuario DEMO
  - [ ] O crea un nuevo usuario desde la aplicación

- [ ] **21. Verificar archivo .env**
  - [ ] Asegúrate de que `.env` tenga un SECRET único
  - [ ] Verifica que `.env` NO sea accesible públicamente

- [ ] **22. Configurar HTTPS**
  - [ ] En cPanel, busca "SSL/TLS Status"
  - [ ] Activa SSL para tu dominio
  - [ ] Fuerza HTTPS si es posible

---

## 📊 CONFIGURACIÓN ADICIONAL (Opcional)

- [ ] **23. Configurar dominio personalizado**
  - [ ] Si usas subdominio, créalo en cPanel
  - [ ] Actualiza la configuración en "Setup Node.js App"

- [ ] **24. Configurar backup automático**
  - [ ] En cPanel, configura "Backup Wizard"
  - [ ] Programa backups diarios de archivos y BD

- [ ] **25. Monitoreo**
  - [ ] Configura alertas de uptime (opcional)
  - [ ] Revisa logs regularmente

---

## ✅ VERIFICACIÓN FINAL

- [ ] La aplicación carga correctamente en el navegador
- [ ] El login funciona sin errores
- [ ] Puedes crear, editar y eliminar links
- [ ] Las sesiones persisten (no te deslogeas al recargar)
- [ ] No hay errores en los logs de Node.js
- [ ] HTTPS funciona correctamente
- [ ] Has cambiado las credenciales por defecto

---

## 🎉 ¡LISTO!

Si todos los checks están marcados, ¡tu aplicación está en producción!

### 📞 Contacto de Soporte

Si tienes problemas, revisa:
1. **INSTRUCCIONES_CPANEL.md** - Guía detallada
2. Sección "SOLUCIÓN DE PROBLEMAS COMUNES"
3. Los logs de la aplicación en cPanel

### 🔄 Hacer Cambios Futuros

Cuando necesites actualizar el código:
1. Haz los cambios localmente
2. Prueba que funcionen
3. Sube solo los archivos modificados vía FTP
4. En cPanel > Setup Node.js App > Click "Restart"

---

**Fecha de despliegue**: ___________________

**URL de producción**: ___________________

**Versión de Node.js**: ___________________

**Persona responsable**: ___________________


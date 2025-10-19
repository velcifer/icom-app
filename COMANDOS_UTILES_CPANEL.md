# 🛠️ COMANDOS ÚTILES PARA CPANEL VÍA SSH

## 🔌 Conexión SSH

```bash
# Conectar al servidor
ssh tuusuario@tudominio.com

# O con IP
ssh tuusuario@IP_del_servidor

# Con puerto específico
ssh -p 2222 tuusuario@tudominio.com
```

---

## 📂 Navegación y Archivos

```bash
# Ver ubicación actual
pwd

# Listar archivos
ls -la

# Ir al directorio de la app
cd public_html/nodejs-app

# Ir al home
cd ~

# Ir un nivel atrás
cd ..

# Crear carpeta
mkdir nombre_carpeta

# Eliminar archivo
rm archivo.txt

# Eliminar carpeta y su contenido
rm -rf nombre_carpeta

# Copiar archivo
cp origen.txt destino.txt

# Mover/renombrar archivo
mv archivo_viejo.txt archivo_nuevo.txt

# Ver contenido de archivo
cat archivo.txt

# Editar archivo (nano)
nano archivo.txt
# Guardar: Ctrl+O, Salir: Ctrl+X

# Ver últimas líneas de un archivo (útil para logs)
tail -f logs/app.log
```

---

## 🔧 Node.js y NPM

```bash
# Activar entorno Node.js (IMPORTANTE: usa tu ruta específica)
source /home/tuusuario/nodevenv/public_html/nodejs-app/14/bin/activate

# Ver versión de Node
node --version

# Ver versión de NPM
npm --version

# Instalar dependencias de producción
npm install --production

# Instalar todas las dependencias (incluyendo dev)
npm install

# Instalar un paquete específico
npm install nombre-paquete

# Actualizar dependencias
npm update

# Ver paquetes instalados
npm list --depth=0

# Limpiar caché de npm
npm cache clean --force

# Ver información del package.json
npm info

# Ejecutar script de package.json
npm run nombre-script
```

---

## 🗄️ Base de Datos MySQL

```bash
# Conectar a MySQL
mysql -h HOST -u USUARIO -p
# Luego ingresa la contraseña

# Conectar directamente a una BD
mysql -h HOST -u USUARIO -p NOMBRE_BD

# Ver bases de datos
mysql -h HOST -u USUARIO -p -e "SHOW DATABASES;"

# Exportar base de datos
mysqldump -h HOST -u USUARIO -p NOMBRE_BD > backup.sql

# Importar base de datos
mysql -h HOST -u USUARIO -p NOMBRE_BD < backup.sql

# Ver tablas de una BD
mysql -h HOST -u USUARIO -p -e "USE linksdb; SHOW TABLES;"

# Ejecutar query desde terminal
mysql -h HOST -u USUARIO -p -e "USE linksdb; SELECT * FROM users;"
```

### Ejemplo con tus credenciales:

```bash
mysql -h db-instancia-icom.cd6kcym6upni.us-east-2.rds.amazonaws.com -u admin -p linksdb
```

---

## 🚀 Gestión de la Aplicación Node.js

```bash
# Ver procesos de Node corriendo
ps aux | grep node

# Detener proceso específico
kill -9 PID_DEL_PROCESO

# Ver puertos en uso
netstat -tuln | grep :4002

# Ver espacio en disco
df -h

# Ver uso de memoria
free -m

# Ver procesos y uso de CPU
top
# Salir: presiona 'q'
```

---

## 📋 Gestión de Archivos .env

```bash
# Ver contenido (sin mostrar contraseñas completas)
cat .env | head -10

# Editar .env
nano .env

# Crear .env desde example
cp env.example .env

# Verificar permisos
ls -l .env

# Cambiar permisos (solo lectura para owner)
chmod 600 .env

# Ver variables de entorno cargadas
printenv | grep DATABASE
```

---

## 🔍 Logs y Debugging

```bash
# Ver logs en tiempo real (si tienes configurado logging)
tail -f logs/error.log

# Ver últimas 50 líneas de un log
tail -n 50 logs/app.log

# Buscar texto en logs
grep "ERROR" logs/app.log

# Ver logs de sistema
tail -f /var/log/messages

# Limpiar logs (cuidado!)
> logs/app.log
```

---

## 📦 Gestión de Archivos Comprimidos

```bash
# Comprimir carpeta en .tar.gz
tar -czf backup.tar.gz src/

# Descomprimir .tar.gz
tar -xzf archivo.tar.gz

# Comprimir en .zip
zip -r backup.zip src/

# Descomprimir .zip
unzip archivo.zip

# Ver contenido de .zip sin extraer
unzip -l archivo.zip
```

---

## 🔄 Actualizar la Aplicación

```bash
# 1. Navegar al directorio
cd public_html/nodejs-app

# 2. Hacer backup (opcional pero recomendado)
cp -r src/ src_backup/

# 3. Activar Node.js
source /home/tuusuario/nodevenv/public_html/nodejs-app/14/bin/activate

# 4. Si subiste archivos nuevos vía FTP, instalar nuevas dependencias
npm install --production

# 5. Reiniciar desde cPanel o usar el comando que cPanel te provee
# (Normalmente desde cPanel > Setup Node.js App > Restart)
```

---

## 🛡️ Seguridad y Permisos

```bash
# Ver permisos de archivos
ls -la

# Cambiar permisos de archivo
chmod 644 archivo.txt

# Cambiar permisos de carpeta
chmod 755 carpeta/

# Cambiar permisos recursivamente
chmod -R 755 src/

# Ver usuario actual
whoami

# Cambiar propietario (si tienes permisos)
chown usuario:grupo archivo.txt
```

**Permisos recomendados:**
- Archivos: `644` (rw-r--r--)
- Carpetas: `755` (rwxr-xr-x)
- .env: `600` (rw-------)

---

## 🔧 Troubleshooting Rápido

### La app no inicia:

```bash
# 1. Ver si hay procesos de Node corriendo
ps aux | grep node

# 2. Ver si el puerto está ocupado
netstat -tuln | grep :4002

# 3. Verificar que las dependencias estén instaladas
ls -la node_modules/ | wc -l

# 4. Probar iniciar manualmente
node src/index.js
# Ctrl+C para detener
```

### Error de conexión a BD:

```bash
# 1. Probar conexión
mysql -h db-instancia-icom.cd6kcym6upni.us-east-2.rds.amazonaws.com -u admin -p

# 2. Verificar .env
cat .env | grep DATABASE

# 3. Ver logs de MySQL
tail -f /var/log/mysql/error.log
```

### Error de módulos:

```bash
# 1. Limpiar y reinstalar
rm -rf node_modules/
npm cache clean --force
npm install --production

# 2. Verificar versión de Node
node --version

# 3. Verificar package.json
cat package.json
```

---

## 📊 Monitoreo

```bash
# Ver uso de CPU y memoria en tiempo real
top

# Ver espacio en disco
df -h

# Ver tamaño de carpetas
du -sh */

# Ver tamaño de la aplicación
du -sh ~/public_html/nodejs-app

# Ver archivos más grandes
find . -type f -exec du -h {} + | sort -rh | head -20
```

---

## 🔄 Reiniciar Servicios

```bash
# En la mayoría de cPanels, necesitas reiniciar desde el panel web:
# cPanel > Setup Node.js App > Restart

# Pero si tienes acceso:
# Reiniciar servicio Node.js (varía según hosting)
systemctl restart node-app

# Reiniciar Apache (si aplica)
sudo systemctl restart httpd

# Reiniciar MySQL (si aplica)
sudo systemctl restart mysql
```

---

## ⚠️ NOTAS IMPORTANTES

1. **Siempre haz backup antes de cambios importantes**
   ```bash
   tar -czf backup-$(date +%Y%m%d).tar.gz src/ .env package.json
   ```

2. **No uses `sudo` a menos que sea estrictamente necesario** (y tengas permisos)

3. **Los comandos varían según tu hosting** - algunos hostings restringen ciertos comandos

4. **Ruta del entorno Node.js**: La ruta del `source` command es específica de tu instalación. Cópiala desde cPanel > Setup Node.js App

5. **SSH puede estar en puerto diferente**: Algunos hostings usan puerto 2222 en vez de 22

---

## 🆘 Comandos de Emergencia

```bash
# Si algo sale mal y necesitas restaurar:

# 1. Detener proceso problemático
killall node

# 2. Restaurar backup
rm -rf src/
cp -r src_backup/ src/

# 3. Reinstalar dependencias
rm -rf node_modules/
npm install --production

# 4. Reiniciar desde cPanel
# cPanel > Setup Node.js App > Restart
```

---

## 📚 Recursos Adicionales

- **Man pages**: `man comando` (ej: `man ls`)
- **Ayuda de comandos**: `comando --help` (ej: `npm --help`)
- **Historial de comandos**: `history`
- **Buscar en historial**: Ctrl+R y escribe

---

**TIP**: Guarda los comandos que uses frecuentemente en un archivo de texto para copiar/pegar rápidamente.


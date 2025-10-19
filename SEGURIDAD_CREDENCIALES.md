# 🔐 GUÍA DE SEGURIDAD - ENCRIPTACIÓN DE CREDENCIALES

## 📋 Tabla de Contenidos

1. [¿Por qué encriptar credenciales?](#por-qué-encriptar-credenciales)
2. [Cómo funciona](#cómo-funciona)
3. [Guía paso a paso](#guía-paso-a-paso)
4. [Configuración en cPanel](#configuración-en-cpanel)
5. [Verificación](#verificación)
6. [Troubleshooting](#troubleshooting)

---

## 🎯 ¿Por qué encriptar credenciales?

### Problemas de seguridad con credenciales en texto plano:

❌ **Sin encriptación (.env normal):**
```env
DATABASE_HOST=db-instancia-icom.cd6kcym6upni.us-east-2.rds.amazonaws.com
DATABASE_USER=admin
DATABASE_PASSWORD=mipassword123
SECRET=mi_secret_key
```

**Riesgos:**
- Si alguien accede al servidor, ve las credenciales directamente
- Si el archivo se filtra, las credenciales quedan expuestas
- Logs o backups pueden contener las credenciales

✅ **Con encriptación (.env encriptado):**
```env
DATABASE_HOST=3f2a8b4c9d1e7f6a:8d3f9a2c4b6e1d5f7a9c3e2b4d6f8a1c
DATABASE_USER=1a2b3c4d5e6f7a8b:9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f
DATABASE_PASSWORD=9f8e7d6c5b4a3f2e:1d2c3b4a5f6e7d8c9a0b1f2e3d4c5b6a
SECRET=6e5d4c3b2a1f0e9d:8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f
```

**Beneficios:**
- ✅ Las credenciales están encriptadas con AES-256-CBC
- ✅ Necesitas una contraseña maestra para desencriptarlas
- ✅ Aunque alguien vea el archivo, no puede usar las credenciales
- ✅ La contraseña maestra se configura en el servidor (no en archivos)

---

## 🔧 Cómo funciona

```
┌──────────────────────────────────────────────────────────────────┐
│                         TU COMPUTADORA                           │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Ejecutas: node encriptar-credenciales.js                    │
│                                                                  │
│  2. Ingresas tus credenciales reales                             │
│     └─> DATABASE_PASSWORD: mipassword123                        │
│                                                                  │
│  3. El script genera/usa una CONTRASEÑA MAESTRA                  │
│     └─> Ejemplo: xK9pL2mN8qR5tY7wE4aS3dF6gH1jK0zX              │
│                                                                  │
│  4. Encripta cada credencial con AES-256-CBC                     │
│     └─> mipassword123  →  9f8e7d6c5b4a3f2e:1d2c3b4a5f6e7d...   │
│                                                                  │
│  5. Genera archivo .env.encrypted con valores encriptados       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
                              ⬇️  SUBES
┌──────────────────────────────────────────────────────────────────┐
│                         SERVIDOR CPANEL                           │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. .env.encrypted → renombras a .env                            │
│                                                                  │
│  2. Configuras MASTER_PASSWORD como variable de entorno         │
│     (en cPanel > Setup Node.js App > Environment variables)     │
│                                                                  │
│  3. Cuando la app inicia, src/config.js:                        │
│     └─> Lee .env                                                 │
│     └─> Ve que ENCRYPTION_ENABLED=true                           │
│     └─> Toma la MASTER_PASSWORD del entorno                      │
│     └─> Desencripta cada valor automáticamente                   │
│     └─> 9f8e7d6c5b4a3f2e:1d2c3b4a...  →  mipassword123          │
│                                                                  │
│  4. Tu app funciona normal con las credenciales desencriptadas  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Guía paso a paso

### PASO 1: Encriptar credenciales en tu computadora local

```bash
# En tu computadora local
cd C:\Users\julaguir\Documents\nodejs-reportes-app\nodejs-mysql-links-master

# Ejecutar el script de encriptación
node encriptar-credenciales.js
```

**El script te preguntará:**

1. **¿Generar contraseña maestra automáticamente?** → Recomendado: `s`
   
   Si eliges `s`, generará algo como:
   ```
   xK9pL2mN8qR5tY7wE4aS3dF6gH1jK0zXcV5bN2mL8qP3
   ```
   
   ⚠️ **IMPORTANTE**: Guarda esta contraseña en un lugar seguro (administrador de contraseñas, bóveda, etc.)

2. **Tus credenciales:**
   ```
   Database Host: db-instancia-icom.cd6kcym6upni.us-east-2.rds.amazonaws.com
   Database User: admin
   Database Password: rooticom
   Database Name: linksdb
   SECRET: (genera uno con: node generar-secret.js)
   ```

**Archivos generados:**
- ✅ `.env.encrypted` - Archivo con credenciales encriptadas (SUBIR AL SERVIDOR)
- ✅ `.master-password.txt` - Tu contraseña maestra (GUARDAR y ELIMINAR después)

### PASO 2: Subir al servidor

**Archivos a subir a cPanel:**
```
✅ src/ (toda la carpeta, incluye src/lib/crypto-helper.js)
✅ package.json
✅ package-lock.json
✅ .env.encrypted (lo renombrarás a .env en el servidor)
✅ .htaccess
```

**NO subir:**
```
❌ .master-password.txt (solo para tu referencia local)
❌ .env (si tienes uno sin encriptar)
❌ encriptar-credenciales.js (solo para local)
```

### PASO 3: Configurar en cPanel

#### Opción A: Mediante File Manager

1. Sube `.env.encrypted` al servidor
2. Renómbralo a `.env`
   - File Manager > Click derecho en `.env.encrypted` > Rename > `.env`

#### Opción B: Mediante SSH

```bash
# Conectar
ssh tuusuario@tudominio.com

# Navegar al proyecto
cd public_html/nodejs-app

# Renombrar
mv .env.encrypted .env
```

---

## ⚙️ Configuración en cPanel

### Configurar la MASTER_PASSWORD

**🔴 CRÍTICO**: La MASTER_PASSWORD NO debe estar en ningún archivo. Se configura como variable de entorno del sistema.

#### Método 1: En cPanel (Recomendado)

1. Ve a **cPanel**
2. Busca **"Setup Node.js App"**
3. Click en tu aplicación (o en **"Edit"** si ya existe)
4. Busca la sección **"Environment variables"**
5. Agrega una nueva variable:
   - **Variable name**: `MASTER_PASSWORD`
   - **Variable value**: `[pega tu contraseña maestra aquí]`
6. Click en **"Save"** o **"Add"**
7. **Restart** la aplicación

**Ejemplo visual:**
```
┌─────────────────────────────────────────────────────────┐
│  Environment variables                                  │
├──────────────────────┬──────────────────────────────────┤
│  Variable name       │  Variable value                  │
├──────────────────────┼──────────────────────────────────┤
│  MASTER_PASSWORD     │  xK9pL2mN8qR5tY7wE4aS3dF6gH1j... │
└──────────────────────┴──────────────────────────────────┘
```

#### Método 2: Vía SSH (Alternativa)

**Temporal (solo para la sesión actual):**
```bash
export MASTER_PASSWORD="tu_contraseña_maestra_aqui"
```

**Permanente (en el perfil del usuario):**
```bash
# Editar .bashrc o .bash_profile
nano ~/.bashrc

# Agregar al final:
export MASTER_PASSWORD="tu_contraseña_maestra_aqui"

# Guardar (Ctrl+O, Enter, Ctrl+X)

# Recargar
source ~/.bashrc
```

---

## 🎯 Estructura final en el servidor

```
/home/tuusuario/public_html/nodejs-app/
├── src/
│   ├── config.js                    ← Desencripta automáticamente
│   ├── lib/
│   │   └── crypto-helper.js         ← Módulo de encriptación
│   └── ...
├── package.json
├── .env                             ← Credenciales ENCRIPTADAS
└── .htaccess
```

**Contenido de .env en el servidor:**
```env
ENCRYPTION_ENABLED=true
PORT=4002

# Valores encriptados
DATABASE_HOST=3f2a8b4c9d1e7f6a:8d3f9a2c4b6e1d5f7a9c3e2b4d6f8a1c...
DATABASE_USER=1a2b3c4d5e6f7a8b:9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f...
DATABASE_PASSWORD=9f8e7d6c5b4a3f2e:1d2c3b4a5f6e7d8c9a0b1f2e3d4c5b6a...
DATABASE_NAME=5e4d3c2b1a0f9e8d:7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f...
SECRET=6e5d4c3b2a1f0e9d:8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f...
DATABASE_PORT=3306
```

**Variable de entorno del sistema (cPanel):**
```
MASTER_PASSWORD=xK9pL2mN8qR5tY7wE4aS3dF6gH1jK0zXcV5bN2mL8qP3
```

---

## ✅ Verificación

### 1. Verificar que la app inicia correctamente

```bash
# En cPanel > Setup Node.js App > Show Logs
# Deberías ver:
Server is in port 4002

# NO deberías ver errores como:
❌ Error al desencriptar
❌ MASTER_PASSWORD no encontrado
```

### 2. Verificar conexión a base de datos

```bash
# Desde SSH
cd ~/public_html/nodejs-app
source /home/tuusuario/nodevenv/.../bin/activate
node src/test-db-connection.js
```

Si la desencriptación funciona, verás:
```
✅ Conexión exitosa a la base de datos
```

### 3. Probar en el navegador

1. Abre tu aplicación: `https://tudominio.com`
2. Intenta hacer login
3. Si funciona, ¡la desencriptación está trabajando correctamente!

---

## 🐛 Troubleshooting

### ❌ Error: "MASTER_PASSWORD no encontrado"

**Causa**: No configuraste la variable MASTER_PASSWORD en el servidor

**Solución**:
1. Ve a cPanel > Setup Node.js App
2. Configura MASTER_PASSWORD en Environment variables
3. Restart la aplicación

### ❌ Error: "Error al desencriptar: incorrect header check"

**Causa**: La MASTER_PASSWORD en el servidor es diferente a la que usaste para encriptar

**Solución**:
1. Verifica que estés usando la MASTER_PASSWORD correcta
2. Revisa el archivo `.master-password.txt` local
3. Actualiza la variable en cPanel con la contraseña correcta

### ❌ Error: "Formato de texto encriptado inválido"

**Causa**: Los valores en .env no están correctamente encriptados

**Solución**:
1. Vuelve a ejecutar `node encriptar-credenciales.js` localmente
2. Sube el nuevo `.env.encrypted` al servidor
3. Renómbralo a `.env`

### ❌ La app no conecta a la base de datos

**Causa**: Puede que ENCRYPTION_ENABLED no esté configurado

**Solución**:
Verifica tu archivo `.env` en el servidor:
```bash
cat .env | head -5
```

Debe contener:
```env
ENCRYPTION_ENABLED=true
```

### ❌ Quiero usar credenciales sin encriptar (modo desarrollo)

**Solución**:
En tu `.env` local:
```env
# Deshabilita la encriptación
ENCRYPTION_ENABLED=false

# Usa valores en texto plano
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=123456
DATABASE_NAME=linksdb_dev
SECRET=development_secret_key
```

---

## 🔄 Cambiar credenciales

Si necesitas cambiar una credencial:

### Opción 1: Re-encriptar todo

```bash
# Local
node encriptar-credenciales.js
# Ingresa las nuevas credenciales
# Sube el nuevo .env.encrypted al servidor
```

### Opción 2: Encriptar solo un valor

Crea un script temporal:

```javascript
// encriptar-uno.js
import { encrypt } from './src/lib/crypto-helper.js';

const masterPassword = 'tu_master_password_aqui';
const nuevoValor = 'nuevo_password_aqui';

console.log(encrypt(nuevoValor, masterPassword));
```

```bash
node encriptar-uno.js
# Copia el valor encriptado y actualiza .env en el servidor
```

---

## 🛡️ Mejores prácticas de seguridad

### ✅ DO (Hacer):

1. **Guarda la MASTER_PASSWORD en un gestor de contraseñas**
   - 1Password, LastPass, Bitwarden, etc.

2. **Usa diferentes MASTER_PASSWORD para cada entorno**
   - Desarrollo: una contraseña
   - Producción: otra contraseña diferente

3. **Configura MASTER_PASSWORD solo en el sistema, nunca en archivos**

4. **Rota (cambia) las credenciales periódicamente**
   - Cada 3-6 meses
   - Especialmente si hay cambios en el equipo

5. **Haz backup de la MASTER_PASSWORD de forma segura**
   - En caso de que la pierdas

6. **Limita el acceso SSH al servidor**
   - Solo usuarios autorizados

### ❌ DON'T (No hacer):

1. ❌ **NO subas .master-password.txt al servidor**
2. ❌ **NO pongas MASTER_PASSWORD en el archivo .env**
3. ❌ **NO compartas la MASTER_PASSWORD por email/chat**
4. ❌ **NO uses la misma MASTER_PASSWORD para múltiples proyectos**
5. ❌ **NO comitees archivos con credenciales a Git**

---

## 📊 Comparación: Sin vs Con Encriptación

| Aspecto | Sin Encriptación | Con Encriptación |
|---------|-----------------|------------------|
| **Archivos** | `.env` con texto plano | `.env` con valores encriptados |
| **Seguridad** | ⚠️ Baja | ✅ Alta (AES-256) |
| **Si alguien ve .env** | 🔴 Ve todas las credenciales | 🟢 Solo ve datos encriptados |
| **Configuración** | Simple | Requiere MASTER_PASSWORD |
| **Complejidad** | Baja | Media |
| **Recomendado para** | Solo desarrollo local | Producción y staging |

---

## 🎓 Recursos adicionales

### Entender AES-256-CBC

- **AES**: Advanced Encryption Standard
- **256**: Tamaño de la clave (256 bits = muy seguro)
- **CBC**: Cipher Block Chaining (modo de operación)

Es el mismo algoritmo usado por:
- Bancos para transacciones
- Gobierno de EE.UU. para documentos clasificados
- WhatsApp para mensajes

### Archivos del sistema de encriptación

```
src/lib/crypto-helper.js       - Módulo de encriptación/desencriptación
src/config.js                  - Configuración con desencriptación automática
encriptar-credenciales.js      - Script para encriptar (solo local)
```

---

## 📝 Checklist de implementación

- [ ] Ejecutar `node encriptar-credenciales.js`
- [ ] Guardar MASTER_PASSWORD en lugar seguro
- [ ] Verificar que `.env.encrypted` fue creado
- [ ] Eliminar `.master-password.txt` después de guardar
- [ ] Subir `.env.encrypted` al servidor
- [ ] Renombrar a `.env` en el servidor
- [ ] Configurar MASTER_PASSWORD en cPanel > Environment variables
- [ ] Instalar dependencias: `npm install --production`
- [ ] Restart la aplicación en cPanel
- [ ] Verificar logs: no errores de desencriptación
- [ ] Probar la aplicación en el navegador
- [ ] Verificar que el login funciona
- [ ] Hacer backup de la MASTER_PASSWORD

---

**Última actualización**: Octubre 2025  
**Algoritmo de encriptación**: AES-256-CBC  
**Seguridad**: Alta ✅




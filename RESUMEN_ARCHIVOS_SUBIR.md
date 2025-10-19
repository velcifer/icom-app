# 📦 QUÉ ARCHIVOS SUBIR A CPANEL

## ✅ ARCHIVOS Y CARPETAS QUE DEBES SUBIR:

```
nodejs-reportes-app/
│
├── src/                          ✅ SUBIR (toda la carpeta)
│   ├── app.js
│   ├── index.js
│   ├── config.js
│   ├── database.js
│   ├── controllers/
│   ├── routes/
│   ├── views/
│   ├── public/
│   ├── lib/
│   ├── middlewares/
│   └── schemas/
│
├── package.json                  ✅ SUBIR
├── package-lock.json             ✅ SUBIR
├── .env                          ✅ SUBIR (créalo primero)
├── .htaccess                     ✅ SUBIR (opcional)
└── INSTRUCCIONES_CPANEL.md       ✅ SUBIR (para referencia)
```

## ❌ ARCHIVOS Y CARPETAS QUE NO DEBES SUBIR:

```
❌ node_modules/         (Se instalará en el servidor)
❌ .git/                 (No necesario en producción)
❌ docker-compose.yml    (Solo para desarrollo local)
❌ Dockerfile            (Solo para desarrollo local)
❌ docs/                 (Opcional, solo documentación)
❌ database/             (Ya tienes la BD configurada)
❌ dist/                 (No se usa en este proyecto)
```

## 🎯 TAMAÑO APROXIMADO A SUBIR:

- **Con node_modules**: ~150-200 MB ❌ NO SUBIR
- **Sin node_modules**: ~2-5 MB ✅ SUBIR ESTO

## 🚀 MÉTODO RECOMENDADO:

### Opción 1: Comprimir y subir (RECOMENDADO)

1. **Crea un archivo .zip** con solo lo necesario:
   ```
   - Selecciona: src/, package.json, package-lock.json, .env, .htaccess
   - Click derecho > "Comprimir en .zip"
   - Nombra: "nodejs-reportes-app.zip"
   ```

2. **Sube el .zip a cPanel**:
   - File Manager > Upload > Selecciona el .zip
   - Extrae el .zip en el servidor
   - Elimina el .zip después

### Opción 2: FTP (Alternativa)

1. **Usa FileZilla o WinSCP**
2. **Conecta a tu servidor**
3. **Sube solo las carpetas/archivos marcados con ✅**
4. **NO subas node_modules** (se instalará después)

## 📋 CHECKLIST ANTES DE SUBIR:

- [ ] Creaste el archivo `.env` con las credenciales correctas
- [ ] El archivo `.env` tiene el SECRET cambiado
- [ ] Verificaste que `package.json` tenga `"start": "node src/index.js"`
- [ ] NO incluiste `node_modules/` en el archivo .zip
- [ ] Tienes las credenciales de cPanel listas
- [ ] Sabes la versión de Node.js que usarás (v14+ recomendado)

## 🔑 CONTENIDO DEL ARCHIVO .env:

### OPCIÓN 1: Sin encriptación (más simple)

```env
PORT=4002
DATABASE_HOST=db-instancia-icom.cd6kcym6upni.us-east-2.rds.amazonaws.com
DATABASE_USER=admin
DATABASE_PASSWORD=rooticom
DATABASE_NAME=linksdb
DATABASE_PORT=3306
SECRET=CAMBIA_ESTO_POR_UNA_CLAVE_SEGURA_ALEATORIA
```

⚠️ **IMPORTANTE**: Cambia el valor de `SECRET` antes de subir.

### OPCIÓN 2: Con encriptación (más seguro) ✅ RECOMENDADO

```env
ENCRYPTION_ENABLED=true
PORT=4002
DATABASE_HOST=3f2a8b4c9d1e7f6a:8d3f9a2c4b6e1d5f7a9c3e2b4d6f8a1c...
DATABASE_USER=1a2b3c4d5e6f7a8b:9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f...
DATABASE_PASSWORD=9f8e7d6c5b4a3f2e:1d2c3b4a5f6e7d8c9a0b1f2e3d4c5b6a...
DATABASE_NAME=5e4d3c2b1a0f9e8d:7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f...
SECRET=6e5d4c3b2a1f0e9d:8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f...
DATABASE_PORT=3306
```

Para generar este archivo:
1. Ejecuta: `node encriptar-credenciales.js`
2. Lee: `GUIA_RAPIDA_SEGURIDAD.txt`

## 💾 PESO TOTAL A SUBIR: ~2-5 MB

Este es el peso sin `node_modules/`. Una vez en el servidor, ejecutarás `npm install` para instalar las dependencias.

---

¡Sigue las instrucciones en `INSTRUCCIONES_CPANEL.md` para el despliegue completo!

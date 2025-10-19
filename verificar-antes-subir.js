#!/usr/bin/env node

/**
 * Script de verificación pre-despliegue
 * Ejecuta: node verificar-antes-subir.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('\n🔍 VERIFICANDO PROYECTO ANTES DE SUBIR A CPANEL...\n');

let errores = 0;
let advertencias = 0;

// 1. Verificar que existe package.json
console.log('✓ Verificando package.json...');
if (!fs.existsSync(path.join(__dirname, 'package.json'))) {
  console.log('  ❌ ERROR: No se encuentra package.json');
  errores++;
} else {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
  
  // Verificar script de start
  if (pkg.scripts && pkg.scripts.start) {
    if (pkg.scripts.start === 'node src/index.js') {
      console.log('  ✅ Script "start" configurado correctamente');
    } else {
      console.log(`  ⚠️  ADVERTENCIA: Script "start" es "${pkg.scripts.start}"`);
      console.log('     Se recomienda: "node src/index.js"');
      advertencias++;
    }
  } else {
    console.log('  ❌ ERROR: No hay script "start" en package.json');
    errores++;
  }

  // Verificar type: module
  if (pkg.type === 'module') {
    console.log('  ✅ Configurado como módulo ES6');
  } else {
    console.log('  ⚠️  ADVERTENCIA: No está configurado como "type": "module"');
    advertencias++;
  }
}

// 2. Verificar archivo .env
console.log('\n✓ Verificando archivo .env...');
if (!fs.existsSync(path.join(__dirname, '.env'))) {
  console.log('  ❌ ERROR: No existe archivo .env');
  console.log('     Crea uno desde .env.example');
  errores++;
} else {
  const envContent = fs.readFileSync(path.join(__dirname, '.env'), 'utf8');
  
  // Verificar variables críticas
  const requiredVars = ['DATABASE_HOST', 'DATABASE_USER', 'DATABASE_PASSWORD', 'DATABASE_NAME', 'SECRET'];
  let missingVars = [];
  
  requiredVars.forEach(varName => {
    if (!envContent.includes(varName)) {
      missingVars.push(varName);
    }
  });
  
  if (missingVars.length > 0) {
    console.log('  ❌ ERROR: Faltan variables en .env:');
    missingVars.forEach(v => console.log(`     - ${v}`));
    errores++;
  } else {
    console.log('  ✅ Variables de entorno presentes');
  }
  
  // Verificar si SECRET fue cambiado
  if (envContent.includes('some_secret_key_change_this_in_production') || 
      envContent.includes('some secret key')) {
    console.log('  ⚠️  ADVERTENCIA: Debes cambiar el SECRET en .env');
    advertencias++;
  } else {
    console.log('  ✅ SECRET personalizado');
  }
}

// 3. Verificar estructura de carpetas
console.log('\n✓ Verificando estructura del proyecto...');
const requiredDirs = ['src', 'src/controllers', 'src/routes', 'src/views', 'src/public'];
let missingDirs = [];

requiredDirs.forEach(dir => {
  if (!fs.existsSync(path.join(__dirname, dir))) {
    missingDirs.push(dir);
  }
});

if (missingDirs.length > 0) {
  console.log('  ❌ ERROR: Faltan carpetas:');
  missingDirs.forEach(d => console.log(`     - ${d}`));
  errores++;
} else {
  console.log('  ✅ Estructura de carpetas completa');
}

// 4. Verificar archivos principales
console.log('\n✓ Verificando archivos principales...');
const requiredFiles = ['src/index.js', 'src/app.js', 'src/config.js', 'src/database.js'];
let missingFiles = [];

requiredFiles.forEach(file => {
  if (!fs.existsSync(path.join(__dirname, file))) {
    missingFiles.push(file);
  }
});

if (missingFiles.length > 0) {
  console.log('  ❌ ERROR: Faltan archivos:');
  missingFiles.forEach(f => console.log(`     - ${f}`));
  errores++;
} else {
  console.log('  ✅ Archivos principales presentes');
}

// 5. Verificar que NO exista node_modules (no debe subirse)
console.log('\n✓ Verificando exclusiones...');
if (fs.existsSync(path.join(__dirname, 'node_modules'))) {
  console.log('  ⚠️  ADVERTENCIA: Existe carpeta node_modules');
  console.log('     NO la subas a cPanel (se instalará allá con npm install)');
  advertencias++;
} else {
  console.log('  ✅ No hay node_modules local');
}

// 6. Verificar .htaccess
console.log('\n✓ Verificando .htaccess...');
if (!fs.existsSync(path.join(__dirname, '.htaccess'))) {
  console.log('  ⚠️  ADVERTENCIA: No existe .htaccess');
  console.log('     Puede ser necesario para redirigir al puerto de Node.js');
  advertencias++;
} else {
  console.log('  ✅ Archivo .htaccess presente');
}

// Resumen final
console.log('\n' + '═'.repeat(60));
console.log('📊 RESUMEN DE VERIFICACIÓN');
console.log('═'.repeat(60));

if (errores === 0 && advertencias === 0) {
  console.log('✅ ¡PERFECTO! El proyecto está listo para subir a cPanel');
  console.log('\n📦 PRÓXIMOS PASOS:');
  console.log('   1. Comprime: src/, package.json, package-lock.json, .env, .htaccess');
  console.log('   2. Sube el .zip a cPanel');
  console.log('   3. Extrae en el servidor');
  console.log('   4. Configura Node.js App en cPanel');
  console.log('   5. Ejecuta: npm install --production');
  console.log('   6. Inicia la aplicación');
  console.log('\n📄 Lee: INICIO_RAPIDO_CPANEL.txt para instrucciones completas');
} else {
  if (errores > 0) {
    console.log(`❌ Se encontraron ${errores} error(es) crítico(s)`);
    console.log('   Debes corregirlos antes de subir a cPanel');
  }
  if (advertencias > 0) {
    console.log(`⚠️  Se encontraron ${advertencias} advertencia(s)`);
    console.log('   Se recomienda revisarlas antes de desplegar');
  }
}

console.log('═'.repeat(60) + '\n');

// Código de salida
process.exit(errores > 0 ? 1 : 0);


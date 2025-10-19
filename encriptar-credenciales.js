#!/usr/bin/env node

/**
 * Script interactivo para encriptar credenciales sensibles
 * Ejecuta: node encriptar-credenciales.js
 */

import readline from 'readline';
import { encrypt, generateMasterPassword } from './src/lib/crypto-helper.js';
import fs from 'fs';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

console.log('\n' + '═'.repeat(70));
console.log('🔐 ENCRIPTADOR DE CREDENCIALES SENSIBLES');
console.log('═'.repeat(70) + '\n');

console.log('Este script te ayudará a encriptar tus datos sensibles.');
console.log('Necesitarás una CONTRASEÑA MAESTRA para encriptar/desencriptar.\n');

async function main() {
  try {
    // Paso 1: Generar o ingresar contraseña maestra
    console.log('📝 PASO 1: CONTRASEÑA MAESTRA\n');
    const usarGenerada = await question('¿Quieres generar una contraseña maestra automáticamente? (s/n): ');
    
    let masterPassword;
    
    if (usarGenerada.toLowerCase() === 's' || usarGenerada.toLowerCase() === 'si') {
      masterPassword = generateMasterPassword();
      console.log('\n✅ Contraseña maestra generada:');
      console.log('━'.repeat(70));
      console.log(masterPassword);
      console.log('━'.repeat(70));
      console.log('⚠️  IMPORTANTE: Guarda esta contraseña en un lugar SEGURO.');
      console.log('   La necesitarás en el servidor para desencriptar.\n');
    } else {
      masterPassword = await question('\nIngresa tu contraseña maestra (mínimo 16 caracteres): ');
      
      if (masterPassword.length < 16) {
        console.log('\n❌ ERROR: La contraseña debe tener al menos 16 caracteres.');
        rl.close();
        return;
      }
    }

    // Paso 2: Encriptar credenciales
    console.log('\n📝 PASO 2: CREDENCIALES A ENCRIPTAR\n');
    console.log('Ingresa tus datos sensibles (presiona Enter para omitir):\n');

    const dbHost = await question('Database Host: ');
    const dbUser = await question('Database User: ');
    const dbPassword = await question('Database Password: ');
    const dbName = await question('Database Name: ');
    const secret = await question('SECRET (para sesiones): ');

    console.log('\n🔐 ENCRIPTANDO...\n');

    const encrypted = {
      DATABASE_HOST: dbHost ? encrypt(dbHost, masterPassword) : '',
      DATABASE_USER: dbUser ? encrypt(dbUser, masterPassword) : '',
      DATABASE_PASSWORD: dbPassword ? encrypt(dbPassword, masterPassword) : '',
      DATABASE_NAME: dbName ? encrypt(dbName, masterPassword) : '',
      SECRET: secret ? encrypt(secret, masterPassword) : ''
    };

    // Generar contenido del archivo .env.encrypted
    let envEncryptedContent = `# ========================================
# VARIABLES DE ENTORNO ENCRIPTADAS
# ========================================
#
# ⚠️ IMPORTANTE:
# - Estas credenciales están encriptadas con AES-256-CBC
# - Necesitas la CONTRASEÑA MAESTRA para desencriptarlas
# - Configura ENCRYPTION_ENABLED=true para usar encriptación
# - Configura MASTER_PASSWORD en el servidor (NO en este archivo)
#

# Habilitar desencriptación automática
ENCRYPTION_ENABLED=true

# Puerto del servidor
PORT=4002

# ========================================
# CREDENCIALES ENCRIPTADAS
# ========================================

`;

    if (encrypted.DATABASE_HOST) {
      envEncryptedContent += `# Database Host (encriptado)\nDATABASE_HOST=${encrypted.DATABASE_HOST}\n\n`;
    }
    if (encrypted.DATABASE_USER) {
      envEncryptedContent += `# Database User (encriptado)\nDATABASE_USER=${encrypted.DATABASE_USER}\n\n`;
    }
    if (encrypted.DATABASE_PASSWORD) {
      envEncryptedContent += `# Database Password (encriptado)\nDATABASE_PASSWORD=${encrypted.DATABASE_PASSWORD}\n\n`;
    }
    if (encrypted.DATABASE_NAME) {
      envEncryptedContent += `# Database Name (encriptado)\nDATABASE_NAME=${encrypted.DATABASE_NAME}\n\n`;
    }
    if (encrypted.SECRET) {
      envEncryptedContent += `# Secret para sesiones (encriptado)\nSECRET=${encrypted.SECRET}\n\n`;
    }

    envEncryptedContent += `# Database Port (no necesita encriptación)
DATABASE_PORT=3306

# ========================================
# NOTAS
# ========================================
#
# Para usar este archivo en el servidor:
# 1. Renómbralo a .env
# 2. Configura la variable MASTER_PASSWORD en el servidor
#    - Opción A: Variable de entorno del sistema
#    - Opción B: En cPanel > Setup Node.js App > Environment variables
# 3. NO incluyas MASTER_PASSWORD en este archivo (por seguridad)
#
`;

    // Guardar archivo
    fs.writeFileSync('.env.encrypted', envEncryptedContent);

    console.log('✅ COMPLETADO!\n');
    console.log('═'.repeat(70));
    console.log('📁 ARCHIVOS GENERADOS:');
    console.log('═'.repeat(70));
    console.log('\n1. .env.encrypted - Credenciales encriptadas');
    console.log('   └─> Sube este archivo a tu servidor\n');

    // Crear archivo con la contraseña maestra (temporal, para referencia)
    fs.writeFileSync('.master-password.txt', masterPassword);
    console.log('2. .master-password.txt - Tu contraseña maestra');
    console.log('   └─> ⚠️  GUÁRDALA EN LUGAR SEGURO');
    console.log('   └─> ⚠️  ELIMINA este archivo después de guardarla');
    console.log('   └─> ⚠️  NO LA SUBAS al servidor como archivo\n');

    console.log('═'.repeat(70));
    console.log('🚀 PRÓXIMOS PASOS EN EL SERVIDOR:');
    console.log('═'.repeat(70) + '\n');
    console.log('1. Sube .env.encrypted a tu servidor y renómbralo a .env');
    console.log('\n2. Configura MASTER_PASSWORD en cPanel:');
    console.log('   - Ve a: Setup Node.js App > Environment variables');
    console.log('   - Agrega: MASTER_PASSWORD = [tu contraseña maestra]');
    console.log('\n3. O vía SSH, exporta la variable:');
    console.log('   export MASTER_PASSWORD="tu_contraseña_maestra_aqui"');
    console.log('\n4. Tu aplicación desencriptará automáticamente las credenciales');
    console.log('\n═'.repeat(70));

    console.log('\n📋 VALORES ENCRIPTADOS (para referencia):\n');
    if (encrypted.DATABASE_HOST) console.log(`DATABASE_HOST:\n${encrypted.DATABASE_HOST}\n`);
    if (encrypted.DATABASE_USER) console.log(`DATABASE_USER:\n${encrypted.DATABASE_USER}\n`);
    if (encrypted.DATABASE_PASSWORD) console.log(`DATABASE_PASSWORD:\n${encrypted.DATABASE_PASSWORD}\n`);
    if (encrypted.DATABASE_NAME) console.log(`DATABASE_NAME:\n${encrypted.DATABASE_NAME}\n`);
    if (encrypted.SECRET) console.log(`SECRET:\n${encrypted.SECRET}\n`);

    console.log('═'.repeat(70) + '\n');

  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
  } finally {
    rl.close();
  }
}

main();




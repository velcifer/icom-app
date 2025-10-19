#!/usr/bin/env node

/**
 * Script rápido para encriptar un solo valor
 * Útil cuando necesitas agregar una nueva credencial
 * Ejecuta: node encriptar-valor-rapido.js
 */

import readline from 'readline';
import { encrypt } from './src/lib/crypto-helper.js';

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
console.log('🔐 ENCRIPTADOR RÁPIDO DE UN VALOR');
console.log('═'.repeat(70) + '\n');

async function main() {
  try {
    const masterPassword = await question('Ingresa tu MASTER_PASSWORD: ');
    
    if (!masterPassword) {
      console.log('\n❌ ERROR: Debes proporcionar la contraseña maestra.');
      rl.close();
      return;
    }

    const value = await question('\nIngresa el valor a encriptar: ');
    
    if (!value) {
      console.log('\n❌ ERROR: Debes proporcionar un valor.');
      rl.close();
      return;
    }

    console.log('\n🔐 Encriptando...\n');

    const encryptedValue = encrypt(value, masterPassword);

    console.log('═'.repeat(70));
    console.log('✅ VALOR ENCRIPTADO:');
    console.log('═'.repeat(70));
    console.log(encryptedValue);
    console.log('═'.repeat(70));
    
    console.log('\n📋 Copia este valor y úsalo en tu archivo .env');
    console.log('   Ejemplo: DATABASE_PASSWORD=' + encryptedValue);
    console.log('\n═'.repeat(70) + '\n');

  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
  } finally {
    rl.close();
  }
}

main();




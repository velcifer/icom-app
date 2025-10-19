#!/usr/bin/env node

/**
 * Script para desencriptar un valor específico
 * Útil para verificar que un valor encriptado es correcto
 * Ejecuta: node desencriptar-valor.js
 */

import readline from 'readline';
import { decrypt } from './src/lib/crypto-helper.js';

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
console.log('🔓 DESENCRIPTADOR DE VALORES');
console.log('═'.repeat(70) + '\n');

async function main() {
  try {
    const masterPassword = await question('Ingresa tu MASTER_PASSWORD: ');
    
    if (!masterPassword) {
      console.log('\n❌ ERROR: Debes proporcionar la contraseña maestra.');
      rl.close();
      return;
    }

    console.log('\nIngresa el valor encriptado (formato: iv:encryptedData)');
    const encryptedValue = await question('Valor encriptado: ');
    
    if (!encryptedValue) {
      console.log('\n❌ ERROR: Debes proporcionar un valor encriptado.');
      rl.close();
      return;
    }

    console.log('\n🔓 Desencriptando...\n');

    const decryptedValue = decrypt(encryptedValue, masterPassword);

    console.log('═'.repeat(70));
    console.log('✅ VALOR DESENCRIPTADO:');
    console.log('═'.repeat(70));
    console.log(decryptedValue);
    console.log('═'.repeat(70) + '\n');

  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    console.log('\nPosibles causas:');
    console.log('  - La MASTER_PASSWORD es incorrecta');
    console.log('  - El formato del valor encriptado es inválido');
    console.log('  - El valor fue encriptado con otra contraseña\n');
  } finally {
    rl.close();
  }
}

main();




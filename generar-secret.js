#!/usr/bin/env node

/**
 * Script para generar una clave SECRET segura
 * Ejecuta: node generar-secret.js
 */

import crypto from 'crypto';

console.log('\n🔐 GENERADOR DE CLAVE SECRET SEGURA\n');
console.log('═'.repeat(60));

// Generar diferentes longitudes
const lengths = [32, 48, 64];

lengths.forEach(length => {
  const secret = crypto.randomBytes(length).toString('hex');
  console.log(`\n📏 ${length} bytes (${length * 2} caracteres hex):`);
  console.log(`   ${secret}`);
});

console.log('\n═'.repeat(60));
console.log('\n💡 CÓMO USAR:');
console.log('   1. Copia una de las claves generadas arriba');
console.log('   2. Abre el archivo .env');
console.log('   3. Reemplaza el valor de SECRET con la clave copiada');
console.log('   4. Guarda el archivo .env');
console.log('\n📝 EJEMPLO en .env:');
console.log(`   SECRET=${crypto.randomBytes(32).toString('hex')}`);
console.log('\n⚠️  IMPORTANTE:');
console.log('   - Usa una clave diferente para desarrollo y producción');
console.log('   - NUNCA compartas este SECRET públicamente');
console.log('   - NO subas el archivo .env a Git (ya está en .gitignore)');
console.log('\n═'.repeat(60) + '\n');

// También generar una usando base64 como alternativa
const base64Secret = crypto.randomBytes(32).toString('base64');
console.log('🎲 ALTERNATIVA (Base64):');
console.log(`   SECRET=${base64Secret}`);
console.log('\n═'.repeat(60) + '\n');

/**
 * Módulo de encriptación/desencriptación para datos sensibles
 * Usa AES-256-CBC para encriptar credenciales
 */

import crypto from 'crypto';

// Algoritmo de encriptación
const ALGORITHM = 'aes-256-cbc';

/**
 * Genera una clave de encriptación desde una contraseña maestra
 * @param {string} masterPassword - Contraseña maestra
 * @returns {Buffer} Clave de 32 bytes
 */
function deriveKey(masterPassword) {
  return crypto.createHash('sha256').update(masterPassword).digest();
}

/**
 * Encripta un texto
 * @param {string} text - Texto a encriptar
 * @param {string} masterPassword - Contraseña maestra
 * @returns {string} Texto encriptado en formato: iv:encryptedData
 */
export function encrypt(text, masterPassword) {
  if (!text || !masterPassword) {
    throw new Error('Text y masterPassword son requeridos');
  }

  const key = deriveKey(masterPassword);
  const iv = crypto.randomBytes(16); // Vector de inicialización
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  // Retorna: iv:encryptedData
  return `${iv.toString('hex')}:${encrypted}`;
}

/**
 * Desencripta un texto
 * @param {string} encryptedText - Texto encriptado en formato: iv:encryptedData
 * @param {string} masterPassword - Contraseña maestra
 * @returns {string} Texto desencriptado
 */
export function decrypt(encryptedText, masterPassword) {
  if (!encryptedText || !masterPassword) {
    throw new Error('EncryptedText y masterPassword son requeridos');
  }

  try {
    const key = deriveKey(masterPassword);
    const parts = encryptedText.split(':');
    
    if (parts.length !== 2) {
      throw new Error('Formato de texto encriptado inválido');
    }
    
    const iv = Buffer.from(parts[0], 'hex');
    const encrypted = parts[1];
    
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    throw new Error(`Error al desencriptar: ${error.message}`);
  }
}

/**
 * Verifica si un texto está encriptado (formato: hexstring:hexstring)
 * @param {string} text - Texto a verificar
 * @returns {boolean}
 */
export function isEncrypted(text) {
  if (!text || typeof text !== 'string') return false;
  
  const parts = text.split(':');
  if (parts.length !== 2) return false;
  
  // Verificar que ambas partes sean hexadecimales
  const hexRegex = /^[0-9a-fA-F]+$/;
  return hexRegex.test(parts[0]) && hexRegex.test(parts[1]) && parts[0].length === 32;
}

/**
 * Genera una contraseña maestra aleatoria
 * @returns {string}
 */
export function generateMasterPassword() {
  return crypto.randomBytes(32).toString('base64');
}


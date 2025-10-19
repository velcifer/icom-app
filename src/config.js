import { config } from "dotenv";
import { decrypt, isEncrypted } from "./lib/crypto-helper.js";

config();

/**
 * Desencripta un valor si está encriptado y ENCRYPTION_ENABLED es true
 * @param {string} value - Valor a desencriptar
 * @param {string} fallback - Valor por defecto si no existe
 * @returns {string}
 */
function getConfigValue(value, fallback = '') {
  if (!value) return fallback;
  
  // Si la encriptación está habilitada y el valor está encriptado
  if (process.env.ENCRYPTION_ENABLED === 'true' && isEncrypted(value)) {
    const masterPassword = process.env.MASTER_PASSWORD;
    
    if (!masterPassword) {
      console.error('⚠️  ADVERTENCIA: ENCRYPTION_ENABLED es true pero falta MASTER_PASSWORD');
      console.error('   Configura MASTER_PASSWORD como variable de entorno del sistema');
      return fallback;
    }
    
    try {
      return decrypt(value, masterPassword);
    } catch (error) {
      console.error(`❌ Error al desencriptar: ${error.message}`);
      return fallback;
    }
  }
  
  // Si no está encriptado, retornar el valor tal cual
  return value;
}

export const port = process.env.PORT || 4002;

export const database = {
  connectionLimit: 10,
  host: getConfigValue(
    process.env.DATABASE_HOST, 
    "db-instancia-icom.cd6kcym6upni.us-east-2.rds.amazonaws.com"
  ),
  user: getConfigValue(process.env.DATABASE_USER, "admin"),
  password: getConfigValue(process.env.DATABASE_PASSWORD, "rooticom"),
  database: getConfigValue(process.env.DATABASE_NAME, "linksdb"),
  port: process.env.DATABASE_PORT || 3306,
};

export const SECRET = getConfigValue(process.env.SECRET, 'some secret key');


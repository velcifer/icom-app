import mysql from 'mysql2/promise';
import { database } from './config.js';

async function testConnection() {
  try {
    const connection = await mysql.createConnection(database);
    console.log('✅ Conexión exitosa a la base de datos');
    await connection.end();
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error.message);
    process.exit(1);
  }
}

testConnection();

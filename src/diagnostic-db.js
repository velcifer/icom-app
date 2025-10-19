import { pool } from "./database.js";
import { database } from "./config.js";

const diagnosticDB = async () => {
    try {
        console.log('Configuración de conexión:', {
            host: database.host,
            user: database.user,
            database: database.database,
            port: database.port
        });

        console.log('\n1. Probando conexión básica...');
        const [result] = await pool.query('SELECT 1');
        console.log('✓ Conexión básica exitosa!\n');

        console.log('2. Verificando si existe la tabla Categorias...');
        const [tables] = await pool.query(`
            SELECT TABLE_NAME, TABLE_ROWS 
            FROM information_schema.TABLES 
            WHERE TABLE_SCHEMA = ? 
            AND TABLE_NAME = 'Categorias'
        `, [database.database]);

        if (tables.length > 0) {
            console.log('✓ La tabla Categorias existe!\n');
            
            console.log('3. Verificando estructura de la tabla...');
            const [columns] = await pool.query('DESCRIBE Categorias');
            console.log('Columnas:', columns, '\n');

            console.log('4. Consultando categorías...');
            const [categories] = await pool.query('SELECT * FROM Categorias');
            console.log('Categorías encontradas:', categories);
        } else {
            console.error('✗ La tabla Categorias NO existe!');
            console.log('\nCreando tabla Categorias...');
            await pool.query(`
                CREATE TABLE IF NOT EXISTS Categorias (
                    id INT PRIMARY KEY AUTO_INCREMENT,
                    codCategoria VARCHAR(10) NOT NULL,
                    nomCategoria VARCHAR(50) NOT NULL
                )
            `);
            console.log('✓ Tabla Categorias creada exitosamente');
        }

        process.exit(0);
    } catch (error) {
        console.error('\n✗ Error en la prueba:', error.message);
        console.error('Error detallado:', error.stack);
        process.exit(1);
    }
};

console.log('Iniciando diagnóstico de la base de datos...\n');
diagnosticDB();

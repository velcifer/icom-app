import { pool } from "./database.js";

const updateLinksTable = async () => {
    try {
        console.log('Modificando la estructura de la tabla links...');
        
        // Modificar el campo nomCategoria para aceptar textos más largos
        await pool.query(`
            ALTER TABLE links 
            MODIFY COLUMN nomCategoria VARCHAR(50) NOT NULL;
        `);
        console.log('Tabla links modificada exitosamente');
        
        // Verificar la nueva estructura
        const [columns] = await pool.query('DESCRIBE links');
        console.log('\nNueva estructura de la tabla links:', columns);
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

console.log('Iniciando actualización de la tabla links...\n');
updateLinksTable();

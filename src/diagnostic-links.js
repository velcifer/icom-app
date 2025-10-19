import { pool } from "./database.js";

const diagnosticLinks = async () => {
    try {
        console.log('Verificando estructura de la tabla links...');
        
        // Obtener la estructura de la tabla
        const [columns] = await pool.query('DESCRIBE links');
        console.log('Estructura de la tabla links:', columns);
        
        // Intentar obtener un registro de ejemplo
        const [sample] = await pool.query('SELECT * FROM links LIMIT 1');
        console.log('\nEjemplo de registro en links:', sample[0]);
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        
        if (error.code === 'ER_NO_SUCH_TABLE') {
            console.log('\nCreando tabla links...');
            try {
                await pool.query(`
                    CREATE TABLE links (
                        id INT(11) NOT NULL AUTO_INCREMENT,
                        title VARCHAR(150) NOT NULL,
                        url VARCHAR(255) NOT NULL,
                        description TEXT,
                        nomCategoria VARCHAR(50),
                        user_id INT(11),
                        created_at timestamp NOT NULL DEFAULT current_timestamp,
                        PRIMARY KEY (id),
                        FOREIGN KEY (user_id) REFERENCES users(id)
                    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
                `);
                console.log('Tabla links creada exitosamente');
            } catch (createError) {
                console.error('Error al crear la tabla:', createError);
            }
        }
        process.exit(1);
    }
};

console.log('Iniciando diagnóstico de la tabla links...\n');
diagnosticLinks();

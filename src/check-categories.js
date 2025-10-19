import { pool } from "./database.js";

const checkCategories = async () => {
    try {
        console.log('Intentando conectar a la base de datos...');
        const [categories] = await pool.query('SELECT * FROM Categorias');
        console.log('Categorías existentes:', categories);
        process.exit(0);
    } catch (error) {
        console.error('Error al consultar categorías:', error);
        console.error('Error detallado:', error.stack);
        console.error('Código de error:', error.code);
        console.error('Número de error SQL:', error.errno);
        console.error('Estado SQL:', error.sqlState);
        process.exit(1);
    }
};

console.log('Iniciando script...');
checkCategories().catch(error => {
    console.error('Error no manejado:', error);
    process.exit(1);
});

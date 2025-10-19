import { pool } from "./database.js";

const createAndInsertCategories = async () => {
    try {
        console.log('Creando tabla Categorias...');
        await pool.query(`
            CREATE TABLE IF NOT EXISTS Categorias (
                id INT PRIMARY KEY,
                codCategoria VARCHAR(10) NOT NULL,
                nomCategoria VARCHAR(50) NOT NULL
            )
        `);
        console.log('Tabla Categorias creada exitosamente');

        const categories = [
            { id: 1, codCategoria: 'CAT001', nomCategoria: 'Tecnologia' },
            { id: 2, codCategoria: 'CAT002', nomCategoria: 'Finanzas' },
            { id: 3, codCategoria: 'CAT003', nomCategoria: 'Comercial' },
            { id: 4, codCategoria: 'CAT004', nomCategoria: 'Logistica' }
        ];

        console.log('Insertando categorías...');
        for (const category of categories) {
            await pool.query(
                'INSERT INTO Categorias (id, codCategoria, nomCategoria) VALUES (?, ?, ?)',
                [category.id, category.codCategoria, category.nomCategoria]
            );
            console.log(`Categoría insertada: ${category.nomCategoria}`);
        }

        console.log('Verificando categorías insertadas...');
        const [result] = await pool.query('SELECT * FROM Categorias');
        console.log('Categorías en la base de datos:', result);

        console.log('Proceso completado exitosamente');
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        console.error('Error detallado:', error.stack);
        process.exit(1);
    }
};

console.log('Iniciando proceso de creación e inserción de categorías...');
createAndInsertCategories().catch(error => {
    console.error('Error no manejado:', error);
    process.exit(1);
});

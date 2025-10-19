import { pool } from "./database.js";

const insertCategories = async () => {
    try {
        const categories = [
            { id: 1, codCategoria: 'CAT001', nomCategoria: 'Tecnologia' },
            { id: 2, codCategoria: 'CAT002', nomCategoria: 'Finanzas' },
            { id: 3, codCategoria: 'CAT003', nomCategoria: 'Comercial' },
            { id: 4, codCategoria: 'CAT004', nomCategoria: 'Logistica' }
        ];

        // Insertar cada categoría
        for (const category of categories) {
            await pool.query(
                'INSERT INTO Categorias (id, codCategoria, nomCategoria) VALUES (?, ?, ?)',
                [category.id, category.codCategoria, category.nomCategoria]
            );
            console.log(`Categoría insertada: ${category.nomCategoria}`);
        }

        console.log('Todas las categorías fueron insertadas exitosamente');
        process.exit(0);
    } catch (error) {
        console.error('Error al insertar categorías:', error);
        process.exit(1);
    }
};

insertCategories();

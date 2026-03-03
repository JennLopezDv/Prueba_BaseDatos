import { pool } from "../config/db/pgconfig.js";

/*Get all categories*/
export const getAllCategories = async () => {
    const query = `select * from jenn_prueba.category`
    try {
        const response = await pool.query(query);
        return response.rows;
    } catch (error) {
        console.error('Error retrieving categories:', error);
        throw error;
    }
};

/** Create new category */
export const createCategory = async (name_category) => {
    const query = 'INSERT INTO jenn_prueba.category (name_category) VALUES ($1) RETURNING id_category';
    const values = [name_category];    
    try {
        const response = await pool.query(query, values);
        return response.rows[0];
    } catch (error) {
        console.error('Error creating category:', error);
        throw error;
    }
};

/** Delete category */
export const deleteCategory = async (id_category) => {
    const query = 'DELETE FROM jenn_prueba.category WHERE id_category = $1';
    const values = [id_category];
    try {
        const response = await pool.query(query, values);
        return response;
    } catch (error) {
        console.error(`Error delete category:', ${error}`);
        throw error;
    }
};
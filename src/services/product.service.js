import { pool } from "../config/db/pgconfig.js";

/*Get all products*/
export const getAllProducts = async () => {
    const query = `select * from jenn_prueba.products`
    try {
        const response = await pool.query(query);
        return response.rows;
    } catch (error) {
        console.error('Error retrieving products:', error);
        throw error;
    }
};

/** Create new product */
export const createProduct = async (product_sku, name_produc, unit_price, id_supplier, id_category) => {
    const query = 'INSERT INTO jenn_prueba.products (product_sku, name_produc, unit_price, id_supplier, id_category) VALUES ($1, $2, $3, $4, $5) RETURNING id';
    const values = [product_sku, name_produc, unit_price, id_supplier, id_category];
    try {
        const response = await pool.query(query, values);
        return response.rows[0];
    } catch (error) {
        console.error('Error creating product:', error);
        throw error;
    }
};

/** Delete product */
export const deleteProduct = async (id) => {
    const query = 'DELETE FROM jenn_prueba.products WHERE id = $1';
    const values = [id];
    try {
        const response = await pool.query(query, values);
        return response;
    } catch (error) {
        console.error(`Error delete product:', ${error}`);
        throw error;
    }
};
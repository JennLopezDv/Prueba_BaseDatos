import { pool } from "../config/db/pgconfig.js";

/*Get all suppliers*/
export const getAllSuppliers = async () => {
    const query = `select * from jenn_prueba.supplier`
    try {
        const response = await pool.query(query);
        return response.rows;
    } catch (error) {
        console.error('Error retrieving suppliers:', error);
        throw error;
    }
};

/** Create new supplier */
export const createSupplier = async (name) => {
    const query = 'INSERT INTO jenn_prueba.supplier (name_supplier, email_supplier) VALUES ($1, $2) RETURNING id';
    const values = [name];
    try {
        const response = await pool.query(query, values);
        return response.rows[0];
    } catch (error) {
        console.error('Error creating supplier:', error);
        throw error;
    }
};

/** Delete supplier */
export const deleteSupplier = async (id) => {
    const query = 'DELETE FROM jenn_prueba.supplier WHERE id = $1';
    const values = [id];
    try {
        const response = await pool.query(query, values);
        return response;
    } catch (error) {
        console.error(`Error delete supplier:', ${error}`);
        throw error;
    }
}
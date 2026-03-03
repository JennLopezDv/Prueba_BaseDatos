import { getAllProducts, createProduct, deleteProduct } from '../services/product.service.js';

/*Get all products*/
export const getAll = async (req, res) => {
    try {
        const products = await getAllProducts();
        res.status(200).json({ response: products });
    } catch (error) {
        console.error('Error retrieving products:', error);
        res.status(500).json({ error: error.message });
    }
};

/** Create new product */
export const create = async (req, res) => {
    const { product_sku, name_produc, unit_price, id_supplier, id_category } = req.body;
    try {
        const newProduct = await createProduct(product_sku, name_produc, unit_price, id_supplier, id_category);
        console.log(newProduct)
        if (!newProduct.id) {
            return res.status(500).json({ error: newProduct.error_message });
        }
        res.status(201).json({response: "Product created successfully"});
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ error: error.message });
    }
};

/** Delete product */
export const deleteProd = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await deleteProduct(id);        
        if (!result.rowCount === 0) {
            return res.status(500).json({ error: "The Product could not be removed" });
        }
        res.status(200).json({response: "Product successfully removed"});        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
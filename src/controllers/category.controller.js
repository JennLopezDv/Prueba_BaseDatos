import { getAllCategories, createCategory, deleteCategory } from "../services/category.service.js";

/*Get all categories*/
export const getAll = async (req, res) => {
    try {
        const categories = await getAllCategories();
        res.status(200).json({ response: categories });
    } catch (error) {
        console.error('Error retrieving categories:', error);
        res.status(500).json({ error: error.message });
    }
};

/** Create new category */
export const create = async (req, res) => {
    const { name_category } = req.body;
    try {
        const newCategory = await createCategory(name_category);
        console.log(newCategory)
        if (!newCategory.id_category) {
            return res.status(500).json({ error: newCategory.error_message });
        }
        res.status(201).json({response: "Category created successfully"});
    } catch (error) {
        console.error('Error creating category:', error);
        res.status(500).json({ error: error.message });
    }
};

/** Delete category */
export const deleteCatg = async (req, res) => {
    const { id_category } = req.params;
    try {
        const result = await deleteCategory(id_category);        
        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Category not found" });
        }
        res.status(200).json({response: "Category successfully removed"});        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

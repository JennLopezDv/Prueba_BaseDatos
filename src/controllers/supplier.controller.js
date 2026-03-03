import { getAllSuppliers, createSupplier, deleteSupplier  } from '../services/supplier.service.js'

/*Get all suppliers*/
export const getAll = async (req, res) => {
    try {
        const supplier = await getAllSuppliers();
        res.status(200).json({ response: supplier });
    } catch (error) {
        console.error('Error obtaining suppliers:', error);
        res.status(500).json({ error: error.message });
    }
};

/** Create new supplier */
export const create = async (req, res) => {
    const { name_supplier, email_supplier } = req.body;
    try {
        const newSupplier = await createSupplier({ name_supplier, email_supplier });
        if (!newSupplier.rowCount === 0) {
            return res.status(500).json({ error: newSupplier.error_message });
        }
        res.status(201).json({response: "Supplier successfully created"});
    } catch (error) {
        console.error('Error creating the provider:', error);
        res.status(500).json({ error: error.message });
    }
};

/** Delete supplier */
export const deleteSup = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await deleteSupplier(id);        
        if (!result.rowCount === 0) {
            return res.status(500).json({ error: "The provider could not be removed" });
        }
        res.status(200).json({response: "Supplier successfully removed"});        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
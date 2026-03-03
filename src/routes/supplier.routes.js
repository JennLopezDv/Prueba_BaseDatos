import { Router } from "express";
import { getAll, create, deleteSup } from "../controllers/supplier.controller.js";

export const suppliersRoutes = Router();

suppliersRoutes.get('/', getAll)
suppliersRoutes.post('/', create)
suppliersRoutes.delete('/:id', deleteSup)
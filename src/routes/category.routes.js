import { Router } from "express";
import { getAll, create, deleteCatg } from "../controllers/category.controller.js";

export const categoriesRoutes = Router();

categoriesRoutes.get('/', getAll)
categoriesRoutes.post('/', create)
categoriesRoutes.delete('/:id_category', deleteCatg)
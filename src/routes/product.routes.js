import { Router } from "express";
import { getAll, create, deleteProd } from "../controllers/product.controllers.js";

export const productsRoutes = Router();

productsRoutes.get('/', getAll)
productsRoutes.post('/', create)
productsRoutes.delete('/:id', deleteProd)
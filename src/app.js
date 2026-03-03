import express from 'express';

import { categoriesRoutes } from './routes/category.routes.js';
import { suppliersRoutes } from './routes/supplier.routes.js';
import { productsRoutes } from './routes/product.routes.js'


const app = express();
app.use(express.json());

app.use('/categories', categoriesRoutes);
app.use('/suppliers', suppliersRoutes);
app.use('/products', productsRoutes);


export default app;
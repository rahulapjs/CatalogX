import { Express } from 'express';
import productRoutes from './modules/products/product.routes';

export function registerRoutes(app: Express) {
  app.use('/products', productRoutes);
}

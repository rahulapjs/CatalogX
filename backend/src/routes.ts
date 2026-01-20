import { Express } from 'express';
import productRoutes from './modules/products/product.routes';
import authRoutes from './modules/auth/auth.routes';

export function registerRoutes(app: Express) {
    app.use('/products', productRoutes);
    app.use('/auth', authRoutes);
}

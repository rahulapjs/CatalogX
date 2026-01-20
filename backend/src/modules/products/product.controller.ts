import { Request, Response } from 'express';
import { ProductService } from './product.service';

export class ProductController {
  static async list(req: Request, res: Response) {
    const {
      page = '1',
      limit = '20',
      sort = 'created_at',
      order = 'desc',
      category,
    } = req.query;

    const products = await ProductService.getProducts({
      page: Number(page),
      limit: Number(limit),
      sort: sort as any,
      order: order as any,
      category: category as string | undefined,
    });

    res.json(products);
  }

  static async getById(req: Request, res: Response) {
    const product = await ProductService.getProductById(
      Number(req.params.id)
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  }

  static async create(req: Request, res: Response) {
    const product = await ProductService.createProduct(req.body);
    res.status(201).json(product);
  }

  static async update(req: Request, res: Response) {
    const product = await ProductService.updateProduct(
      Number(req.params.id),
      req.body
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  }

  static async remove(req: Request, res: Response) {
    await ProductService.deleteProduct(Number(req.params.id));
    res.status(204).send();
  }
}

import { ProductRepository } from './product.repository';
import { Product, ProductListParams } from './product.types';
import { getCache, setCache, deleteByPattern, deleteCache } from '../../utils/cache';
import { CACHE_TTL } from '../../utils/constants';

export class ProductService {
  static buildListCacheKey(params: ProductListParams): string {
    const { page, limit, sort, order, category } = params;
    return `products:list:page=${page}:limit=${limit}:sort=${sort}:${order}:category=${category || 'all'}`;
  }

  static async getProductById(id: number): Promise<Product | null> {
    const cacheKey = `product:detail:${id}`;

    const cached = await getCache<Product>(cacheKey);
    if (cached) return cached;

    const product = await ProductRepository.findById(id);
    if (!product) return null;

    await setCache(cacheKey, product, CACHE_TTL.PRODUCT_DETAIL);
    return product;
  }

  static async getProducts(params: ProductListParams): Promise<Product[]> {
    const cacheKey = this.buildListCacheKey(params);

    const cached = await getCache<Product[]>(cacheKey);
    if (cached) return cached;

    const products = await ProductRepository.findAll(params);

    await setCache(cacheKey, products, CACHE_TTL.PRODUCT_LIST);
    return products;
  }

  static async createProduct(data: {
    name: string;
    price: number;
    category: string;
  }): Promise<Product> {
    const product = await ProductRepository.create(data);

    // Invalidate all product lists
    await deleteByPattern('products:list:*');

    return product;
  }

  static async updateProduct(
    id: number,
    data: Partial<{ name: string; price: number; category: string }>
  ): Promise<Product | null> {
    const product = await ProductRepository.update(id, data);

    if (product) {
      await deleteCache(`product:detail:${id}`);
      await deleteByPattern('products:list:*');
    }

    return product;
  }

  static async deleteProduct(id: number): Promise<void> {
    await ProductRepository.deactivate(id);

    await deleteCache(`product:detail:${id}`);
    await deleteByPattern('products:list:*');
  }
}

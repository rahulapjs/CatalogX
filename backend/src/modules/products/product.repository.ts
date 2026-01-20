import { db } from '../../config/db';
import { Product, ProductListParams } from './product.types';

export class ProductRepository {
    static async findById(id: number): Promise<Product | null> {
        const result = await db.query<Product>(
            `SELECT *
       FROM products
       WHERE id = $1 AND is_active = true`,
            [id]
        );

        return result.rows[0] || null;
    }

    static async findAll(params: ProductListParams): Promise<Product[]> {
        const { page, limit, sort, order, category } = params;

        const offset = (page - 1) * limit;
        const values: any[] = [];
        let whereClause = 'WHERE is_active = true';

        if (category) {
            values.push(category);
            whereClause += ` AND category = $${values.length}`;
        }

        const query = `
      SELECT id, name, price, category, created_at
      FROM products
      ${whereClause}
      ORDER BY ${sort} ${order}
      LIMIT $${values.length + 1}
      OFFSET $${values.length + 2}
    `;

        values.push(limit, offset);

        const result = await db.query<Product>(query, values);
        return result.rows;
    }

    static async create(data: { name: string; price: number; category: string }): Promise<Product> {
        const result = await db.query<Product>(
            `INSERT INTO products (name, price, category)
       VALUES ($1, $2, $3)
       RETURNING *`,
            [data.name, data.price, data.category]
        );

        return result.rows[0];
    }

    static async update(
        id: number,
        data: Partial<{ name: string; price: number; category: string }>
    ) {
        const fields = [];
        const values = [];
        let idx = 1;

        for (const key in data) {
            fields.push(`${key} = $${idx++}`);
            values.push((data as any)[key]);
        }

        if (!fields.length) return null;

        values.push(id);

        const result = await db.query<Product>(
            `UPDATE products
       SET ${fields.join(', ')}, updated_at = NOW()
       WHERE id = $${idx}
       RETURNING *`,
            values
        );

        return result.rows[0] || null;
    }

    static async deactivate(id: number): Promise<void> {
        await db.query(
            `UPDATE products
       SET is_active = false
       WHERE id = $1`,
            [id]
        );
    }
}

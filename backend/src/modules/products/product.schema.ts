import { z } from 'zod';

export const listProductsSchema = z.object({
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    sort: z.enum(['price', 'created_at']).optional(),
    order: z.enum(['asc', 'desc']).optional(),
    category: z.string().optional(),
  }),
});

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    price: z.number().positive(),
    category: z.string().min(1),
  }),
});

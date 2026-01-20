import { Router } from 'express';
import { ProductController } from './product.controller';
import { validate } from '../../middleware/validate';
import { requireAuth } from '../../middleware/auth';
import {
  listProductsSchema,
  createProductSchema,
} from './product.schema';

const router = Router();

router.get('/', validate(listProductsSchema), ProductController.list);
router.get('/:id', ProductController.getById);

router.post(
  '/',
  requireAuth,
  validate(createProductSchema),
  ProductController.create
);

router.put('/:id', requireAuth, ProductController.update);
router.delete('/:id', requireAuth, ProductController.remove);

export default router;

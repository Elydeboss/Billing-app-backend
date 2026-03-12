import express from 'express';
import * as productController from '../controllers/productController';
import { rateLimiter } from '../middleware/rateLimiter';

const router = express.Router();

router.get('/', rateLimiter, productController.getAllProducts);
router.get('/:id', rateLimiter, productController.getProductById);
router.get('/barcode/:barcode', rateLimiter, productController.getProductByBarcode);
router.post('/', rateLimiter, productController.createProduct);
router.put('/:id', rateLimiter, productController.updateProduct);
router.delete('/:id', rateLimiter, productController.deleteProduct);
router.post('/sync', rateLimiter, productController.syncProducts);

export default router;

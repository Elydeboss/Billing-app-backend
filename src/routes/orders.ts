import express from 'express';
import * as orderController from '../controllers/orderController';
import { rateLimiter } from '../middleware/rateLimiter';

const router = express.Router();

router.get('/', rateLimiter, orderController.getAllOrders);
router.get('/:id', rateLimiter, orderController.getOrderById);
router.post('/', rateLimiter, orderController.createOrder);
router.post('/sync', rateLimiter, orderController.syncOrders);

export default router;

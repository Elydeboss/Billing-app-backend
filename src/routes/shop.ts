import express from 'express';
import * as shopController from '../controllers/shopController';
import { rateLimiter } from '../middleware/rateLimiter';

const router = express.Router();

router.get('/', rateLimiter, shopController.getShopSettings);
router.put('/', rateLimiter, shopController.updateShopSettings);

export default router;

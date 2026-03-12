import express from 'express';
import { Request, Response } from 'express';

const router = express.Router();

router.get('/health', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Billing App API is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;

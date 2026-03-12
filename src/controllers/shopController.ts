import { Request, Response, NextFunction } from 'express';
import Shop from '../models/Shop';

export const getShopSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let shop = await Shop.findOne();

    if (!shop) {
      shop = await Shop.create({
        name: 'My Shop',
        address: '123 Main St',
        phone: '555-0100',
        taxRate: 0,
        currency: 'USD',
      });
    }

    res.json({
      success: true,
      data: shop,
    });
  } catch (error) {
    next(error);
  }
};

export const updateShopSettings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let shop = await Shop.findOne();

    if (shop) {
      shop = await Shop.findByIdAndUpdate(shop._id, req.body, {
        new: true,
        runValidators: true,
      });
    } else {
      shop = await Shop.create(req.body);
    }

    res.json({
      success: true,
      data: shop,
    });
  } catch (error) {
    next(error);
  }
};

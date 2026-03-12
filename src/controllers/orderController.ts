import { Request, Response, NextFunction } from 'express';
import Order from '../models/Order';
import Product from '../models/Product';
import mongoose from 'mongoose';

const mongooseInstance = mongoose as any;

export const getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 10, status, paymentStatus } = req.query;

    const query: any = {};
    
    if (status) {
      query.status = status;
    }

    if (paymentStatus) {
      query.paymentStatus = paymentStatus;
    }

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  const session = await mongoose.connection.startSession();
  session.startTransaction();

  try {
    const { items, paymentMethod, taxRate } = req.body;

    let subtotal = 0;
    let tax = 0;

    const processedItems = await Promise.all(
      items.map(async (item: any) => {
        const product = await Product.findById(item.productId);
        if (!product) {
          throw new Error(`Product ${item.productId} not found`);
        }

        const itemSubtotal = product.price * item.quantity;
        const itemTax = itemSubtotal * (product.taxRate / 100);

        subtotal += itemSubtotal;
        tax += itemTax;

        return {
          productId: product._id,
          name: product.name,
          barcode: product.barcode,
          price: product.price,
          quantity: item.quantity,
          tax: itemTax,
          subtotal: itemSubtotal,
        };
      })
    );

    const total = subtotal + tax;

    const order = await Order.create(
      [
        {
          orderId: `ORD${Date.now()}`,
          items: processedItems,
          subtotal,
          tax,
          total,
          paymentMethod,
          paymentStatus: 'paid',
          status: 'completed',
        },
      ],
      { session }
    );

    await Product.updateMany(
      { _id: { $in: items.map((item: any) => item.productId) } },
      { $inc: { quantity: -1 } },
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({
      success: true,
      data: order[0],
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    next(error);
  }
};

export const syncOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orders } = req.body;

    const syncPromises = orders.map(async (order: any) => {
      if (order._id) {
        return Order.findByIdAndUpdate(order._id, order, {
          new: true,
          upsert: true,
        });
      }
      return Order.create(order);
    });

    const syncedOrders = await Promise.all(syncPromises);

    res.json({
      success: true,
      data: syncedOrders,
    });
  } catch (error) {
    next(error);
  }
};

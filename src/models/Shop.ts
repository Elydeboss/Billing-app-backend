import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IShop extends Document {
  name: string;
  address: string;
  phone: string;
  email?: string;
  logo?: string;
  taxRate: number;
  currency: string;
  receiptHeader?: string;
  receiptFooter?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ShopSchema = new Schema<IShop>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    logo: {
      type: String,
    },
    taxRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    receiptHeader: {
      type: String,
    },
    receiptFooter: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Shop: Model<IShop> = mongoose.models.Shop || mongoose.model<IShop>('Shop', ShopSchema);

export default Shop;

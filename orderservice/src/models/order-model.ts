import mongoose, { Document, Schema } from "mongoose";

export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  DELIVERED = "delivered",
}


export interface IOrderItem {
  productId: string;
  name?: string;
  price: number;
  quantity: number;
}

export interface IOrder extends Document {
  userId: string;
  items: IOrderItem[];
  total: number;
  status: OrderStatus;
  shippingAddress?: string;
  paymentId?: string;
}


const OrderItemSchema = new Schema<IOrderItem>({
  productId: { type: String, required: true },
  name: { type: String },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
});

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: String, required: true },
    items: { type: [OrderItemSchema], required: true },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: Object.values(OrderStatus),
      default: OrderStatus.PENDING,
    },
    shippingAddress: { type: String },
    paymentId: { type: String },
  },
  { timestamps: true }
);

// 3️⃣ Export model with type
export const Order = mongoose.model<IOrder>("Order", OrderSchema);

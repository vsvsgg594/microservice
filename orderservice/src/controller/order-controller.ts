import { Request, Response } from "express";
import {OrderService} from "../service/order-service";

export const createOrder = async (req: any, res: Response) => {
  try {
    const user = req.user;
    const { items, shippingAddress } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order must contain items" });
    }

    const order = await OrderService.createOrder(user.userId, items, shippingAddress);
    return res.json({ success: true, data: order });
  } catch (err: any) {
    console.error("Create order error:", err.message || err);
    return res.status(400).json({ success: false, message: err.message || "Failed to create order" });
  }
};

export const getMyOrders = async (req: any, res: Response) => {
  const user = req.user;
  const orders = await OrderService.getUserOrders(user.userId);
  return res.json({ success: true, data: orders });
};

export const getOrder = async (req: any, res: Response) => {
  const order = await OrderService.getOrderById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  return res.json({ success: true, data: order });
};

export const updateStatus = async (req: any, res: Response) => {
  try {
    const { status } = req.body;
    const updated = await OrderService.updateOrderStatus(req.params.id, status);
    return res.json({ success: true, data: updated });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

import {Router} from "express";
import {createOrder, getMyOrders, getOrder,updateStatus} from "../controller/order-controller";
import { authMiddleware } from "../middleware/auth-middleware";

const router=Router();

router.post("/orders", authMiddleware, createOrder);
router.get("/orders", authMiddleware, getMyOrders);
router.get("/orders/:id", authMiddleware, getOrder);
router.patch("/orders/:id/status", authMiddleware, updateStatus);

export default router;
import express from "express";
import orderRoutes from "./roder-routes";

const router=express.Router();

router.use("/api/order",orderRoutes);

export default router;
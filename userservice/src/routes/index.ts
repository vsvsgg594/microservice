import userRouter from "./user-routes";
import express from "express";

const router = express.Router();

router.use("/api/auth", userRouter);
export default router;
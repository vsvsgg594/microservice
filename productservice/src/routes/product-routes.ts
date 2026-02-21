import { Router } from "express";
import { ProductController } from "../controllers/product-controller";
import { authMiddleware } from "../middleware/auth-middleware";

const router = Router();
router.post("/",authMiddleware,ProductController.createProduct);
router.get("/",ProductController.getProduct);
router.delete("/:id",authMiddleware,ProductController.deleteProdcut);
router.get("/:id",ProductController.getAllProduct);

export default router;

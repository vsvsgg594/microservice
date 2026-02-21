import { UserController } from "../controllers/user-controller";
import {Router} from "express";

const router= Router();

router.post("/register", UserController.registerUser);
router.post("/login",UserController.loginUser);

export default router;
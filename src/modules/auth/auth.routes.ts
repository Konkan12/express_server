import { Router} from "express";
import { authControllers } from "./auth.controller";

const router = Router()

// http://localhost:8000/auth/loging
router.post("/login",authControllers.loginUser);

export const authRoutes = router;
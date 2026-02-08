import { Router } from "express";
import { register, login, refreshToken } from "../controllers/AuthController";
import { validate } from "../middleware/validator.middleware";
import { validateRegister, validateLogin, validateRefreshToken } from "../validators/auth.validator";

const router = Router();

router.post("/register", validate(validateRegister), register);
router.post("/login", validate(validateLogin), login);
router.post("/refresh-token", validate(validateRefreshToken), refreshToken);

export default router;


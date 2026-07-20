import { Router } from "express";
import { login, signUp, logout } from "../controllers/auth.controller.js";
import { loginValidation, signUpValidation } from "../validations/user.validate.js";
import validate from "../middlewares/validate.middleware.js";

const router = Router();

router.post("/signup", signUpValidation, validate, signUp);
router.post("/login", loginValidation, validate, login);
router.post("/logout", logout);

export default router;

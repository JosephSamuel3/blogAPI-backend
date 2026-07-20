import { Router } from "express";
import { getProfile, updateProfile, changePassword } from "../controllers/user.controller.js";
import { updateProfileValidation, changePasswordValidation } from "../validations/user.validate.js";
import validate from "../middlewares/validate.middleware.js";
import authToken from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authToken);

router.get("/me", getProfile);
router.patch("/me", updateProfileValidation, validate, updateProfile);
router.patch("/me/password", changePasswordValidation, validate, changePassword);

export default router;

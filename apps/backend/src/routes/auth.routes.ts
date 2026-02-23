import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { checkProvidedParamsMiddleware } from "../middlewares/checkProvidedParams.middleware";
import { body } from "express-validator";

const router = Router();

router.post(
  "/login",
  [body("email").isEmail(), body("password").isString().notEmpty()],
  checkProvidedParamsMiddleware,
  authController.login,
);

export default router;

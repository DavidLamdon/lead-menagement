import { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service";

export class AuthController {
  //didnt do async because credentials are hardcoded
  public login = (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;

      const token = authService.login(email, password);

      res.json({ token });
    } catch (error) {
      res.status(401).json({
        message: "Invalid email or password",
      });
    }
  };
}

export const authController = new AuthController();

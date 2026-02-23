import jwt from "jsonwebtoken";
import { env } from "../config/env";

export class AuthService {
  public login(email: string, password: string) {
    if (email !== env.adminEmail || password !== env.adminPassword) {
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign({ email, role: "admin" }, env.jwtSecret, {
      expiresIn: "1d",
    });

    return token;
  }
}

export const authService = new AuthService();

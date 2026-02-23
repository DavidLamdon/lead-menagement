import { Response } from "express";
import { AppError } from "../libs/types/appError.types";

export function errorHandlerMiddleware(err: unknown, res: Response) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  return res.status(500).json({
    message: "Internal server error",
  });
}

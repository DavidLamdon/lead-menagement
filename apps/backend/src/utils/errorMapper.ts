import { AppError } from "../libs/types/appError.types";

export function mapPostgresError(err: any): AppError {
  switch (err.code) {
    case "23505":
      return new AppError(409, "Resource already exists", "UNIQUE_VIOLATION");

    case "23503":
      return new AppError(
        409,
        "Related resource not found",
        "FOREIGN_KEY_VIOLATION",
      );

    case "23502":
      return new AppError(
        400,
        "Required field is missing",
        "NOT_NULL_VIOLATION",
      );

    default:
      return new AppError(500, "Internal server error", "UNKNOWN_DB_ERROR");
  }
}

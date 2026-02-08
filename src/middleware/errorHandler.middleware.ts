import { Request, Response, NextFunction } from "express";
import { sendError } from "../helpers/response.helper";
import { HTTP_STATUS, ERROR_MESSAGES } from "../constants";

/**
 * Global error handler middleware
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): Response => {
  console.error("Error:", err);

  // Handle specific error types
  if (err.name === "ValidationError") {
    return sendError(res, err.message, HTTP_STATUS.BAD_REQUEST);
  }

  if (err.name === "CastError") {
    return sendError(res, "Invalid ID format", HTTP_STATUS.BAD_REQUEST);
  }

  if (err.name === "MongoServerError" && (err as any).code === 11000) {
    return sendError(res, "Duplicate field value", HTTP_STATUS.BAD_REQUEST);
  }

  // Default error
  return sendError(
    res,
    err.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
    HTTP_STATUS.INTERNAL_SERVER_ERROR
  );
};

/**
 * 404 Not Found handler
 */
export const notFoundHandler = (req: Request, res: Response): Response => {
  return sendError(
    res,
    `${ERROR_MESSAGES.ROUTE_NOT_FOUND}: ${req.originalUrl}`,
    HTTP_STATUS.NOT_FOUND
  );
};


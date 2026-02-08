import { Response } from "express";
import { ApiResponse } from "../types";
import { HTTP_STATUS, ERROR_MESSAGES, SUCCESS_MESSAGES } from "../constants";

/**
 * Send success response
 */
export const sendSuccess = <T>(
  res: Response,
  data: T,
  message: string = "Success",
  statusCode: number = HTTP_STATUS.OK
): Response => {
  const response: ApiResponse<T> = {
    status: "SUCCESS",
    message,
    data,
  };
  return res.status(statusCode).json(response);
};

/**
 * Send error response
 */
export const sendError = (
  res: Response,
  message: string = ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
  statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  data: any = null
): Response => {
  const response: ApiResponse = {
    status: "ERROR",
    message,
    data,
  };
  return res.status(statusCode).json(response);
};

/**
 * Send validation error response
 */
export const sendValidationError = (
  res: Response,
  message: string,
  data: any = null
): Response => {
  return sendError(res, message, HTTP_STATUS.BAD_REQUEST, data);
};

/**
 * Send unauthorized error response
 */
export const sendUnauthorized = (
  res: Response,
  message: string = ERROR_MESSAGES.INVALID_CREDENTIALS
): Response => {
  return sendError(res, message, HTTP_STATUS.UNAUTHORIZED);
};

/**
 * Send not found error response
 */
export const sendNotFound = (
  res: Response,
  message: string = ERROR_MESSAGES.ROUTE_NOT_FOUND
): Response => {
  return sendError(res, message, HTTP_STATUS.NOT_FOUND);
};


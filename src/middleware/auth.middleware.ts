import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../types/auth.types";
import { verifyAccessToken } from "../helpers/jwt.helper";
import { sendUnauthorized, sendError } from "../helpers/response.helper";
import { ERROR_MESSAGES, HTTP_STATUS } from "../constants";

/**
 * Authentication middleware
 * Verifies JWT token and attaches user info to request
 */
export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      sendUnauthorized(res, ERROR_MESSAGES.TOKEN_REQUIRED);
      return;
    }

    const token = authHeader.substring(7); // Remove "Bearer " prefix

    // Verify token
    const decoded = verifyAccessToken(token);

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
    };

    next();
  } catch (error: any) {
    sendError(
      res,
      error.message || ERROR_MESSAGES.INVALID_TOKEN,
      HTTP_STATUS.UNAUTHORIZED
    );
  }
};


import { Response } from "express";
import { RegisterRequest, LoginRequest, RefreshTokenRequest } from "../types/auth.types";
import { AuthService } from "../services/AuthService";
import { validateRegister, validateLogin, validateRefreshToken } from "../validators/auth.validator";
import { sendSuccess, sendError, sendValidationError, sendUnauthorized } from "../helpers/response.helper";
import { HTTP_STATUS, SUCCESS_MESSAGES } from "../constants";

/**
 * Register User
 */
export const register = async (req: RegisterRequest, res: Response): Promise<Response> => {
  try {
    // Validate request
    const validation = validateRegister(req);
    if (!validation.isValid) {
      return sendValidationError(res, validation.error!);
    }

    // Register user
    const result = await AuthService.register(req.body);

    return sendSuccess(
      res,
      result,
      SUCCESS_MESSAGES.USER_REGISTERED,
      HTTP_STATUS.CREATED
    );
  } catch (error: any) {
    console.error("Register error:", error);
    
    // Handle specific errors
    if (error.message.includes("already exists")) {
      return sendValidationError(res, error.message);
    }

    return sendError(res, error.message);
  }
};

/**
 * Login User
 */
export const login = async (req: LoginRequest, res: Response): Promise<Response> => {
  try {
    // Validate request
    const validation = validateLogin(req);
    if (!validation.isValid) {
      return sendValidationError(res, validation.error!);
    }

    
    const { email, password } = req.body;

    // Login user
    const result = await AuthService.login(email, password);

    return sendSuccess(res, result, SUCCESS_MESSAGES.LOGIN_SUCCESS);
  } catch (error: any) {
    console.error("Login error:", error);
    
    // Handle authentication errors
    if (error.message.includes("Invalid") || error.message.includes("credentials")) {
      return sendUnauthorized(res, error.message);
    }

    return sendError(res, error.message);
  }
};

/**
 * Refresh Token
 */
export const refreshToken = async (req: RefreshTokenRequest, res: Response): Promise<Response> => {
  try {
    // Validate request
    const validation = validateRefreshToken(req);
    if (!validation.isValid) {
      return sendValidationError(res, validation.error!);
    }

    const { refreshToken } = req.body;

    // Refresh token
    const tokens = await AuthService.refreshToken(refreshToken);

    return sendSuccess(res, tokens, SUCCESS_MESSAGES.TOKEN_REFRESHED);
  } catch (error: any) {
    console.error("Refresh token error:", error);
    
    // Handle token errors
    if (error.message.includes("Invalid") || error.message.includes("expired")) {
      return sendUnauthorized(res, error.message);
    }

    return sendError(res, error.message);
  }
};

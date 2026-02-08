import { RegisterRequest, LoginRequest, RefreshTokenRequest } from "../types/auth.types";
import { ERROR_MESSAGES } from "../constants";

/**
 * Validate register request
 */
export const validateRegister = (req: RegisterRequest): { isValid: boolean; error?: string } => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.REQUIRED_FIELD("name, email, and password"),
    };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.PASSWORD_TOO_SHORT,
    };
  }

  // Basic email validation
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.INVALID_EMAIL,
    };
  }

  return { isValid: true };
};

/**
 * Validate login request
 */
export const validateLogin = (req: LoginRequest): { isValid: boolean; error?: string } => {
  const { email, password } = req.body;

  if (!email || !password) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.REQUIRED_FIELD("email and password"),
    };
  }

  return { isValid: true };
};

/**
 * Validate refresh token request
 */
export const validateRefreshToken = (req: RefreshTokenRequest): { isValid: boolean; error?: string } => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return {
      isValid: false,
      error: ERROR_MESSAGES.REQUIRED_FIELD("refreshToken"),
    };
  }

  return { isValid: true };
};


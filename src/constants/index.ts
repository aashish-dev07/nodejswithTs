// Application constants

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ERROR_MESSAGES = {
  // Auth errors
  INVALID_CREDENTIALS: "Invalid email or password",
  USER_ALREADY_EXISTS: "User with this email already exists",
  TOKEN_REQUIRED: "Authentication token is required",
  INVALID_TOKEN: "Invalid or expired token",
  TOKEN_EXPIRED: "Token has expired",
  
  // Validation errors
  REQUIRED_FIELD: (field: string) => `${field} is required`,
  INVALID_EMAIL: "Please provide a valid email address",
  PASSWORD_TOO_SHORT: "Password must be at least 6 characters",
  
  // General errors
  INTERNAL_SERVER_ERROR: "Internal Server Error",
  ROUTE_NOT_FOUND: "Route not found",
  DATABASE_ERROR: "Database operation failed",
} as const;

export const SUCCESS_MESSAGES = {
  USER_REGISTERED: "User registered successfully",
  LOGIN_SUCCESS: "Login successful",
  TOKEN_REFRESHED: "Token refreshed successfully",
  USER_FETCHED: "Users fetched successfully",
} as const;

export const JWT_CONFIG = {
  ACCESS_TOKEN_EXPIRE: process.env.JWT_EXPIRE || "15m",
  REFRESH_TOKEN_EXPIRE: process.env.JWT_REFRESH_EXPIRE || "7d",
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;


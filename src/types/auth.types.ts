import { Request } from "express";

// Request types
export interface RegisterRequest extends Request {
  body: {
    name: string;
    email: string;
    password: string;
  };
}

export interface LoginRequest extends Request {
  body: {
    email: string;
    password: string;
  };
}

export interface RefreshTokenRequest extends Request {
  body: {
    refreshToken: string;
  };
}

// Response types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  accessToken: string;
  refreshToken: string;
}

// JWT Payload
export interface JWTPayload {
  userId: string;
  iat?: number;
  exp?: number;
}

// Authenticated Request (with user info)
export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
  };
}


import jwt, { JwtPayload } from "jsonwebtoken";
import { JWTPayload } from "../types/auth.types";

/**
 * Generate JWT Access Token
 */
export const generateAccessToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }

  const payload: JWTPayload = { userId };
  
  return jwt.sign(payload, secret, {
    expiresIn: process.env.JWT_EXPIRE || "15m",
  } as any);
};

/**
 * Generate JWT Refresh Token
 */
export const generateRefreshToken = (userId: string): string => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is not defined in environment variables");
  }

  const payload: JWTPayload = { userId };
  
  return jwt.sign(payload, secret, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || "7d",
  } as any);
};

/**
 * Verify JWT Access Token
 */
export const verifyAccessToken = (token: string): JWTPayload => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }

  try {
    const decoded = jwt.verify(token, secret) as JwtPayload;
    return {
      userId: decoded.userId as string,
      iat: decoded.iat,
      exp: decoded.exp,
    };
  } catch (error) {
    throw new Error("Invalid or expired access token");
  }
};

/**
 * Verify JWT Refresh Token
 */
export const verifyRefreshToken = (token: string): JWTPayload => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is not defined in environment variables");
  }

  try {
    const decoded = jwt.verify(token, secret) as JwtPayload;
    return {
      userId: decoded.userId as string,
      iat: decoded.iat,
      exp: decoded.exp,
    };
  } catch (error) {
    throw new Error("Invalid or expired refresh token");
  }
};


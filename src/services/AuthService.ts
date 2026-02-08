import User from "../models/User";
import { AuthResponse, AuthTokens } from "../types/auth.types";
import { CreateUserDto } from "../types/user.types";
import { hashPassword, comparePassword } from "../helpers/password.helper";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../helpers/jwt.helper";
import { ERROR_MESSAGES } from "../constants";

export class AuthService {
  /**
   * Register a new user
   */
  static async register(userData: CreateUserDto): Promise<AuthResponse> {
    const { name, email, password } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error(ERROR_MESSAGES.USER_ALREADY_EXISTS);
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Generate tokens
    const tokens = this.generateTokens(user._id.toString());

    // Save refresh token to database
    user.refreshToken = tokens.refreshToken;
    await user.save();

    return {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
      ...tokens,
    };
  }

  /**
   * Login user
   */
  static async login(email: string, password: string): Promise<AuthResponse> {
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    // Generate tokens
    const tokens = this.generateTokens(user._id.toString());

    // Save refresh token to database
    user.refreshToken = tokens.refreshToken;
    await user.save();

    return {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
      ...tokens,
    };
  }

  /**
   * Refresh access token
   */
  static async refreshToken(refreshToken: string): Promise<AuthTokens> {
    // Verify refresh token
    let decoded;
    try {
      decoded = verifyRefreshToken(refreshToken);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.INVALID_TOKEN);
    }

    // Find user and verify refresh token matches
    const user = await User.findById(decoded.userId);
    if (!user || user.refreshToken !== refreshToken) {
      throw new Error(ERROR_MESSAGES.INVALID_TOKEN);
    }

    // Generate new tokens
    const tokens = this.generateTokens(user._id.toString());

    // Update refresh token in database
    user.refreshToken = tokens.refreshToken;
    await user.save();

    return tokens;
  }

  /**
   * Generate access and refresh tokens
   */
  private static generateTokens(userId: string): AuthTokens {
    return {
      accessToken: generateAccessToken(userId),
      refreshToken: generateRefreshToken(userId),
    };
  }
}


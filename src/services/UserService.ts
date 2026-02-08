import User from "../models/User";
import { UserResponse } from "../types/user.types";

export class UserService {
  /**
   * Get all users
   */
  static async getAllUsers(): Promise<UserResponse[]> {
    const users = await User.find().select("-password -refreshToken");
    
    return users.map((user) => ({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }));
  }

  /**
   * Get user by ID
   */
  static async getUserById(userId: string): Promise<UserResponse | null> {
    const user = await User.findById(userId).select("-password -refreshToken");
    
    if (!user) {
      return null;
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  /**
   * Get user by email
   */
  static async getUserByEmail(email: string): Promise<UserResponse | null> {
    const user = await User.findOne({ email }).select("-password -refreshToken");
    
    if (!user) {
      return null;
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}


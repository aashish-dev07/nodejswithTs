import { Request, Response } from "express";
import { UserService } from "../services/UserService";
import { sendSuccess, sendError, sendNotFound } from "../helpers/response.helper";
import { SUCCESS_MESSAGES } from "../constants";

/**
 * Get all users
 */
export const listUsers = async (req: Request, res: Response): Promise<Response> => {
  try {
    const users = await UserService.getAllUsers();

    return sendSuccess(res, users, SUCCESS_MESSAGES.USER_FETCHED);
  } catch (error: any) {
    console.error("List users error:", error);
    return sendError(res, error.message);
  }
};

/**
 * Get user by ID
 */
export const getUserById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const user = await UserService.getUserById(id);

    if (!user) {
      return sendNotFound(res, "User not found");
    }

    return sendSuccess(res, user, "User fetched successfully");
  } catch (error: any) {
    console.error("Get user error:", error);
    return sendError(res, error.message);
  }
};

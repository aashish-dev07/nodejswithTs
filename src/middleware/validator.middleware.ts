import { Request, Response, NextFunction } from "express";
import { sendValidationError } from "../helpers/response.helper";

/**
 * Generic validator middleware
 */
export const validate = (
  validator: (req: Request) => { isValid: boolean; error?: string }
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = validator(req);
    
    if (!result.isValid) {
      sendValidationError(res, result.error || "Validation failed");
      return;
    }

    next();
  };
};


import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";

export const authorizeRoles = (...allowedRoleIds: number[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userRoleId = req.user.roleId;

    if (!allowedRoleIds.includes(userRoleId)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
};

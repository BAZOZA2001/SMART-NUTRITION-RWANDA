import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { registerSchema, loginSchema } from "../validation/user.schema";

const authService = new AuthService();

export class AuthController {
  static async register(req: Request, res: Response) {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const user = await authService.register(req.body);
    res.status(201).json(user);
  }

  static async login(req: Request, res: Response) {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const result = await authService.login(
      req.body.email,
      req.body.password
    );

    res.json(result);
  }
}

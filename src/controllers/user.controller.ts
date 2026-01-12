import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../database/models/User";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password, roleId } = req.body;

    if (!fullName || !email || !password || !roleId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      roleId,
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        roleId: user.roleId,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create user" });
  }
};

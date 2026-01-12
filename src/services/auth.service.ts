import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../database/models/User";

export class AuthService {
  async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    return User.create({
      ...data,
      password: hashedPassword,
    });
  }
async login(email: string, password: string) {
  const user = await User.findOne({
    where: { email },
    include: ["role"],
  });

  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(
    password,
    user.getDataValue("password")
  );

  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign(
    {
      id: user.getDataValue("id"),
      role: user.getDataValue("role")?.name,
    },
    process.env.JWT_SECRET!,
    { expiresIn: "1d" }
  );

  return { token, user };
}

}

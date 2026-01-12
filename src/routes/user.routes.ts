import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";
import { createUser } from "../controllers/user.controller";
import { ROLES } from "../constants/roles";


const router = Router();

router.post(
  "/",
  authenticate,
  authorizeRoles(ROLES.ADMIN),
  createUser
);

export default router;

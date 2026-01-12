import { Router } from "express";
import { ChildController } from "../controllers/ChildController";
import { validate } from "../middlewares/validation.middleware";
import { childSchema } from "../validation/child.schema";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, ChildController.getAll);
router.get("/:id", authenticate, ChildController.getOne);
router.post("/", authenticate, validate(childSchema), ChildController.create);
router.put("/:id", authenticate, validate(childSchema), ChildController.update);
router.delete("/:id", authenticate, ChildController.delete);

export default router;

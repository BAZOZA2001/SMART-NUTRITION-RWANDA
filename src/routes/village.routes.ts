import { Router } from "express";
import { VillageController } from "../controllers/VillageController";
import { validate } from "../middlewares/validation.middleware";
import { createVillageSchema } from "../validation/village.schema";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, VillageController.getAll);
router.get("/:id", authenticate, VillageController.getOne);
router.post("/", authenticate, validate(createVillageSchema), VillageController.create);
router.put("/:id", authenticate, validate(createVillageSchema), VillageController.update);
router.delete("/:id", authenticate, VillageController.delete);

export default router;

import { Router } from "express";
import { SectorController } from "../controllers/SectorController";
import { validate } from "../middlewares/validation.middleware";
import { createSectorSchema } from "../validation/sector.schema";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, SectorController.getAll);
router.get("/:id", authenticate, SectorController.getOne);
router.post("/", authenticate, validate(createSectorSchema), SectorController.create);
router.put("/:id", authenticate, validate(createSectorSchema), SectorController.update);
router.delete("/:id", authenticate, SectorController.delete);

export default router;

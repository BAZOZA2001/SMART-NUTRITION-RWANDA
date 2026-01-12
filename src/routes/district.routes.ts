import { Router } from "express";
import { DistrictController } from "../controllers/DistrictController";
import { validate } from "../middlewares/validation.middleware";
import { createDistrictSchema } from "../validation/district.schema";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, DistrictController.getAll);
router.get("/:id", authenticate, DistrictController.getOne);
router.post("/", authenticate, validate(createDistrictSchema), DistrictController.create);
router.put("/:id", authenticate, validate(createDistrictSchema), DistrictController.update);
router.delete("/:id", authenticate, DistrictController.delete);

export default router;

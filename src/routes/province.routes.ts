import { Router } from "express";
import { ProvinceController } from "../controllers/ProvinceController";
import { validate } from "../middlewares/validation.middleware";
import { createProvinceSchema } from "../validation/province.schema";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, ProvinceController.getAll);
router.get("/:id", authenticate, ProvinceController.getOne);
router.post("/", authenticate, validate(createProvinceSchema), ProvinceController.create);
router.put("/:id", authenticate, validate(createProvinceSchema), ProvinceController.update);
router.delete("/:id", authenticate, ProvinceController.delete);

export default router;

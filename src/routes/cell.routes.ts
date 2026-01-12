import { Router } from "express";
import { CellController } from "../controllers/CellController";
import { validate } from "../middlewares/validation.middleware";
import { cellSchema } from "../validation/cell.schema";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, CellController.getAll);
router.get("/:id", authenticate, CellController.getOne);
router.post("/", authenticate, validate(cellSchema), CellController.create);
router.put("/:id", authenticate, validate(cellSchema), CellController.update);
router.delete("/:id", authenticate, CellController.delete);

export default router;

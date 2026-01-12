import { Router } from "express";
import { AssessmentController } from "../controllers/AssessmentController";
import { validate } from "../middlewares/validation.middleware";
import { assessmentSchema } from "../validation/assessment.schema";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", authenticate, AssessmentController.getAll);
router.get("/:id", authenticate, AssessmentController.getOne);
router.post("/", authenticate, validate(assessmentSchema), AssessmentController.create);
router.put("/:id", authenticate, validate(assessmentSchema), AssessmentController.update);
router.delete("/:id", authenticate, AssessmentController.delete);

export default router;

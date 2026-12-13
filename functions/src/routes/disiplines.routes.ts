import { Router } from "express";
import { DisciplinesController } from "../controllers/disciplines.controller";

const router = Router();

router.post("/import", DisciplinesController.extract);

export default router;
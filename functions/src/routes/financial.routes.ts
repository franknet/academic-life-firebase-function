import { Router } from "express";
import { FinancialController } from "../controllers/financial.controller";

const router = Router();

router.post("/import", FinancialController.extractFinancial);

export default router;
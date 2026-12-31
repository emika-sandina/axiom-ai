import express from "express";
import { validateProblem } from "../controllers/problemValidationController.js";

const router = express.Router();

router.post("/validate-problem", validateProblem);

export default router;

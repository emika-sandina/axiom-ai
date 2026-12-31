import express from "express";
import { reviewCode } from "../controllers/codeReviewController.js";

const router = express.Router();

router.post("/review-code", reviewCode);

export default router;

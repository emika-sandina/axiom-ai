// Import Express
import express from "express";
// Import controller function
import { reviewApproach } from "../controllers/reviewController.js";
// Create router instance
const router = express.Router();
// POST endpoint for reviewing approach
router.post("/review-approach", reviewApproach);
// Export router
export default router;

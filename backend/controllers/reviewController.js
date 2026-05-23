// Import service layer function
import { reviewApproachService } from "../services/reviewService.js";
// Controller to handle approach review requests
export const reviewApproach = async (req, res) => {
  try {
    // Extract request body data
    const { problem, approach } = req.body;
    // Validate required fields
    if (!problem || !approach) {
      return res.status(400).json({
        error: "Problem and approach are required",
      });
    }
    // Call service layer
    const result = await reviewApproachService({
      problem,
      approach,
    });
    // Send successful response
    res.status(200).json(result);
  } catch (error) {
    // Log server errors
    console.error(error);
    // Send error response
    res.status(500).json({
      error: "Failed to review approach",
    });
  }
};

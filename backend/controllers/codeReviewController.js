import { reviewCodeService } from "../services/codeReviewService.js";

export const reviewCode = async (req, res) => {
  try {
    const { problem, approach, code, language } = req.body;

    // Validate required fields
    if (!problem || !approach || !code || !language) {
      return res.status(400).json({
        error: "Problem, approach, code, and language are required",
      });
    }

    // Call service layer
    const result = await reviewCodeService({
      problem,
      approach,
      code,
      language,
    });

    // Send successful response
    res.status(200).json(result);
  } catch (error) {
    // Log server errors
    console.error(error);
    // Send error response
    res.status(500).json({
      error: "Failed to review code",
    });
  }
};

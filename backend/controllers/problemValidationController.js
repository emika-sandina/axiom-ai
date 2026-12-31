import { validateProblemService } from "../services/problemValidationService.js";

export const validateProblem = async (req, res) => {
  const problem = req.body?.problem;

  // Validate required fields
  if (typeof problem !== "string" || !problem.trim()) {
    return res.status(400).json({
      error: "Problem is required",
    });
  }

  try {
    const result = await validateProblemService({ problem: problem.trim() });
    res.status(200).json(result);
  } catch {
    // The service has already logged the error
    res.status(500).json({
      error: "We couldn't check your question. Please try again.",
    });
  }
};

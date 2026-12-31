// Import required packages
import dotenv from "dotenv";
dotenv.config();

import express from "express";

// Import API routes
import reviewRoutes from "./routes/reviewRoutes.js";
import codeReviewRoutes from "./routes/codeReviewRoutes.js";
import problemValidationRoutes from "./routes/problemValidationRoutes.js";

//Import CORS
import cors from "cors";
// Load environment variables from .env
// Initialize Express app
const app = express();

// Use CORS (only allow requests from the frontend)
// Browsers send origins without a trailing slash, so strip it before matching
const frontendUrl = (
  process.env.FRONTEND_URL || "http://localhost:5173"
).replace(/\/+$/, "");
app.use(cors({ origin: frontendUrl }));

// Middleware to parse incoming JSON requests
app.use(express.json());
// Register review routes under /api
app.use("/api", reviewRoutes);
app.use("/api", codeReviewRoutes);
app.use("/api", problemValidationRoutes);
// Define server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

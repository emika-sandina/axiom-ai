// Import required packages
import dotenv from "dotenv";
dotenv.config();

import express from "express";

// Import API routes
import reviewRoutes from "./routes/reviewRoutes.js";
import codeReviewRoutes from "./routes/codeReviewRoutes.js";

//Import CORS
import cors from "cors";
// Load environment variables from .env
// Initialize Express app
const app = express();

// Use CORS (restrict origins via env)
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: corsOrigin }));

// Middleware to parse incoming JSON requests
app.use(express.json());
// Register review routes under /api
app.use("/api", reviewRoutes);
app.use("/api", codeReviewRoutes);
// Define server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

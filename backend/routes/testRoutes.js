import express from "express";
import rateLimiter from "../middleware/rateLimiter.js";

const router = express.Router();

// Limit: 3 requests per minute
router.get("/limited", rateLimiter(3), (req, res) => {
  res.json({
    message: "You can access this route only 3 times per minute"
  });
});

// Limit: 10 requests per minute
router.get("/open", rateLimiter(10), (req, res) => {
  res.json({
    message: "This route allows 10 requests per minute"
  });
});

export default router;

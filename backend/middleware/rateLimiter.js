import RateLimit from "../models/RateLimit.js";

const rateLimiter = (maxRequests = 5) => {
  return async (req, res, next) => {
    try {
      const ip = req.ip;
      const route = req.originalUrl;

      let record = await RateLimit.findOne({ ip, route });

      if (!record) {
        await RateLimit.create({ ip, route });
        return next();
      }

      if (record.count >= maxRequests) {
        return res.status(429).json({
          success: false,
          message: "Too many requests. Please try again later."
        });
      }

      record.count += 1;
      await record.save();

      next();
    } catch (error) {
      console.error("Rate limiter error:", error);
      res.status(500).json({ message: "Server error" });
    }
  };
};

export default rateLimiter;

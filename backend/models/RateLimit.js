import mongoose from "mongoose";

const rateLimitSchema = new mongoose.Schema({
  ip: {
    type: String,
    required: true
  },
  route: {
    type: String,
    required: true
  },
  count: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60   // auto delete after 60 seconds
  }
});

export default mongoose.model("RateLimit", rateLimitSchema);

import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    url: { type: String, required: true },
    timeout: { type: Number, default: 5000 },
    status: {
      type: String,
      enum: ["operational", "degraded", "down", "paused"],
      default: "operational",
    },
    consecutiveFailures: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
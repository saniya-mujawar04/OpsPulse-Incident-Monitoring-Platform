import mongoose from "mongoose";

const healthCheckSchema = new mongoose.Schema(
  {
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    status: {
      type: String,
      enum: ["success", "failure", "timeout"],
      required: true,
    },
    statusCode: {
      type: Number,
      default: null,
    },
    responseTime: {
      type: Number,
      default: 0,
    },
    error: {
      type: String,
      default: null,
    },
    checkedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const HealthCheck = mongoose.model("HealthCheck", healthCheckSchema);

export default HealthCheck;
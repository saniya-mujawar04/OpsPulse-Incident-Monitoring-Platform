import mongoose from "mongoose";

const healthCheckSchema = new mongoose.Schema({
  serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  status: { type: String, enum: ["success", "failure", "timeout"], required: true },
  statusCode: Number,
  responseTime: Number,
  error: String,
  checkedAt: { type: Date, default: Date.now },
});

healthCheckSchema.index({ serviceId: 1, checkedAt: -1 });

export default mongoose.model("HealthCheck", healthCheckSchema);
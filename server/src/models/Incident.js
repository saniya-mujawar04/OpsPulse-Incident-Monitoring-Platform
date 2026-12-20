import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
    title: { type: String, required: true },
    severity: { type: String, enum: ["critical", "high", "medium", "low"], default: "high" },
    status: {
      type: String,
      enum: ["open", "investigating", "identified", "monitoring", "resolved"],
      default: "open",
    },
    resolvedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Incident", incidentSchema);
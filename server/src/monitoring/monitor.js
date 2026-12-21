import HealthCheck from "../models/HealthCheck.js";
import Incident from "../models/Incident.js";
import { checkService } from "./healthChecker.js";

const FAILURE_THRESHOLD = 3;
const SLOW_MS = 2000;

const running = new Set();

export const runCheck = async (service) => {
  const id = service._id.toString();

  if (running.has(id)) {
    return null;
  }

  running.add(id);

  try {
    const result = await checkService(service);

    await HealthCheck.create({
      serviceId: service._id,
      ...result,
    });

    if (result.status === "success") {
      service.consecutiveFailures = 0;

      service.status =
        result.responseTime > SLOW_MS
          ? "degraded"
          : "operational";

      await Incident.updateMany(
        {
          serviceId: service._id,
          status: { $ne: "resolved" },
        },
        {
          status: "resolved",
          resolvedAt: new Date(),
        }
      );
    } else {
      service.consecutiveFailures =
        (service.consecutiveFailures || 0) + 1;

      if (service.consecutiveFailures >= FAILURE_THRESHOLD) {
        service.status = "down";

        const existing = await Incident.findOne({
          serviceId: service._id,
          status: { $ne: "resolved" },
        });

        if (!existing) {
          await Incident.create({
            serviceId: service._id,
            title: `${service.name} is down`,
            severity: "critical",
          });
        }
      }
    }

    await service.save();

    return result;
  } finally {
    running.delete(id);
  }
};

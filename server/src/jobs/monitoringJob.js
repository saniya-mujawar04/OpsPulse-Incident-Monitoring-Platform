import cron from "node-cron";
import Service from "../models/Service.js";
import { runCheck } from "../monitoring/monitor.js";

export const startMonitoringJob = () => {
  cron.schedule("* * * * *", async () => {
    const services = await Service.find({ isActive: true });
    await Promise.all(services.map((s) => runCheck(s)));
  });
  console.log("Monitoring job started (every minute)");
};
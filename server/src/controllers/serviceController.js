import Service from "../models/Service.js";
import HealthCheck from "../models/HealthCheck.js";
import { validateUrl } from "../monitoring/healthChecker.js";
import { runCheck } from "../monitoring/monitor.js";

export const createService = async (req, res) => {
  try {
    const { name, url, timeout } = req.body;
    if (!name || !url) {
      return res.status(400).json({ success: false, message: "name and url are required" });
    }
    await validateUrl(url);
    const service = await Service.create({ name, url, timeout, owner: req.user._id });
    res.status(201).json({ success: true, service });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getServices = async (req, res) => {
  const services = await Service.find({ owner: req.user._id });
  res.json({ success: true, services });
};

export const deleteService = async (req, res) => {
  const service = await Service.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!service) return res.status(404).json({ success: false, message: "Service not found" });
  res.json({ success: true, message: "Service deleted" });
};

export const triggerCheck = async (req, res) => {
  const service = await Service.findOne({ _id: req.params.id, owner: req.user._id });
  if (!service) return res.status(404).json({ success: false, message: "Service not found" });
  const result = await runCheck(service);
  res.json({ success: true, result, status: service.status });
};

export const getHistory = async (req, res) => {
  const service = await Service.findOne({ _id: req.params.id, owner: req.user._id });
  if (!service) return res.status(404).json({ success: false, message: "Service not found" });
  const checks = await HealthCheck.find({ serviceId: service._id }).sort({ checkedAt: -1 }).limit(50);
  res.json({ success: true, checks });
};
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createService, getServices, deleteService, triggerCheck, getHistory,
} from "../controllers/serviceController.js";

const router = express.Router();
router.use(protect);

router.route("/").get(getServices).post(createService);
router.delete("/:id", deleteService);
router.post("/:id/check", triggerCheck);
router.get("/:id/history", getHistory);

export default router;
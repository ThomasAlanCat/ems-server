import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getLeaves,
  addLeave,
  getLeave,
  getLeaveDetail,
  updateLeave,
} from "../controllers/leaveController.js";

const router = express.Router();

router.get("/", getLeaves);
router.get("/:id", getLeave);
router.get("/detail/:id", getLeaveDetail);
router.post("/add", addLeave);
router.put("/:id", updateLeave);

export default router;

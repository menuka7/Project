import express from "express";
import {
  bookDemoClass,
  getDemoClasses,
  updateDemoClass,
} from "../controllers/demoClassController.js";
import { protect } from "../middleware/authMid.js";

const router = express.Router();

router.route("/").post(protect, bookDemoClass).get(protect, getDemoClasses);
router.route("/:id").put(protect, updateDemoClass);

export default router;

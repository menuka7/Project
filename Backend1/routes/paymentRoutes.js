import express from "express";
import { initiatePayment, verifyPayment } from "../controllers/paymentController.js";
import { protect } from "../middleware/authMid.js";

const router = express.Router();

router.post("/initiate", protect, initiatePayment);
router.post("/verify", verifyPayment);

export default router;

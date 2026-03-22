import crypto from "crypto";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";

// Helper: Generate eSewa Signature
const generateEsewaSignature = (secretKey, dataString) => {
  return crypto.createHmac("sha256", secretKey).update(dataString).digest("base64");
};

// @desc    Initiate eSewa Payment
// @route   POST /api/payment/esewa/initiate
// @access  Private
export const initiateEsewa = async (req, res) => {
  try {
    const { courseId } = req.body;
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Check if user already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    });

    if (existingEnrollment && existingEnrollment.paymentStatus === "Completed") {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    const amount = course.fee.toString().replace(/[^0-9]/g, "");
    const transaction_uuid = `${req.user.id}-${courseId}-${Date.now()}`;

    // Use env variables for product code and secret
    const product_code = process.env.ESEWA_PRODUCT_CODE || "EPAYTEST";
    const secret = process.env.ESEWA_SECRET_KEY || "dummySecret";

    // Build signature string
    const dataString = `total_amount=${amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
    const signature = generateEsewaSignature(secret, dataString);

    // Create or update enrollment
    let enrollment = existingEnrollment;
    if (!enrollment) {
      enrollment = new Enrollment({
        student: req.user.id,
        course: courseId,
        paymentMethod: "eSewa",
        paymentStatus: "Pending",
        transactionId: transaction_uuid,
      });
      await enrollment.save();
    } else {
      enrollment.transactionId = transaction_uuid;
      enrollment.paymentStatus = "Pending";
      await enrollment.save();
    }

    // Respond with form data for frontend
    res.status(200).json({
      status: "success",
      formData: {
        amount,
        tax_amount: "0",
        total_amount: amount,
        transaction_uuid,
        product_code,
        product_service_charge: "0",
        product_delivery_charge: "0",
        success_url: `${process.env.FRONTEND_URL}/payment-success`,
        failure_url: `${process.env.FRONTEND_URL}/payment-fail`,
        signed_field_names: "total_amount,transaction_uuid,product_code",
        signature,
      },
      paymentUrl: "https://rc-epay.esewa.com.np/api/epay/main/v2/form", // sandbox endpoint
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Verify eSewa Payment
// @route   POST /api/payment/verify
// @access  Public
export const verifyEsewa = async (req, res) => {
  try {
    const { data } = req.body;
    if (!data) {
      return res.status(400).json({ message: "No payment data provided" });
    }

    // Decode the base64 payload from eSewa
    const decoded = JSON.parse(Buffer.from(data, "base64").toString("utf-8"));
    const { total_amount, transaction_uuid, product_code, signature } = decoded;

    // Recalculate signature using merchant secret
    const secret = process.env.ESEWA_SECRET_KEY;
    if (!secret) {
      return res.status(500).json({ message: "Esewa secret key not configured" });
    }

    const dataString = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
    const recalculatedSignature = generateEsewaSignature(secret, dataString);

    if (signature === recalculatedSignature) {
      // Update enrollment status to Completed
      await Enrollment.findOneAndUpdate(
        { transactionId: transaction_uuid },
        { paymentStatus: "Completed" }
      );

      return res.status(200).json({ message: "Payment verified successfully" });
    } else {
      return res.status(400).json({ message: "Invalid payload signature" });
    }
  } catch (err) {
    return res.status(500).json({ message: "Payment verification failed" });
  }
};

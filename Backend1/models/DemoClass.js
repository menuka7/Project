import mongoose from "mongoose";

const demoClassSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["Scheduled", "Completed", "Cancelled"],
      default: "Scheduled",
    },
    meetingLink: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const DemoClass = mongoose.model("DemoClass", demoClassSchema);

export default DemoClass;

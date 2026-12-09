import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    priority: { type: String, default: "medium" }
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
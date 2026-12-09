
import Task from "../models/Task.js";

const createTask = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    const task = await Task.create({
      title,
      description,
      priority
    });

    return res.status(201).json({
      msg: "Task created successfully",
      data: task
    });
  } catch (error) {
    console.error("Create task error:", error);
    return res.status(500).json({
      msg: "Failed to create task",
      error: error.message
    });
  }
};

export { createTask };

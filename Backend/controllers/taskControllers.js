
const Task = require("../models/taskModel");

const createTask = async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            priority
        });

        res.status(201).json({
            msg: "Task created successfully",
            data: task
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            msg: "Failed to create task",
            error: error.message
        });
    }
};

module.exports = { createTask };

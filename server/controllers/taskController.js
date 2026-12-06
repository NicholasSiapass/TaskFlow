
const mongoose = require('mongoose');
const Task = require('../models/Task');

// GET ALL TASKS BELONGING TO CURRENT USER
const getTasks = async (req, res) => {
    const tasks = await Task.find({
        user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: tasks.length,
        tasks
    });
};

// CREATE TASK
const createTask = async (req, res) => {
    const {
        title,
        description,
        status,
        priority,
        dueDate
    } = req.body;

    const task = await Task.create({
        title,
        description,
        status,
        priority,
        dueDate: dueDate || undefined,
        user: req.user._id
    });

    res.status(201).json({
        success: true,
        message: 'Task created successfully.',
        task
    });
};

// UPDATE TASK
const updateTask = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid task ID.'
        });
    }

    const task = await Task.findOne({
        _id: req.params.id,
        user: req.user._id
    });

    if (!task) {
        return res.status(404).json({
            success: false,
            message: 'Task not found.'
        });
    }

    const allowedFields = [
        'title',
        'description',
        'status',
        'priority',
        'dueDate'
    ];

    allowedFields.forEach(field => {
        if (req.body[field] !== undefined) {
            task[field] = req.body[field] || (
                field === 'dueDate' ? null : req.body[field]
            );
        }
    });

    await task.save();

    res.status(200).json({
        success: true,
        message: 'Task updated successfully.',
        task
    });
};

// DELETE TASK
const deleteTask = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid task ID.'
        });
    }

    const task = await Task.findOne({
        _id: req.params.id,
        user: req.user._id
    });

    if (!task) {
        return res.status(404).json({
            success: false,
            message: 'Task not found.'
        });
    }

    await task.deleteOne();

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully.'
    });
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};

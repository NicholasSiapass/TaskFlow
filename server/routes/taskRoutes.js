
const express = require('express');
const { body, param } = require('express-validator');

const {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');

const router = express.Router();

// Every task endpoint requires authentication.
router.use(protect);

// GET ALL TASKS
router.get('/', getTasks);

// CREATE TASK
router.post(
    '/',
    [
        body('title')
            .trim()
            .isLength({ min: 1, max: 100 })
            .withMessage('Task title is required (maximum 100 characters).'),

        body('description')
            .optional()
            .isString()
            .isLength({ max: 1000 })
            .withMessage('Description cannot exceed 1000 characters.'),

        body('status')
            .optional()
            .isIn(['Pending', 'In Progress', 'Completed'])
            .withMessage('Invalid task status.'),

        body('priority')
            .optional()
            .isIn(['Low', 'Medium', 'High'])
            .withMessage('Invalid task priority.'),

        body('dueDate')
            .optional({ values: 'falsy' })
            .isISO8601()
            .withMessage('Due date must be a valid date.'),

        validate
    ],
    createTask
);

// UPDATE TASK
router.put(
    '/:id',
    [
        param('id')
            .isMongoId()
            .withMessage('Invalid task ID.'),

        body('title')
            .optional()
            .trim()
            .isLength({ min: 1, max: 100 })
            .withMessage('Task title must be between 1 and 100 characters.'),

        body('description')
            .optional()
            .isString()
            .isLength({ max: 1000 })
            .withMessage('Description cannot exceed 1000 characters.'),

        body('status')
            .optional()
            .isIn(['Pending', 'In Progress', 'Completed'])
            .withMessage('Invalid task status.'),

        body('priority')
            .optional()
            .isIn(['Low', 'Medium', 'High'])
            .withMessage('Invalid task priority.'),

        body('dueDate')
            .optional({ values: 'falsy' })
            .isISO8601()
            .withMessage('Due date must be a valid date.'),

        validate
    ],
    updateTask
);

// DELETE TASK
router.delete(
    '/:id',
    [
        param('id')
            .isMongoId()
            .withMessage('Invalid task ID.'),

        validate
    ],
    deleteTask
);

module.exports = router;

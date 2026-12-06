
const express = require('express');
const { body, param } = require('express-validator');

const {
    getUsers,
    getProfile,
    updateProfile,
    deleteUser
} = require('../controllers/userController');

const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const validate = require('../middleware/validate');

const router = express.Router();

// All user routes require authentication.
router.use(protect);

// CURRENT USER PROFILE
router.get('/profile', getProfile);

// UPDATE CURRENT USER PROFILE
router.put(
    '/profile',
    [
        body('name')
            .optional()
            .trim()
            .isLength({ min: 2, max: 50 })
            .withMessage('Name must be between 2 and 50 characters.'),

        body('email')
            .optional()
            .trim()
            .isEmail()
            .withMessage('Enter a valid email address.'),

        validate
    ],
    updateProfile
);

// LIST USERS (ADMIN ONLY)
router.get('/', adminOnly, getUsers);

// DELETE USER (ADMIN ONLY)
router.delete(
    '/:id',
    adminOnly,
    [
        param('id')
            .isMongoId()
            .withMessage('Invalid user ID.'),

        validate
    ],
    deleteUser
);

module.exports = router;

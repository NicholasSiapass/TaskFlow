
const express = require('express');
const { body } = require('express-validator');

const {
    registerUser,
    loginUser
} = require('../controllers/authController');

const validate = require('../middleware/validate');

const router = express.Router();

// REGISTER
router.post(
    '/register',
    [
        body('name')
            .trim()
            .isLength({ min: 2, max: 50 })
            .withMessage('Name must be between 2 and 50 characters.'),

        body('email')
            .trim()
            .isEmail()
            .withMessage('Enter a valid email address.'),

        body('password')
            .isString()
            .isLength({ min: 8, max: 128 })
            .withMessage('Password must be between 8 and 128 characters.'),

        validate
    ],
    registerUser
);

// LOGIN
router.post(
    '/login',
    [
        body('email')
            .trim()
            .isEmail()
            .withMessage('Enter a valid email address.'),

        body('password')
            .isString()
            .notEmpty()
            .withMessage('Password is required.'),

        validate
    ],
    loginUser
);

module.exports = router;

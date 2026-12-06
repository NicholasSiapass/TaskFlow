
const User = require('../models/User');

// GET ALL USERS (ADMIN ONLY)
const getUsers = async (req, res) => {
    const users = await User.find()
        .select('name email role createdAt updatedAt')
        .sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: users.length,
        users
    });
};

// GET CURRENT USER PROFILE
const getProfile = async (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role,
            createdAt: req.user.createdAt
        }
    });
};

// UPDATE CURRENT USER PROFILE
const updateProfile = async (req, res) => {
    const { name, email } = req.body;

    if (name === undefined && email === undefined) {
        return res.status(400).json({
            success: false,
            message: 'Provide a name or email to update.'
        });
    }

    const updates = {};

    if (name !== undefined) {
        updates.name = name.trim();
    }

    if (email !== undefined) {
        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: normalizedEmail,
            _id: { $ne: req.user._id }
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email address is already in use.'
            });
        }

        updates.email = normalizedEmail;
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: updates },
        { new: true, runValidators: true }
    );

    res.status(200).json({
        success: true,
        message: 'Profile updated successfully.',
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
};

// DELETE USER (ADMIN ONLY)
const deleteUser = async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found.'
        });
    }

    if (user._id.equals(req.user._id)) {
        return res.status(400).json({
            success: false,
            message: 'You cannot delete your own administrator account.'
        });
    }

    await User.findByIdAndDelete(user._id);

    // Also remove the deleted user's tasks.
    const Task = require('../models/Task');
    await Task.deleteMany({ user: user._id });

    res.status(200).json({
        success: true,
        message: 'User and associated tasks deleted successfully.'
    });
};

module.exports = {
    getUsers,
    getProfile,
    updateProfile,
    deleteUser
};

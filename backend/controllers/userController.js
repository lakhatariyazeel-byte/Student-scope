const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Get All Users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password");

        res.status(200).json({ users });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get Single User
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ user });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Update User
exports.updateUser = async (req, res) => {
    try {
        const allowed = ["name", "mobile"];
        const updateData = {};

        allowed.forEach(field => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (req.body.password) {
            updateData.password = await bcrypt.hash(
                req.body.password, 10
            );
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Delete User - Admin only route
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
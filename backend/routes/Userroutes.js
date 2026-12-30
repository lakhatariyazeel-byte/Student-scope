const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/Authmiddleware");
const roleMiddleware = require("../middleware/Rolemiddleware");

const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/userController");

router.get("/", authMiddleware, roleMiddleware("superadmin"), getAllUsers);

router.get("/:id", authMiddleware, getUserById);

router.put("/:id", authMiddleware, updateUser);

router.delete("/:id", authMiddleware, roleMiddleware("superadmin"), deleteUser);

module.exports = router;
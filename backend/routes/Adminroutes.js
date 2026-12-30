const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/Authmiddleware");
const roleMiddleware = require("../middleware/Rolemiddleware");

const {
    getDashboard,
    getAdminUsers
} = require("../controllers/adminController");

router.use(authMiddleware, roleMiddleware("superadmin"));

router.get("/dashboard", getDashboard);
router.get("/users", getAdminUsers);

module.exports = router;
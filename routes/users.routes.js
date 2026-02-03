const express = require("express");
const router = express.Router();
const usersController = require("../controllers/users.controller");

// Get all users (admin / employer use)
router.get("/", usersController.getAllUsers);

// Get single user by ID
router.get("/:id", usersController.getUserById);

// Update user profile
router.put("/:id", usersController.updateUser);

module.exports = router;

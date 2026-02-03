const express = require("express");
const router = express.Router();
const applicationsController = require("../controllers/applications.controller");

// Apply for a job
router.post("/apply", applicationsController.applyJob);

// Get applications by job seeker
router.get("/user/:userId", applicationsController.getApplicationsByUser);

// Get applications for a job (employer)
router.get("/job/:jobId", applicationsController.getApplicationsByJob);

module.exports = router;

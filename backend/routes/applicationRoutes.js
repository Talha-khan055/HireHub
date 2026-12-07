
import express from "express";

import {
  applyForJob,
  getMyApplications,
  getEmployerApplications,
  updateApplicationStatus,
} from "../controllers/applicationController.js";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

const router = express.Router();

// Jobseekers can apply for jobs
router.post(
  "/:jobId",
  protect,
  authorize("jobseeker"),
  applyForJob
);

// Jobseekers can view their own applications
router.get(
  "/my-applications",
  protect,
  authorize("jobseeker"),
  getMyApplications
);

// Employers can view applications for their jobs
router.get(
  "/employer",
  protect,
  authorize("employer"),
  getEmployerApplications
);

// Employers can update application status
router.put(
  "/:applicationId/status",
  protect,
  authorize("employer"),
  updateApplicationStatus
);

export default router;

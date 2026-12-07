
import express from "express";

import {
  createJob,
  getAllJobs,
  getEmployerJobs,
  getJobById,
  updateJob,
  deleteJob,
} from "../controllers/jobController.js";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

const router = express.Router();

// Anyone can view all active jobs
router.get("/", getAllJobs);

// Employers can view their own posted jobs
router.get("/my-jobs", protect, authorize("employer"), getEmployerJobs);

// Anyone can view a single job
router.get("/:id", getJobById);

// Only employers can post jobs
router.post("/", protect, authorize("employer"), createJob);

// Only the job owner can update their job
router.put("/:id", protect, authorize("employer"), updateJob);

// Only the job owner can delete their job
router.delete("/:id", protect, authorize("employer"), deleteJob);

export default router;

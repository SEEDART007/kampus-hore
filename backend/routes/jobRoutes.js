const express = require("express");
const router = express.Router();
const jobController = require("../controllers/jobController");
const authMiddleware = require("../middlewares/auth");
const {authorizeRole} = require("../middlewares/role");

/* Public */
router.get("/", jobController.getAllJobs);
router.get("/:id", jobController.getJobById);

/* Recruiter */
router.post(
  "/",
  authMiddleware,
  authorizeRole("recruiter"),
  jobController.createJob
);

router.put(
  "/:id",
  authMiddleware,
  authorizeRole("recruiter"),
  jobController.updateJob
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRole("recruiter"),
  jobController.deleteJob
);

router.get(
  "/recruiter/:id",
  authMiddleware,
  authorizeRole("recruiter"),
  jobController.getRecruiterJobs
);

/* Candidate */
router.post(
  "/:id/apply",
  authMiddleware,
  authorizeRole("candidate"),
  jobController.applyToJob
);

router.get(
  "/candidate/:id",
  authMiddleware,
  authorizeRole("candidate"),
  jobController.getCandidateJobs
);

/* Update Application Status */
router.put(
  "/:id/status",
  authMiddleware,
  authorizeRole("recruiter"),
  jobController.updateApplicationStatus
);

module.exports = router;
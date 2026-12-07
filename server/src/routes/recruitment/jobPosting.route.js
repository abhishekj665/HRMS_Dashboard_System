import express from "express";
import { adminAuth, userAuth } from "../../middlewares/auth.middleware.js";
import * as JobPostingController from "../../controllers/recruitment/jobPosting.controller.js";
import { allowRoles } from "../../middlewares/roleAuth.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { jobPostingUpdateSchema } from "../../validators/forms.validator.js";

const Router = express.Router();

Router.get("/jobs", JobPostingController.getJobs);
Router.get("/job/:orgSlug/:slug", JobPostingController.getJob);

Router.patch(
  "/job-post/:id",
  adminAuth,
  validate(jobPostingUpdateSchema),
  JobPostingController.updateJobPosting,
);
Router.patch(
  "/job-post/active/:id",
  adminAuth,
  JobPostingController.activeJobPosting,
);
Router.get(
  "/job-post/:id",
  userAuth,
  allowRoles("manager", "admin", "employee"),
  JobPostingController.getJobPosting,
);
Router.get(
  "/job-posts",
  userAuth,
  allowRoles("manager", "admin", "employee"),
  JobPostingController.getJobPostings,
);

export const JobPostingRouter = Router;

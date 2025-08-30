import express from "express";
import {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} from "../controllers/doctor.controller.js";
import { uploadCV, uploadAvatar } from "../middlewares/upload.middleware.js";

const router = express.Router();

// ----------------------
// Doctor Routes
// ----------------------

// Create doctor profile with CV + avatar
router.post(
  "/",
  uploadCV.single("bio"),
  uploadAvatar.single("avatar"),
  createDoctor
);

// Get all doctors
router.get("/", getAllDoctors);

// Get single doctor by ID
router.get("/:id", getDoctorById);

// Update doctor profile (can also update CV + avatar)
router.put(
  "/:id",
  uploadCV.single("bio"),
  uploadAvatar.single("avatar"),
  updateDoctor
);

// Delete doctor
router.delete("/:id", deleteDoctor);

export default router;

import express from "express";
import {
  signupDoctor,
  signupPatient,
  login,
} from "../controllers/auth.controller.js";

const router = express.Router();

// ================================
// Auth Routes
// ================================

// Doctor signup
// POST /api/auth/signup/doctor
router.post("/signup/doctor", signupDoctor);

// Patient signup
// POST /api/auth/signup/patient
router.post("/signup/patient", signupPatient);

// Login (shared)
router.post("/login", login);

export default router;

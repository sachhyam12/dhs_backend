// controllers/patient.controller.js
import { Patient } from "../models/patient.models.js";

// Create patient profile
export const createPatient = async (req, res) => {
  try {
    const { name, age, bloodGroup, gender, address, diagnosedWith } = req.body;

    if (!name || !age || !bloodGroup || !gender) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const patient = await Patient.create({
      name,
      age,
      bloodGroup,
      gender,
      address,
      diagnosedWith,
    });

    res.status(201).json({
      message: "Patient created successfully",
      patient,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all patients
export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find().populate(
      "admittedIn",
      "name location"
    );
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single patient by ID
export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).populate(
      "admittedIn",
      "name location"
    );

    if (!patient) return res.status(404).json({ message: "Patient not found" });

    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update patient
export const updatePatient = async (req, res) => {
  try {
    const updates = req.body;
    const patient = await Patient.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    if (!patient) return res.status(404).json({ message: "Patient not found" });

    res.status(200).json({ message: "Patient updated", patient });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete patient
export const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) return res.status(404).json({ message: "Patient not found" });

    res.status(200).json({ message: "Patient deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

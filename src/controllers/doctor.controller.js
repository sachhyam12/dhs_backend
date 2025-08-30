import { Doctor } from "../models/doctor.models.js";

// ================================
// Create doctor profile
// ================================
export const createDoctor = async (req, res) => {
  try {
    const {
      name,
      specialty,
      qualification,
      experienceInYears,
      worksInHospitals,
    } = req.body;

    if (!name || !qualification) {
      return res
        .status(400)
        .json({ message: "Name and qualification are required" });
    }

    let bioFile = null;
    let avatarFile = null;

    if (req.files?.bio) {
      bioFile = req.files.bio[0].path; // CV file
    }
    if (req.files?.avatar) {
      avatarFile = req.files.avatar[0].path; // Profile picture
    }

    const doctor = await Doctor.create({
      name,
      specialty,
      qualification,
      experienceInYears,
      worksInHospitals,
      bio: bioFile,
      avatar: avatarFile,
    });

    res.status(201).json({
      message: "Doctor profile created successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================================
// Get all doctors
// ================================
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate(
      "worksInHospitals",
      "name location"
    );
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================================
// Get doctor by ID
// ================================
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate(
      "worksInHospitals",
      "name location"
    );

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================================
// Update doctor profile
// ================================
export const updateDoctor = async (req, res) => {
  try {
    const updates = req.body;

    if (req.files?.bio) {
      updates.bio = req.files.bio[0].path;
    }
    if (req.files?.avatar) {
      updates.avatar = req.files.avatar[0].path;
    }

    const doctor = await Doctor.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({
      message: "Doctor updated successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================================
// Delete doctor
// ================================
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.status(200).json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

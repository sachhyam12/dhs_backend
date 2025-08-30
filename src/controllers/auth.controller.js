import bcrypt from "bcrypt";
import User, { ROLES } from "../models/user.models.js";
import { Doctor } from "../models/doctor.models.js";
import { Patient } from "../models/patient.models.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

/**
 * Generate access and refresh tokens for a user
 */
const generateAccessAndRefreshTokens = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wrong while generating access and refresh tokens"
    );
  }
};

/**
 * Signup a Doctor
 * Endpoint: POST /api/auth/signup/doctor
 */
export const signupDoctor = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      specialty,
      qualification,
      experienceInYears,
      worksInHospitals,
    } = req.body;

    if (!name || !email || !password || !qualification) {
      return next(
        new ApiError(
          400,
          "Name, email, password and qualification are required"
        )
      );
    }

    const exists = await User.findOne({ email });
    if (exists) return next(new ApiError(409, "Email already in use"));

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: passwordHash,
      role: ROLES.DOCTOR,
      isApproved: false, // doctors need admin approval
    });

    const doctor = await Doctor.create({
      user: user._id,
      specialty: specialty || "General",
      qualification,
      experienceInYears: experienceInYears || 0,
      worksInHospitals: worksInHospitals || [],
    });

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      user._id
    );

    res
      .status(201)
      .json(
        new ApiResponse(
          201,
          { doctor, accessToken, refreshToken },
          "Doctor registered. Await admin approval."
        )
      );
  } catch (err) {
    next(err);
  }
};

/**
 * Signup a Patient
 * Endpoint: POST /api/auth/signup/patient
 */
export const signupPatient = async (req, res, next) => {
  try {
    const { name, email, password, age, gender, bloodGroup, address } =
      req.body;

    if (!name || !email || !password || !age || !gender || !bloodGroup) {
      return next(new ApiError(400, "Missing required patient fields"));
    }

    const exists = await User.findOne({ email });
    if (exists) return next(new ApiError(409, "Email already in use"));

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: passwordHash,
      role: ROLES.PATIENT,
      isApproved: true,
    });

    const patient = await Patient.create({
      user: user._id,
      age,
      gender,
      bloodGroup,
      address,
    });

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      user._id
    );

    res
      .status(201)
      .json(
        new ApiResponse(
          201,
          { patient, accessToken, refreshToken },
          "Patient registered successfully."
        )
      );
  } catch (err) {
    next(err);
  }
};

/**
 * Login (shared for doctor, patient, admin)
 * Endpoint: POST /api/auth/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new ApiError(400, "Email and password are required");
    }

    const user = await User.findOne({ email });
    if (!user) return next(new ApiError(404, "User does not exist"));

    const isMatch = await user.isPasswordCorrect(password);
    if (!isMatch) return next(new ApiError(401, "Invalid credentials"));

    if (user.role === ROLES.DOCTOR && !user.isApproved) {
      return next(new ApiError(403, "Doctor not approved yet"));
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      user._id
    );

    const loggedInUser = await User.findById(user._id).select(
      "-password -refreshToken"
    );

    res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { loggedInUser, accessToken, refreshToken },
          "User logged in successfully"
        )
      );
  } catch (err) {
    next(err);
  }
};

import { ApiError } from "../utils/ApiError";

export const ROLES = {
  ADMIN: "admin",
  DOCTOR: "doctor",
  PATIENT: "patient",
};

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user)
      return res.status(401).json(new ApiError(401, "User unauthenticated"));
    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .json(new ApiError(403, "Forbidden:insufficient role"));
    }
  };
}

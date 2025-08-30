import multer from "multer";
import path from "path";

// ----------------------
// CV Upload Middleware
// ----------------------
const cvStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/cvs");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const cvFileFilter = (req, file, cb) => {
  const allowedTypes = [".pdf", ".doc", ".docx"];
  if (allowedTypes.includes(path.extname(file.originalname).toLowerCase())) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF/DOC files are allowed for CV"));
  }
};

export const uploadCV = multer({
  storage: cvStorage,
  fileFilter: cvFileFilter,
});

// ----------------------
// Avatar Upload Middleware
// ----------------------
const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/avatars");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const avatarFileFilter = (req, file, cb) => {
  const allowedTypes = [".jpg", ".jpeg", ".png", ".gif"];
  if (allowedTypes.includes(path.extname(file.originalname).toLowerCase())) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed for avatar"));
  }
};

export const uploadAvatar = multer({
  storage: avatarStorage,
  fileFilter: avatarFileFilter,
});

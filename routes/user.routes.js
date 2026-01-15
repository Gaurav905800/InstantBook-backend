const express = require("express");
const {
  register,
  login,
  me,
  updateProfile,
} = require("../controllers/user.controller");
const {
  registerValidation,
  loginValidation,
} = require("../middlewares/validation/auth.validation");
const { verifyToken } = require("../middlewares/verifyToken");

const router = express.Router();

router.post("/register", registerValidation, register);

router.post("/login", loginValidation, login);

router.get("/me", verifyToken, me);

router.patch("/update-profile", verifyToken, updateProfile);

module.exports = router;

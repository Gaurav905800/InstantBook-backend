const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateTokens");

exports.register = async (req, res) => {
  try {
    const { username, phone, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exist" });
    }

    const hashPassword = await bcrypt.hash(password, 8);

    const newUser = new User({
      username,
      phone,
      email,
      password: hashPassword,
      role,
    });

    await newUser.save();

    res.status(201).json({
      message: "User register successfully",
      user: {
        id: newUser._id,
        username: newUser.username,
        phone: newUser.phone,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const existUser = await User.findOne({ email }).select("+password");

    if (!existUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (role && role !== existUser.role) {
      return res.status(403).json({ message: "Role does not match" });
    }

    const checkPassword = await bcrypt.compare(password, existUser.password);
    if (!checkPassword) {
      return res.status(401).json({ message: "Password did not match" });
    }
    const showUser = existUser.toObject();
    delete showUser.password;

    const { accessToken, refreshToken } = generateToken(existUser);

    res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
      user: showUser,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.me = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      message: "Welcome!",
      user,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { username, phone, email } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (username !== undefined) user.username = username;
    if (phone !== undefined) user.phone = phone;
    if (email !== undefined) user.email = email;

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        username: user.username,
        phone: user.phone,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

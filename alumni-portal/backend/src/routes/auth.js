const express = require("express");
const router  = express.Router();
const jwt     = require("jsonwebtoken");
const User    = require("../models/User");
const { protect } = require("../middleware/auth");

// ── Helper: sign JWT
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// ── Helper: send token response
const sendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
  user.password = undefined; // strip password

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      _id:         user._id,
      firstName:   user.firstName,
      lastName:    user.lastName,
      email:       user.email,
      role:        user.role,
      isApproved:  user.isApproved,
      batch:       user.batch,
      branch:      user.branch,
      currentCompany:  user.currentCompany,
      currentPosition: user.currentPosition,
      location:    user.location,
      avatar:      user.avatar,
    },
  });
};

// ─────────────────────────────────────────
// POST /api/auth/register
// ─────────────────────────────────────────
router.post("/register", async (req, res) => {
  try {
    const {
      firstName, lastName, email, password,
      role, batch, branch, rollNumber,
      currentCompany, currentPosition, location, linkedIn,
    } = req.body;

    // Prevent direct admin registration via API
    if (role === "admin") {
      return res.status(400).json({ success: false, message: "Cannot self-register as admin." });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ success: false, message: "Email already registered." });
    }

    const user = await User.create({
      firstName, lastName, email, password,
      role: role || "alumni",
      batch, branch, rollNumber,
      currentCompany, currentPosition, location, linkedIn,
      // Students are auto-approved; alumni need admin approval
      isApproved: role === "student",
    });

    sendToken(user, 201, res);
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(". ") });
    }
    console.error(err);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// ─────────────────────────────────────────
// POST /api/auth/login
// ─────────────────────────────────────────
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required." });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials." });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: "Account deactivated. Contact admin." });
    }

    sendToken(user, 200, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// ─────────────────────────────────────────
// GET /api/auth/me  (protected)
// ─────────────────────────────────────────
router.get("/me", protect, async (req, res) => {
  res.json({ success: true, user: req.user });
});

// ─────────────────────────────────────────
// PUT /api/auth/update-profile  (protected)
// ─────────────────────────────────────────
router.put("/update-profile", protect, async (req, res) => {
  try {
    const allowed = [
      "firstName", "lastName", "phone", "batch", "branch",
      "currentCompany", "currentPosition", "location", "linkedIn", "avatar",
    ];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Update failed." });
  }
});

module.exports = router;

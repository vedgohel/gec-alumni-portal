const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ✅ ALL ALUMNI (Directory)
router.get("/alumni", async (req, res) => {
  try {
    const users = await User.find({
      role: "alumni",
      isActive: true
    }).select("-password");

    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ ACHIEVERS ONLY (FIXED)
router.get("/alumni/achievers", async (req, res) => {
  try {
    const users = await User.find({
      role: "alumni",
      isActive: true,
      isApproved: true,
      achievements: { $exists: true, $ne: [] }
    }).select("-password");

    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ SINGLE PROFILE
router.get("/alumni/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) return res.status(404).json({ message: "Not found" });

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
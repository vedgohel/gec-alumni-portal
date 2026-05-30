const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect, restrictTo } = require("../middleware/auth");

// ─────────────────────────────
// 🔐 ALL ADMIN ROUTES SECURED
// ─────────────────────────────
router.use(protect, restrictTo("admin"));

/* ─────────────────────────────
   👥 GET ALL USERS
───────────────────────────── */
router.get("/users", async (req, res) => {
  try {
    const filter = {};

    if (req.query.role) filter.role = req.query.role;

    if (req.query.approved !== undefined) {
      filter.isApproved = req.query.approved === "true";
    }

    const users = await User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ─────────────────────────────
   ➕ ADD NEW ALUMNI (ADMIN ONLY)
───────────────────────────── */
router.post("/users", async (req, res) => {
  try {
    const user = await User.create({
      ...req.body,
      role: "alumni",
      isApproved: true,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: "Alumni created successfully",
      user,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
});

/* ─────────────────────────────
   ✅ APPROVE ALUMNI
───────────────────────────── */
router.patch("/users/:id/approve", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    ).select("-password");

    if (!user)
      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    res.json({
      success: true,
      message: "User approved",
      user,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ─────────────────────────────
   ✏️ UPDATE USER (EDIT ALUMNI)
───────────────────────────── */
router.put("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select("-password");

    if (!user)
      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    res.json({
      success: true,
      message: "User updated",
      user,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ─────────────────────────────
   🔄 TOGGLE ACTIVE STATUS
───────────────────────────── */
router.patch("/users/:id/toggle-active", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user)
      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      success: true,
      message: `User ${user.isActive ? "activated" : "deactivated"}`,
      user,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ─────────────────────────────
   ❌ DELETE USER
───────────────────────────── */
router.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ─────────────────────────────
   📊 STATS DASHBOARD
───────────────────────────── */
router.get("/stats", async (req, res) => {
  try {
    const [total, alumni, students, pending] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "alumni" }),
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "alumni", isApproved: false }),
    ]);

    res.json({
      success: true,
      stats: { total, alumni, students, pending },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
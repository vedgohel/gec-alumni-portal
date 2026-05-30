const express = require("express");
const router  = express.Router();
const Event   = require("../models/Event");
const Job     = require("../models/Job");
const { protect, restrictTo } = require("../middleware/auth");

// ══════════════════════════════════════════
//  EVENTS
// ══════════════════════════════════════════

// GET /api/events — public list
router.get("/events", async (req, res) => {
  try {
    const events = await Event.find({ isPublic: true })
      .populate("createdBy", "firstName lastName")
      .sort({ date: 1 });
    res.json({ success: true, events });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// POST /api/events — admin only
router.post("/events", protect, restrictTo("admin"), async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, event });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// POST /api/events/:id/attend — toggle attendance
router.post("/events/:id/attend", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    const idx = event.attendees.indexOf(req.user._id);
    if (idx === -1) {
      event.attendees.push(req.user._id);
    } else {
      event.attendees.splice(idx, 1);
    }
    await event.save();
    res.json({ success: true, attending: idx === -1, count: event.attendees.length });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// DELETE /api/events/:id — admin only
router.delete("/events/:id", protect, restrictTo("admin"), async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Event deleted." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// ══════════════════════════════════════════
//  JOBS
// ══════════════════════════════════════════

// GET /api/jobs — public list
router.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true })
      .populate("postedBy", "firstName lastName")
      .sort({ createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// POST /api/jobs — alumni or admin
router.post("/jobs", protect, restrictTo("alumni", "admin"), async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json({ success: true, job });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/jobs/:id — owner or admin
router.delete("/jobs/:id", protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: "Job not found." });
    if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }
    await job.deleteOne();
    res.json({ success: true, message: "Job deleted." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error." });
  }
});

module.exports = router;

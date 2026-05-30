const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true },
    company:     { type: String, required: true },
    location:    { type: String },
    type:        { type: String, enum: ["full-time", "part-time", "internship", "contract"], default: "full-time" },
    description: { type: String },
    applyLink:   { type: String },
    postedBy:    { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    isActive:    { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);

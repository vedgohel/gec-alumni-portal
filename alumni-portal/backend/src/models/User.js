const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    // ── Auth
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },

    // ── Role
    role: {
      type: String,
      enum: ["alumni", "student", "admin"],
      default: "alumni",
    },

    // ── Profile
    firstName: { type: String, required: true, trim: true },
    lastName:  { type: String, required: true, trim: true },
    phone:     { type: String, trim: true },
    avatar:    { type: String, default: "" },

    // ── Academic
    batch:      { type: String },
    branch:     { type: String },
    rollNumber: { type: String },

    // ── Professional (alumni)
    currentCompany:  { type: String },
    currentPosition: { type: String },
    location:        { type: String },
    linkedIn:        { type: String },

    // 🆕 ── Achievements (NEW FIELD)
    achievements: [
      {
        title:       { type: String },   // e.g. "Best Engineer Award"
        description: { type: String },   // details
        year:        { type: String },   // e.g. "2024"
      }
    ],

    // ── Status
    isApproved: { type: Boolean, default: false },
    isActive:   { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password helper
userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Virtual: full name
userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

module.exports = mongoose.model("User", userSchema);
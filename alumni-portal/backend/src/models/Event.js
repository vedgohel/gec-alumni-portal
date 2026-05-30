const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true },
    description: { type: String },
    date:        { type: Date, required: true },
    location:    { type: String },
    type:        { type: String, enum: ["reunion", "webinar", "networking", "other"], default: "other" },
    createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    attendees:   [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    isPublic:    { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);

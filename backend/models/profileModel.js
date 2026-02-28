// models/Profile.js
const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    // Candidate fields
    skills: [String],
    experience: Number,
    resumeUrl: String,

    // Recruiter fields
    companyName: String,
    companyDescription: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
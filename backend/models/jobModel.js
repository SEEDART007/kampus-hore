// models/Job.js
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: String,
    salary: Number,

    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    applicants: [
      {
        candidateId: mongoose.Schema.Types.ObjectId,
        status: {
          type: String,
          enum: ["applied", "reviewed", "rejected", "accepted"],
          default: "applied",
        },
        appliedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
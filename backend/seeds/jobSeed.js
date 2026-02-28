require("dotenv").config();
const dbConfig = require("../db/dbConfig");
const Job = require("../models/jobModel");
const User = require("../models/userModel");

const seedJobs = async () => {
  try {
    await dbConfig();

    await Job.deleteMany();

    const recruiters = await User.find({ role: "recruiter" });

    if (recruiters.length === 0) {
      console.log("❌ No recruiters found.");
      process.exit();
    }

    const jobs = [
      {
        title: "Backend Developer",
        description: "Node.js + MongoDB experience required",
        location: "Remote",
        salary: 60000,
        recruiterId: recruiters[0]._id,
      },
      {
        title: "Frontend Developer",
        description: "React.js expert required",
        location: "Bangalore",
        salary: 50000,
        recruiterId: recruiters[1]?._id || recruiters[0]._id,
      },
    ];

    await Job.insertMany(jobs);

    console.log("✅ Jobs seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedJobs();
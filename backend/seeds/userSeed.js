require("dotenv").config();
const mongoose = require("mongoose");
const dbConfig = require("../db/dbConfig");
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const seedUsers = async () => {
  try {
    await dbConfig();

    await User.deleteMany();

    const users = [
      {
        email: "recruiter1@test.com",
        password: await bcrypt.hash("123456", 10),
        role: "recruiter",
      },
      {
        email: "recruiter2@test.com",
        password: await bcrypt.hash("123456", 10),
        role: "recruiter",
      },
      {
        email: "candidate1@test.com",
        password: await bcrypt.hash("123456", 10),
        role: "candidate",
      },
      {
        email: "candidate2@test.com",
        password: await bcrypt.hash("123456", 10),
        role: "candidate",
      },
    ];

    await User.insertMany(users);

    console.log("✅ Users seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedUsers();
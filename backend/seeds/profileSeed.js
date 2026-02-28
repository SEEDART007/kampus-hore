require("dotenv").config();
const dbConfig = require("../db/dbConfig");
const Profile = require("../models/profileModel");
const User = require("../models/userModel");

const seedProfiles = async () => {
  try {
    await dbConfig();

    await Profile.deleteMany();

    const users = await User.find();

    const profiles = users.map((user) => {
      if (user.role === "candidate") {
        return {
          userId: user._id,
          name: user.email.split("@")[0],
          skills: ["Node.js", "MongoDB", "React"],
          experience: 2,
          resumeUrl: "https://example.com/resume.pdf",
        };
      } else {
        return {
          userId: user._id,
          name: user.email.split("@")[0],
          companyName: "Tech Corp",
          companyDescription: "Leading software company",
        };
      }
    });

    await Profile.insertMany(profiles);

    console.log("✅ Profiles seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedProfiles();
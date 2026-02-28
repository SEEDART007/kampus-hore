const Profile = require("../models/profileModel");


exports.createProfile = async (req, res) => {
  try {
    const existingProfile = await Profile.findOne({
      userId: req.user.id,
    });

    if (existingProfile) {
      return res.status(400).json({ message: "Profile already exists" });
    }

    const profile = await Profile.create({
      userId: req.user.id,
      ...req.body,
    });

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      userId: req.params.userId,
    });

    if (!profile)
      return res.status(404).json({ message: "Profile not found" });

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      userId: req.user.id,
    });

    if (!profile)
      return res.status(404).json({ message: "Profile not found" });

    Object.assign(profile, req.body);
    await profile.save();

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      userId: req.user.id,
    });

    if (!profile)
      return res.status(404).json({ message: "Profile not found" });

    await profile.deleteOne();

    res.json({ message: "Profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const Job = require("../models/jobModel");


exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      recruiterId: req.user.id,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getAllJobs = async (req, res) => {
  try {
    const { search, location, minSalary, maxSalary, page = 1, limit = 10 } = req.query;

    const query = {};

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (location) {
      query.location = location;
    }

    if (minSalary || maxSalary) {
      query.salary = {};
      if (minSalary) query.salary.$gte = Number(minSalary);
      if (maxSalary) query.salary.$lte = Number(maxSalary);
    }

    const jobs = await Job.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.recruiterId.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    Object.assign(job, req.body);
    await job.save();

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.recruiterId.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    await job.deleteOne();

    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.applyToJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const alreadyApplied = job.applicants.find(
      (app) => app.candidateId.toString() === req.user.id
    );

    if (alreadyApplied)
      return res.status(400).json({ message: "Already applied" });

    job.applicants.push({ candidateId: req.user.id });
    await job.save();

    res.json({ message: "Applied successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateApplicationStatus = async (req, res) => {
  try {
    const { candidateId, status } = req.body;

    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.recruiterId.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    const applicant = job.applicants.find(
      (app) => app.candidateId.toString() === candidateId
    );

    if (!applicant)
      return res.status(404).json({ message: "Applicant not found" });

    applicant.status = status;
    await job.save();

    res.json({ message: "Application status updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiterId: req.params.id });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getCandidateJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      "applicants.candidateId": req.params.id,
    });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
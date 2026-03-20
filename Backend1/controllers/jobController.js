import Job from "../models/Job.js";

// @desc    Fetch all active jobs
// @route   GET /api/jobs
// @access  Public
export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single job
// @route   GET /api/jobs/:id
// @access  Public
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: "Job not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a job listing
// @route   POST /api/jobs
// @access  Admin
export const createJob = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized to create a job" });
    }

    const {
      title,
      company,
      location,
      description,
      requirements,
      applicationDeadline,
      isActive,
      contactEmail,
      applyUrl
    } = req.body;

    const job = new Job({
      title,
      company,
      location,
      description,
      requirements,
      applicationDeadline,
      isActive,
      contactEmail,
      applyUrl
    });

    const createdJob = await job.save();
    res.status(201).json(createdJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a job listing
// @route   PUT /api/jobs/:id
// @access  Admin
export const updateJob = async (req, res) => {
  try {
     if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized to update a job" });
    }

    const job = await Job.findById(req.params.id);

    if (job) {
      job.title = req.body.title || job.title;
      job.company = req.body.company || job.company;
      job.location = req.body.location || job.location;
      job.description = req.body.description || job.description;
      job.requirements = req.body.requirements || job.requirements;
      job.applicationDeadline = req.body.applicationDeadline || job.applicationDeadline;
      job.isActive = req.body.isActive !== undefined ? req.body.isActive : job.isActive;
      job.contactEmail = req.body.contactEmail || job.contactEmail;
      job.applyUrl = req.body.applyUrl || job.applyUrl;

      const updatedJob = await job.save();
      res.json(updatedJob);
    } else {
      res.status(404).json({ message: "Job not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a job listing
// @route   DELETE /api/jobs/:id
// @access  Admin
export const deleteJob = async (req, res) => {
  try {
     if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized to delete a job" });
    }

    const job = await Job.findById(req.params.id);

    if (job) {
      await job.deleteOne();
      res.json({ message: "Job removed" });
    } else {
      res.status(404).json({ message: "Job not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

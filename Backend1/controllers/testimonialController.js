import Testimonial from "../models/Testimonial.js";

// @desc    Fetch approved testimonials
// @route   GET /api/testimonials
// @access  Public
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ approved: true }).populate("user", "photo");
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch all testimonials (for admin)
// @route   GET /api/testimonials/all
// @access  Admin
export const getAllTestimonials = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized" });
    }
    const testimonials = await Testimonial.find({}).populate("user", "photo name email");
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a testimonial
// @route   POST /api/testimonials
// @access  Private
export const createTestimonial = async (req, res) => {
  try {
    const { name, role, comment, videoUrl } = req.body;

    const testimonial = new Testimonial({
      user: req.user.id,
      name,
      role,
      comment,
      videoUrl,
    });

    const createdTestimonial = await testimonial.save();
    res.status(201).json({ message: "Testimonial submitted for approval", testimonial: createdTestimonial });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve a testimonial
// @route   PUT /api/testimonials/:id/approve
// @access  Admin
export const approveTestimonial = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized" });
    }
    const testimonial = await Testimonial.findById(req.params.id);

    if (testimonial) {
      testimonial.approved = true;
      const updatedTestimonial = await testimonial.save();
      res.json(updatedTestimonial);
    } else {
      res.status(404).json({ message: "Testimonial not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a testimonial
// @route   DELETE /api/testimonials/:id
// @access  Admin
export const deleteTestimonial = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
         return res.status(403).json({ message: "Not authorized" });
    }
    const testimonial = await Testimonial.findById(req.params.id);

    if (testimonial) {
      await testimonial.deleteOne();
      res.json({ message: "Testimonial removed" });
    } else {
      res.status(404).json({ message: "Testimonial not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import Blog from "../models/Blog.js";

// @desc    Fetch all blogs
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).populate("author", "name photo");
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single blog
// @route   GET /api/blogs/:id
// @access  Public
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name photo");
    if (blog) {
      res.json(blog);
    } else {
      res.status(404).json({ message: "Blog not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a blog
// @route   POST /api/blogs
// @access  Private/Admin/Instructor
export const createBlog = async (req, res) => {
  try {
    const { title, content, tags, image, readTime, isPublished } = req.body;

    const blog = new Blog({
      title,
      author: req.user.id,
      content,
      tags,
      image,
      readTime,
      isPublished,
    });

    const createdBlog = await blog.save();
    res.status(201).json(createdBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a blog
// @route   PUT /api/blogs/:id
// @access  Private/Admin/Instructor
export const updateBlog = async (req, res) => {
  try {
    const { title, content, tags, image, readTime, isPublished } = req.body;
    const blog = await Blog.findById(req.params.id);

    if (blog) {
      if (blog.author.toString() !== req.user.id.toString() && req.user.role !== 'admin') {
         return res.status(403).json({ message: "Not authorized to update this blog" });
      }

      blog.title = title || blog.title;
      blog.content = content || blog.content;
      blog.tags = tags || blog.tags;
      blog.image = image || blog.image;
      blog.readTime = readTime || blog.readTime;
      blog.isPublished = isPublished !== undefined ? isPublished : blog.isPublished;

      const updatedBlog = await blog.save();
      res.json(updatedBlog);
    } else {
      res.status(404).json({ message: "Blog not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a blog
// @route   DELETE /api/blogs/:id
// @access  Private/Admin/Instructor
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (blog) {
       if (blog.author.toString() !== req.user.id.toString() && req.user.role !== 'admin') {
         return res.status(403).json({ message: "Not authorized to delete this blog" });
      }

      await blog.deleteOne();
      res.json({ message: "Blog removed" });
    } else {
      res.status(404).json({ message: "Blog not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

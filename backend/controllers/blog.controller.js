import Blog from "../modules/blog.model.js";
import handleError from "../utils/handleError.js";


async function getBlogs(req, res, next) {
  try {
    const { username, limit, date, tags, category } = req.query;

    let filter = {};

    if (username) filter.username = username;
    if (category) filter.category = category;
    if (tags) {
      const tagArray = tags.split(",").map(t => t.trim());
      filter.tags = { $in: tagArray };
    }
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1); 
      filter.createdAt = { $gte: start, $lt: end };
    }

    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit ? parseInt(limit) : 20); 

    res.status(200).json({
      success: true,
      count: blogs.length,
      data: blogs,
    });
  } catch (err) {
    next(err);
  }
}


async function postBlog(req, res, next) {
  try {
    const { title, description, imageUrl, username, category, tags, date, likes } = req.body;

    if (!title || !description || !username) {
      return res.status(400).json({ success: false, message: "Title, description, and username are required" });
    }


    const parsedTags = Array.isArray(tags)
      ? tags
      : typeof tags === "string"
      ? tags.split(",").map((t) => t.trim())
      : [];

    const blog = {
      title,
      description,
      imageUrl: imageUrl || null,
      username,
      category: category || "General",
      tags: parsedTags,
      createdAt: date ? new Date(date) : new Date(), 
      likes: likes || 0,
    };

    const newBlog = await Blog.create(blog);

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: newBlog,
    });
  } catch (err) {
    handleError(err, res, 500);
  }
}


async function updateBlog(req, res, next) {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.tags) {
      updates.tags = Array.isArray(updates.tags)
        ? updates.tags
        : typeof updates.tags === "string"
        ? updates.tags.split(",").map((t) => t.trim())
        : [];
    }

    const updatedBlog = await Blog.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedBlog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: updatedBlog,
    });
  } catch (err) {
    handleError(err, res, 500);
  }
}

async function deleteBlog(req, res, next) {
  try {
    const { id } = req.params;

    const deletedBlog = await Blog.findByIdAndDelete(id);

    if (!deletedBlog) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      data: deletedBlog,
    });
  } catch (err) {
    handleError(err, res, 500);
  }
}

export{
    getBlogs,
    postBlog,
    deleteBlog,
    updateBlog,
}
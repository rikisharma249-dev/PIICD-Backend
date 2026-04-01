const express = require("express");
const router = express.Router();

const Blog = require("../models/Blog");
const auth = require("../middleware/auth");

const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* -------------------- MULTER CONFIG -------------------- */

// ✅ Correct path → backend/uploads
const uploadPath = path.join(__dirname, "../../uploads");

// ✅ Ensure folder exists
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// ✅ Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// ✅ Allow images + PDFs
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/pdf"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only images and PDFs are allowed"), false);
  }
};

const upload = multer({ storage, fileFilter });

/* -------------------- GET ALL BLOGS -------------------- */
router.get("/", async (req, res) => {
  try {

    const blogs = await Blog.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: blogs.length,
      data: blogs
    });

  } catch (err) {

    console.error("Error fetching blogs:", err);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }
});

/* -------------------- CREATE BLOG -------------------- */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, content } = req.body;

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const newBlog = new Blog({
      title,
      content,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    await newBlog.save();

    res.status(201).json({
      success: true,
      blog: newBlog,
    });

  } catch (error) {
    console.error("BLOG CREATE ERROR:", error); // 🔥 IMPORTANT
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
/* -------------------- DELETE BLOG -------------------- */
router.delete("/:id", async (req, res) => {
  try {

    const deleted = await Blog.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Blog not found"
      });
    }

    res.json({
      success: true,
      message: "Blog deleted successfully"
    });

  } catch (err) {

    console.error("Delete error:", err);

    res.status(500).json({
      success: false,
      message: "Error deleting blog"
    });

  }
});

module.exports = router;
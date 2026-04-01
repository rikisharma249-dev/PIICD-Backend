const express = require("express");
const router = express.Router();
const Portfolio = require("../models/Portfolio");
const upload = require("../middleware/upload");

/* -------------------- GET ALL PORTFOLIOS -------------------- */
router.get("/", async (req, res) => {
  try {
    const portfolios = await Portfolio.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      portfolios,
    });
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* -------------------- GET SINGLE PORTFOLIO -------------------- */
router.get("/:id", async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    res.json({
      success: true,
      portfolio,
    });
  } catch (error) {
    console.error("Single fetch error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* -------------------- ADD PORTFOLIO -------------------- */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { studentName, title, program, description, projectLink } = req.body;

    const newPortfolio = new Portfolio({
      studentName,
      title,
      program,
      description,
      projectLink,
      image: req.file ? `/uploads/${req.file.filename}` : "", // 🔥 FIXED (no full URL)
    });

    await newPortfolio.save();

    res.status(201).json({
      success: true,
      message: "Portfolio added successfully",
      portfolio: newPortfolio,
    });
  } catch (error) {
    console.error("Create error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* -------------------- DELETE PORTFOLIO -------------------- */
router.delete("/:id", async (req, res) => {
  try {
    const deletedPortfolio = await Portfolio.findByIdAndDelete(req.params.id);

    if (!deletedPortfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    res.json({
      success: true,
      message: "Portfolio deleted successfully",
    });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
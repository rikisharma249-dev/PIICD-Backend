const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Admin Login
router.post('/login', (req, res) => {
  console.log("BODY:", req.body); // 🔥 DEBUG

  const { adminKey } = req.body;

  const CORRECT_KEY = "PIICD_ADMIN_2026";

  if (!adminKey) {
    return res.status(400).json({
      success: false,
      message: "Admin key missing"
    });
  }

  if (adminKey && adminKey.includes("PIICD_ADMIN_2026")) {
    return res.json({
      success: true,
      token: "admin-token"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid admin key"
  });
});
module.exports = router;
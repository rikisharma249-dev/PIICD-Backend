require("dotenv").config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const mongoose = require('mongoose');
const path = require("path");
// require('dotenv').config();

/* -------------------- APP INIT -------------------- */
const app = express();
const PORT = process.env.PORT || 5000;

/* -------------------- ROUTES IMPORT -------------------- */
const portfolioRoutes = require("./src/routes/portfolioRoutes");

/* -------------------- DATABASE -------------------- */
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

/* -------------------- MIDDLEWARE -------------------- */
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: "*",
  // credentials: true
}));
app.use((req, res, next) => {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use("/uploads", express.static("uploads"));
/* -------------------- STATIC FILES -------------------- */
// app.use(
//   "/uploads",
//   express.static(path.join(__dirname, "uploads"), {
//     setHeaders: (res) => {
//       res.set("Access-Control-Allow-Origin", "*");
//     }
//   })
// );

/* -------------------- ROUTES -------------------- */
app.use('/api/contact', require('./src/routes/contact'));
app.use('/api/programs', require('./src/routes/programs'));
app.use('/api/certifications', require('./src/routes/certifications'));
app.use('/api/testimonials', require('./src/routes/testimonials'));
app.use('/api/admin', require('./src/routes/admin'));
app.use('/api/students', require('./src/routes/students'));
app.use('/api/blogs', require("./src/routes/blogs"));
// app.use('/Program Uploads', express.static('Program Uploads'));
// ✅ FIXED (now properly registered)
app.use("/api/portfolio", portfolioRoutes);

/* -------------------- HEALTH CHECK -------------------- */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'PIICD API is running',
    timestamp: new Date().toISOString()
  });
});
/* -------------------- ROOT ROUTE -------------------- */
app.get('/', (req, res) => {
  res.send('PIICD API is running...');
});
/* -------------------- ERROR HANDLING -------------------- */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

/* -------------------- 404 HANDLER -------------------- */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

/* -------------------- SERVER START -------------------- */
app.listen(PORT, () => {
  console.log(`PIICD Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;



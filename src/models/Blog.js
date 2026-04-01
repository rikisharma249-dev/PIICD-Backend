const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  slug: {
    type: String,
    unique: true,
    sparse: true // 🔥 ADD THIS LINE
  },

  content: {
    type: String,
    required: true
  },

  image: {
    type: String
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Blog", blogSchema);
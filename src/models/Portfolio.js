const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },

  title: {
    type: String,
    required: true
  },

  program: {          // ⭐ ADD THIS FIELD
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  image: {
    type: String
  },

  createdAt: {
    type: Date,
    default: Date.now
  },
  projectLink: {
  type: String,
  default: ""
}
});

module.exports = mongoose.model("Portfolio", portfolioSchema);
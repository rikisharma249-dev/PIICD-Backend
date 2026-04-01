const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  course: String
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
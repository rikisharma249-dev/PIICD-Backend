const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./src/models/Admin");

mongoose.connect(process.env.MONGODB_URI);

async function createAdmin() {

  const hashedPassword = await bcrypt.hash("admin123", 10);

  const admin = new Admin({
    email: "admin@piicd.com",
    password: Tafoor
  });

  await admin.save();

  console.log("Admin created successfully");

  process.exit();
}

createAdmin();
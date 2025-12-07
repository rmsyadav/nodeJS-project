const mongoose = require("mongoose");

const getDBConnection = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/usersdb");
    console.log("✅ MongoDB connected successfully!");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
};

module.exports = getDBConnection;

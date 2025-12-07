const mongoose = require("mongoose");

const getDBConnection = async (DB_URL) => {
  try {
    await mongoose.connect(DB_URL);
    console.log("✅ MongoDB connected successfully!");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
};

module.exports = getDBConnection;

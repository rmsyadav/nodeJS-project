const { Schema } = require('mongoose');

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: [true, "fullName is required"],
      trim: true,
      minlength: [3, "fullName must be at least 3 characters long"],
      maxlength: [30, "fullName cannot exceed 30 characters"],
    },

    emailId: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      unique: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address"
      ]
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
    }
  },

  { timestamps: true }
);

module.exports = userSchema;

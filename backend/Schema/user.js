const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true },
  institute: { type: String, required: true },
  type: {
    type: String,
    enum: ["Professional", "Verified", "Unverified"],
    required: true,
  },
  interests: { type: [String], default: [] },
  bio: { type: String },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  socials: {
    instagram: { type: String },
    github: { type: String },
    linkedin: { type: String },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");
const { Schema } = mongoose;

const interestSchema = new Schema({
  name: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // who added it
});

module.exports = mongoose.model("Interest", interestSchema);

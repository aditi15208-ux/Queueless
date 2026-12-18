const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema({
  tokenNumber: {
    type: String,
    required: true,
  },
  customerName: {
    type: String,
    required: true,
    trim: true,
  },
  organisation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organisation",
    required: true,
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true,
  },
  status: {
    type: String,
    enum: ["Waiting", "Serving", "Completed", "Skipped"],
    default: "Waiting",
  },
  date: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

module.exports = mongoose.model("Token", tokenSchema);

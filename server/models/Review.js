const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  paperId: { type: Number, required: true },
  reviewerAddress: { type: String, required: true, lowercase: true },
  reviewHash: { type: String, required: true },
  score: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', ReviewSchema);

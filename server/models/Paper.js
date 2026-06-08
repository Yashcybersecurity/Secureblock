const mongoose = require('mongoose');

const paperSchema = new mongoose.Schema({
  paperId: {
    type: Number,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  abstract: {
    type: String,
    default: ""
  },
  keywords: {
    type: [String],
    default: []
  },
  ipfsCid: {
    type: String,
    required: true
  },
  authorAddress: {
    type: String,
    required: true,
    lowercase: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Paper', paperSchema);

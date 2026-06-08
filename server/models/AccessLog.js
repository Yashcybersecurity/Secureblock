const mongoose = require('mongoose');

const AccessLogSchema = new mongoose.Schema({
  user: { type: String, required: true, lowercase: true },
  action: { type: String, required: true },
  details: { type: mongoose.Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AccessLog', AccessLogSchema);

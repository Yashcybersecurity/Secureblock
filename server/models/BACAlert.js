const mongoose = require('mongoose');

const BACAlertSchema = new mongoose.Schema({
  severity: { type: String, required: true },
  message: { type: String, required: true },
  context: { type: mongoose.Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BACAlert', BACAlertSchema);

const mongoose = require('mongoose');

const ServiceJobCardSchema = new mongoose.Schema({
  customerName: String,
  contactNumber: String,
  orderId: String,
  jobAssignedTo: String,

  complaintReceivedOn: Date,
  visit1: Date,
  visit2: Date,

  customerVoice: String,
  instructions: String,
  fieldObservations: String,

  complaints: [String],

  beforePhotosTaken: Boolean,
  afterPhotosTaken: Boolean,

  uploadedFiles: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model(
  'ServiceJobCard',
  ServiceJobCardSchema
);

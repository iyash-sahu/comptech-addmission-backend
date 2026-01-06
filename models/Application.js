const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  middle_name: { type: String },
  last_name: { type: String, },
  father_name: { type: String, required: true },
  mother_name: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  district: { type: String, required: true },
  state: { type: String, required: true },
  gender: { type: String, required: true },
  course: { type: String, required: true },
  language: { type: String, required: true },
  tenth_percent: { type: Number, required: true },
  twelfth_percent: { type: Number, required: true },
  files: {
    tenth_marksheet: { type: String, required: true },
    twelfth_marksheet: { type: String, required: true },
    passport_photo: { type: String, required: true }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);

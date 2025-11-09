const mongoose = require('mongoose');

const activityRuleSchema = new mongoose.Schema({
  condition: {
    type: String,
    required: true,
    trim: true
  },
  minTemp: {
    type: Number,
    required: true
  },
  maxTemp: {
    type: Number,
    required: true
  },
  activitySuggestion: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

const ActivityRule = mongoose.model('ActivityRule', activityRuleSchema);

module.exports = ActivityRule;


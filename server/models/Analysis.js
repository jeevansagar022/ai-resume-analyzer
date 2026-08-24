const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    skillScore: { type: Number, default: 0 },
    experienceScore: { type: Number, default: 0 },
    educationScore: { type: Number, default: 0 },
    projectScore: { type: Number, default: 0 },
    jobRelevanceScore: { type: Number, default: 0 },
    finalScore: { type: Number, default: 0 },
    
    matchedSkills: [String],
    partialSkills: [String],
    missingSkills: [String],
    
    experienceMatch: { type: Boolean, default: false },
    experienceReason: { type: String, default: '' },
    
    educationMatch: { type: Boolean, default: false },
    educationReason: { type: String, default: '' },
    
    projectAnalysis: [{
      projectName: String,
      relevance: String
    }],
    
    strengths: [String],
    weaknesses: [String],
    improvementSuggestions: [String],
    
    recommendation: { type: String, default: '' },
    recommendationReason: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Analysis', analysisSchema);

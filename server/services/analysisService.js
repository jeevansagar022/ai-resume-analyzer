const Resume = require('../models/Resume');
const Job = require('../models/Job');
const Analysis = require('../models/Analysis');
const aiService = require('./aiService');
const AppError = require('../utils/AppError');

const calculateFinalScore = (aiData) => {
  // Validate scores to be between 0 and 100
  const clamp = (val) => Math.min(Math.max(Number(val) || 0, 0), 100);

  const skillScore = clamp(aiData.skillScore);
  const experienceScore = clamp(aiData.experienceScore);
  const educationScore = clamp(aiData.educationScore);
  const projectScore = clamp(aiData.projectScore);
  const jobRelevanceScore = clamp(aiData.jobRelevanceScore);

  // Weights
  // Skill: 40%, Experience: 25%, Education: 10%, Project: 15%, Job Relevance: 10%
  const finalScore = (
    skillScore * 0.40 +
    experienceScore * 0.25 +
    educationScore * 0.10 +
    projectScore * 0.15 +
    jobRelevanceScore * 0.10
  );

  return {
    skillScore,
    experienceScore,
    educationScore,
    projectScore,
    jobRelevanceScore,
    finalScore: Math.round(finalScore)
  };
};

const runAnalysis = async (userId, resumeId, jobId) => {
  // 1. Fetch Resume and Job
  const resume = await Resume.findOne({ _id: resumeId, userId });
  if (!resume) throw new AppError('Resume not found', 404);
  if (!resume.parsedData) throw new AppError('Resume has not been parsed properly by AI yet.', 400);

  const job = await Job.findOne({ _id: jobId, userId });
  if (!job) throw new AppError('Job not found', 404);

  // 2. Format Job Description
  const jobDescription = `
    Title: ${job.title}
    Company: ${job.company}
    Experience Required: ${job.requiredExperience}
    Employment Type: ${job.employmentType}
    Description:
    ${job.description}
  `;

  // 3. Call AI
  const aiAnalysisResult = await aiService.analyzeResumeAgainstJob(resume.parsedData, jobDescription);

  // 4. Validate & Calculate Scores
  const scores = calculateFinalScore(aiAnalysisResult);

  // 5. Create Analysis Record
  const analysis = await Analysis.create({
    userId,
    resumeId,
    jobId,
    ...scores,
    matchedSkills: aiAnalysisResult.matchedSkills || [],
    partialSkills: aiAnalysisResult.partialSkills || [],
    missingSkills: aiAnalysisResult.missingSkills || [],
    experienceMatch: aiAnalysisResult.experienceMatch || false,
    experienceReason: aiAnalysisResult.experienceReason || '',
    educationMatch: aiAnalysisResult.educationMatch || false,
    educationReason: aiAnalysisResult.educationReason || '',
    projectAnalysis: aiAnalysisResult.projectAnalysis || [],
    strengths: aiAnalysisResult.strengths || [],
    weaknesses: aiAnalysisResult.weaknesses || [],
    improvementSuggestions: aiAnalysisResult.improvementSuggestions || [],
    recommendation: aiAnalysisResult.recommendation || 'Unknown',
    recommendationReason: aiAnalysisResult.recommendationReason || ''
  });

  return analysis;
};

module.exports = {
  runAnalysis
};

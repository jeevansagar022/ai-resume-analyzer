const Resume = require('../models/Resume');
const AppError = require('../utils/AppError');
const pdfService = require('../services/pdfService');
const aiService = require('../services/aiService');

// @desc    Upload & Parse Resume
// @route   POST /api/resumes/upload
// @access  Private
const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new AppError('Please upload a file', 400);
    }

    // Extract text
    const text = await pdfService.extractTextFromPDF(req.file.path);

    // Call Gemini API to parse structured data
    let parsedData = null;
    try {
      parsedData = await aiService.extractResumeData(text);
    } catch (error) {
      console.warn("AI parsing failed during upload:", error.message);
      // We still save the resume even if AI parsing fails initially.
      // It can be retried or parsed later.
    }

    // Save initial resume
    const resume = await Resume.create({
      userId: req.user.id,
      fileName: req.file.originalname,
      originalText: text,
      parsedData: parsedData
    });

    res.status(201).json({
      success: true,
      data: resume,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all resumes for logged in user
// @route   GET /api/resumes
// @access  Private
const getResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id }).sort('-createdAt');
    
    res.status(200).json({
      success: true,
      count: resumes.length,
      data: resumes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single resume
// @route   GET /api/resumes/:id
// @access  Private
const getResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!resume) {
      throw new AppError('Resume not found', 404);
    }

    res.status(200).json({
      success: true,
      data: resume,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
// @access  Private
const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!resume) {
      throw new AppError('Resume not found', 404);
    }

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadResume,
  getResumes,
  getResume,
  deleteResume,
};

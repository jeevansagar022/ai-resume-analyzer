const Analysis = require('../models/Analysis');
const analysisService = require('../services/analysisService');
const AppError = require('../utils/AppError');

// @desc    Run new analysis
// @route   POST /api/analysis
// @access  Private
const createAnalysis = async (req, res, next) => {
  try {
    const { resumeId, jobId } = req.body;

    if (!resumeId || !jobId) {
      throw new AppError('Please provide both resumeId and jobId', 400);
    }

    const analysis = await analysisService.runAnalysis(req.user.id, resumeId, jobId);

    res.status(201).json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all analyses for user
// @route   GET /api/analysis
// @access  Private
const getAnalyses = async (req, res, next) => {
  try {
    const analyses = await Analysis.find({ userId: req.user.id })
      .populate('resumeId', 'fileName')
      .populate('jobId', 'title company')
      .sort('-createdAt');
    
    res.status(200).json({
      success: true,
      count: analyses.length,
      data: analyses,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single analysis
// @route   GET /api/analysis/:id
// @access  Private
const getAnalysis = async (req, res, next) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      userId: req.user.id,
    })
      .populate('resumeId', 'fileName')
      .populate('jobId', 'title company description requiredExperience');

    if (!analysis) {
      throw new AppError('Analysis not found', 404);
    }

    res.status(200).json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete analysis
// @route   DELETE /api/analysis/:id
// @access  Private
const deleteAnalysis = async (req, res, next) => {
  try {
    const analysis = await Analysis.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!analysis) {
      throw new AppError('Analysis not found', 404);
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
  createAnalysis,
  getAnalyses,
  getAnalysis,
  deleteAnalysis,
};

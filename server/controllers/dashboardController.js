const Resume = require('../models/Resume');
const Job = require('../models/Job');
const Analysis = require('../models/Analysis');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [totalResumes, totalJobs, totalAnalyses] = await Promise.all([
      Resume.countDocuments({ userId }),
      Job.countDocuments({ userId }),
      Analysis.countDocuments({ userId }),
    ]);

    // Calculate average score and get recent analyses
    const analyses = await Analysis.find({ userId })
      .populate('resumeId', 'fileName')
      .populate('jobId', 'title company')
      .sort('-createdAt')
      .limit(5);

    let avgScore = 0;
    let highestScore = 0;
    
    if (totalAnalyses > 0) {
      // Calculate overall stats without limiting
      const allAnalyses = await Analysis.find({ userId }).select('finalScore');
      const totalScore = allAnalyses.reduce((acc, curr) => acc + curr.finalScore, 0);
      avgScore = Math.round(totalScore / totalAnalyses);
      highestScore = Math.max(...allAnalyses.map(a => a.finalScore));
    }

    res.status(200).json({
      success: true,
      data: {
        totalResumes,
        totalJobs,
        totalAnalyses,
        avgScore,
        highestScore,
        recentAnalyses: analyses,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};

const express = require('express');
const {
  createAnalysis,
  getAnalyses,
  getAnalysis,
  deleteAnalysis,
} = require('../controllers/analysisController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/').post(createAnalysis).get(getAnalyses);
router.route('/:id').get(getAnalysis).delete(deleteAnalysis);

module.exports = router;

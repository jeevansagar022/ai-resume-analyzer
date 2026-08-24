const express = require('express');
const {
  uploadResume,
  getResumes,
  getResume,
  deleteResume,
} = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.use(protect);

router.post('/upload', upload.single('resume'), uploadResume);
router.route('/').get(getResumes);
router.route('/:id').get(getResume).delete(deleteResume);

module.exports = router;

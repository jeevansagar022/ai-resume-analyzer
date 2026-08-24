const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-resume-analyzer',
  jwtSecret: process.env.JWT_SECRET || 'fallback_secret_change_me',
  jwtExpire: '7d',
  geminiApiKey: process.env.GEMINI_API_KEY,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  uploadDir: 'uploads',
  maxFileSize: 10 * 1024 * 1024, // 10MB
};

const mongoose = require('mongoose');
const config = require('./config');
const connectDB = require('./config/db');
const Resume = require('./models/Resume');
const aiService = require('./services/aiService');

const fixResumes = async () => {
  try {
    await connectDB();
    
    const resumes = await Resume.find({ parsedData: null });
    console.log(`Found ${resumes.length} unparsed resumes.`);
    
    for (const resume of resumes) {
      console.log(`Parsing resume: ${resume.fileName}...`);
      if (resume.originalText) {
        try {
          const parsedData = await aiService.extractResumeData(resume.originalText);
          resume.parsedData = parsedData;
          await resume.save();
          console.log(`✅ Successfully parsed and updated: ${resume.fileName}`);
        } catch (err) {
          console.error(`❌ Failed to parse ${resume.fileName}:`, err.message);
        }
      } else {
         console.log(`⚠️ Resume ${resume.fileName} has no originalText.`);
      }
    }
    
    console.log("Done fixing resumes.");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

fixResumes();

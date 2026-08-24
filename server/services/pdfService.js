const fs = require('fs');
const pdfParse = require('pdf-parse');
const AppError = require('../utils/AppError');

const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);

    const text = data.text.trim();

    if (!text || text.length < 50) {
      throw new AppError('Could not extract meaningful text from this PDF. Please upload a text-based resume.', 400);
    }

    return text;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('Failed to parse PDF file', 500);
  } finally {
    // Clean up the uploaded file after extraction to save space,
    // since we only need the extracted text for the DB.
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

module.exports = {
  extractTextFromPDF,
};

const { GoogleGenAI, Type } = require('@google/genai');
const config = require('../config');
const AppError = require('../utils/AppError');
const { resumeExtractionPrompt, jobMatchingPrompt } = require('../utils/aiPrompts');

// Initialize Gemini Client
// Requires GEMINI_API_KEY in environment variables
let aiClient;
try {
  aiClient = new GoogleGenAI({ apiKey: config.geminiApiKey });
} catch (error) {
  console.warn("Gemini API Key is missing or invalid. AI features will fail.");
}

const MODEL_NAME = 'gemini-2.5-flash';

const extractResumeData = async (resumeText) => {
  if (!aiClient) {
    throw new AppError('AI Service is not configured (missing API key).', 500);
  }

  try {
    const response = await aiClient.models.generateContent({
      model: MODEL_NAME,
      contents: [
        { role: 'user', parts: [{ text: `Resume Text:\n\n${resumeText}` }] }
      ],
      config: {
        systemInstruction: resumeExtractionPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            location: { type: Type.STRING },
            summary: { type: Type.STRING },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            programmingLanguages: { type: Type.ARRAY, items: { type: Type.STRING } },
            frameworks: { type: Type.ARRAY, items: { type: Type.STRING } },
            databases: { type: Type.ARRAY, items: { type: Type.STRING } },
            tools: { type: Type.ARRAY, items: { type: Type.STRING } },
            education: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: {
                  degree: { type: Type.STRING },
                  institution: { type: Type.STRING },
                  year: { type: Type.STRING }
                }
              } 
            },
            experience: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  company: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              } 
            },
            projects: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  technologies: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              } 
            },
            certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
            achievements: { type: Type.ARRAY, items: { type: Type.STRING } },
            yearsOfExperience: { type: Type.NUMBER }
          },
          required: ["name", "skills", "experience", "education"]
        }
      }
    });

    const resultText = response.text;
    return JSON.parse(resultText);
  } catch (error) {
    console.error('Gemini Extraction Error:', error);
    throw new AppError('Failed to parse resume with AI', 500);
  }
};

const analyzeResumeAgainstJob = async (resumeData, jobDescription) => {
    if (!aiClient) {
      throw new AppError('AI Service is not configured (missing API key).', 500);
    }
  
    try {
      const promptInput = `
        Resume Data:
        ${JSON.stringify(resumeData)}
  
        Job Description:
        ${jobDescription}
      `;
  
      const response = await aiClient.models.generateContent({
        model: MODEL_NAME,
        contents: [
          { role: 'user', parts: [{ text: promptInput }] }
        ],
        config: {
          systemInstruction: jobMatchingPrompt,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              skillScore: { type: Type.NUMBER },
              experienceScore: { type: Type.NUMBER },
              educationScore: { type: Type.NUMBER },
              projectScore: { type: Type.NUMBER },
              jobRelevanceScore: { type: Type.NUMBER },
              matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              partialSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              experienceMatch: { type: Type.BOOLEAN },
              experienceReason: { type: Type.STRING },
              educationMatch: { type: Type.BOOLEAN },
              educationReason: { type: Type.STRING },
              projectAnalysis: { 
                  type: Type.ARRAY, 
                  items: {
                      type: Type.OBJECT,
                      properties: {
                          projectName: { type: Type.STRING },
                          relevance: { type: Type.STRING }
                      }
                  } 
              },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              improvementSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendation: { type: Type.STRING },
              recommendationReason: { type: Type.STRING }
            },
            required: ["skillScore", "experienceScore", "educationScore", "projectScore", "jobRelevanceScore", "recommendation"]
          }
        }
      });
  
      const resultText = response.text;
      return JSON.parse(resultText);
    } catch (error) {
      console.error('Gemini Analysis Error:', error);
      throw new AppError('Failed to analyze resume against job description', 500);
    }
  };

module.exports = {
  extractResumeData,
  analyzeResumeAgainstJob
};

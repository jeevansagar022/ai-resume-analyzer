const { GoogleGenAI, Type } = require('@google/genai');
const config = require('./config');

async function test() {
  try {
    const aiClient = new GoogleGenAI({ apiKey: config.geminiApiKey });
    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: "Hello" }] }]
    });
    console.log("Response Keys:", Object.keys(response));
    console.log("Response text type:", typeof response.text);
    console.log("Response:", JSON.stringify(response, null, 2));
  } catch (err) {
    console.error("Error:", err);
  }
}
test();

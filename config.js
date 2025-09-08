const { GoogleGenerativeAI } = require('@google/generative-ai');
const HttpsProxyAgent = require('https-proxy-agent');

function createGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  const baseUrl = process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com/v1';

  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY environment variable');
  }

  const proxyUrl = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;
  const transport = proxyUrl ? { agent: new HttpsProxyAgent(proxyUrl) } : undefined;

  return new GoogleGenerativeAI({ apiKey, baseUrl, transport });
}

function getModel(modelName) {
  const genAI = createGenAI();
  return genAI.getGenerativeModel({ model: modelName });
}

module.exports = { createGenAI, getModel };


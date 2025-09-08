const { getModel } = require('./config');

async function run() {
  try {
    const modelName = process.env.MODEL || 'gemini-pro';
    const model = getModel(modelName);
    const prompt = process.env.PROMPT || '介绍人工智能';

    console.log('请求模型:', modelName);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log('AI回复:', text);
  } catch (e) {
    console.error('错误:', e.message);
    if (e.stack) console.error('堆栈:', e.stack);
  }
}

run();

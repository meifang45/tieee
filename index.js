const { getModel } = require('./config');

async function run() {
  try {
    const modelName = process.env.MODEL || 'gemini-2.0-flash';
    const model = getModel(modelName);
    const prompt = process.env.PROMPT || '介绍人工智能';

    console.log('请求模型:', modelName);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log('AI回复:\n' + text);
  } catch (e) {
    console.error('[运行出错]', e.message);
    if (e.cause) console.error('[错误原因]', e.cause);
    if (e.stack) console.error('[堆栈]', e.stack);
    process.exitCode = 1;
  }
}

run();


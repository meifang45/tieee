console.log('环境变量检查:');
console.log('GEMINI_API_KEY set?', Boolean(process.env.GEMINI_API_KEY));
console.log('HTTP(S)_PROXY set?', Boolean(process.env.HTTPS_PROXY || process.env.HTTP_PROXY));
console.log('Ready to run scripts.');

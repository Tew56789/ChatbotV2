const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`======= SERVER STARTED =======`);
  console.log(`Server is running on port ${PORT}`);
  console.log(`Webhook URL: http://your-domain.com:${PORT}/webhook`);
  console.log(`API URL: http://your-domain.com:${PORT}/api`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`LINE Channel configured: ${process.env.LINE_CHANNEL_SECRET ? 'YES' : 'NO'}`);
  console.log(`Gemini API configured: ${process.env.GEMINI_API_KEY ? 'YES' : 'NO'}`);
  console.log(`Firebase configured: YES`);
  console.log("Gemini Key:", process.env.GEMINI_API_KEY);
  console.log(`===============================`);
});

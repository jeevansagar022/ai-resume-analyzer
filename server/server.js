const app = require('./app');
const config = require('./config');
const connectDB = require('./config/db');

const startServer = async () => {
  // Connect to MongoDB
  await connectDB();

  // Start Express server
  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
    console.log(`API: http://localhost:${config.port}/api/health`);
  });
};

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

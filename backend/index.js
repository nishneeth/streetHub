const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('./config/db');

const startServer = async () => {
  try {
    await connectDB();
    const { server } = require('./server'); // Import server after DB connection
    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

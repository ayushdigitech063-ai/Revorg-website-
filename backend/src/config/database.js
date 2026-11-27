const mongoose = require('mongoose');
const { env } = require('./environment');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[REVORG Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[REVORG Database ERROR] ${error.message}`);
    console.warn(`[REVORG Database] Server will continue running in fallback mode. Please configure a valid MONGODB_URI in backend/.env for persistent storage.`);
  }
};

module.exports = { connectDB };

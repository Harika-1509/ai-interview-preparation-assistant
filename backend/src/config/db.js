const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    logger.warn('No MONGO_URI configured; continuing without a database connection.');
    return false;
  }

  console.log("MONGO_URI =", process.env.MONGO_URI);

  try {
    mongoose.set('strictQuery', true);
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    });
    logger.info(`MongoDB connected: ${conn.connection.host}`);

    

    mongoose.connection.on('error', (err) => {
      logger.error(`MongoDB connection error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected. Attempting to reconnect...');
    });

    return true;
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);
    logger.warn('Continuing without a database connection so the server can still start.');
    return false;
  }
};

module.exports = connectDB;

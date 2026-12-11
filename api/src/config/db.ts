import mongoose from 'mongoose';
import env from './env.js';

// NOTE: Current scaffold uses Mongoose. Approved project decision requires MongoDB Native Driver (no Mongoose).
// Do not extend this pattern for new modules; migrate during the approved backend refactor.
const connectDB = async (): Promise<void> => {
  if (!env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured');
  }

  try {
    await mongoose.connect(env.DATABASE_URL);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    throw error;
  }
};

export default connectDB;

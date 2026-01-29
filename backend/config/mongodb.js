import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('✅ DB successfully connected');
  } catch (error) {
    console.error('❌ DB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;


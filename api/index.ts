// Vercel serverless function entry point
import mongoose from 'mongoose';
import app from '../src/app';
import connectDB from '../src/config/db';

// Vercel request/response types (available at runtime)
type VercelRequest = any;
type VercelResponse = any;

// Connect to MongoDB (connection is cached in serverless environment)
let isConnected = false;

async function connectToDatabase() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return;
  }
  
  try {
    await connectDB();
    isConnected = true;
    console.log('MongoDB connected (serverless)');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    // Don't throw - let the request continue, connection will retry
  }
}

// Vercel serverless function handler
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Connect to database (connection is cached and reused)
  await connectToDatabase();
  
  // Handle the request with Express app
  // Convert Vercel request/response to Express-compatible format
  return new Promise((resolve, reject) => {
    app(req as any, res as any, (err?: any) => {
      if (err) {
        reject(err);
      } else {
        resolve(undefined);
      }
    });
  });
}


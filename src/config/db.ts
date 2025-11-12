import mongoose from "mongoose"

// Cache the connection to reuse in serverless environments
let cachedConnection: typeof mongoose | null = null

const connectDB = async (): Promise<void> => {
  // If connection already exists and is ready, reuse it
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return
  }

  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/timezone-timeslot-db"

    // Reuse existing connection if available
    if (cachedConnection) {
      cachedConnection = mongoose
      return
    }

    // Set connection options for serverless environments
    const options = {
      bufferCommands: false,
      maxPoolSize: 10, // Maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    }

    cachedConnection = await mongoose.connect(mongoUri, options)
    console.log("MongoDB connected successfully")
  } catch (error) {
    console.error("MongoDB connection error:", error)
    // Don't exit process in serverless - let Vercel handle it
    if (process.env.NODE_ENV !== 'production') {
      process.exit(1)
    }
    throw error
  }
}

export default connectDB

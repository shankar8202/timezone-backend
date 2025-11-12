import dotenv from "dotenv"
import app from "./app"
import connectDB from "./config/db"

dotenv.config()

const PORT = process.env.PORT || 5000

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await connectDB()

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`)
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`)
    })

    // Handle server errors
    server.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Please either:`)
        console.error(`1. Stop the process using port ${PORT}`)
        console.error(`2. Set a different PORT in your .env file`)
        console.error(`3. Kill the process: On Windows: netstat -ano | findstr :${PORT}, then taskkill /PID <PID> /F`)
      } else {
        console.error('Server error:', error)
      }
      process.exit(1)
    })

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('SIGTERM signal received: closing HTTP server')
      server.close(() => {
        console.log('HTTP server closed')
        process.exit(0)
      })
    })
  } catch (error) {
    console.error("Failed to start server:", error)
    process.exit(1)
  }
}

startServer()

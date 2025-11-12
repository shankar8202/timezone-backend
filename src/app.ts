import express, { type Express, type Request, type Response, type NextFunction } from "express"
import cors from "cors"
import helmet from "helmet"
import timezoneRoutes from "./routes/timezone.routes"
import timeslotRoutes from "./routes/timeslot.routes"

const app: Express = express()


app.use(helmet()) 
app.use(cors()) 
app.use(express.json())
app.use(express.urlencoded({ extended: true })) 


app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  })
})

// routes
app.use("/api/timezones", timezoneRoutes)
app.use("/api/timeslots", timeslotRoutes)

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    statusCode: 404,
  })
})

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Error:", err)
  res.status(500).json({
    success: false,
    error: "Internal server error",
    statusCode: 500,
  })
})

export default app

import type { Request, Response } from "express"
import TimeslotService from "../services/timeslot.service"
import type { ApiResponse, ITimeslot } from "../types/index"

class TimeslotController {

  async getAllTimeslots(_req: Request, res: Response): Promise<void> {
    try {
      const timeslots = await TimeslotService.getAllTimeslots()
      const response: ApiResponse<ITimeslot[]> = {
        success: true,
        data: timeslots,
        statusCode: 200,
      }
      res.status(200).json(response)
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: (error as Error).message,
        statusCode: 500,
      }
      res.status(500).json(response)
    }
  }

  // GET /api/timeslots/range?start=...&end=...
  async getTimeslotsByRange(req: Request, res: Response): Promise<void> {
    try {
      const { start, end } = req.query

      if (!start || !end) {
        const response: ApiResponse<null> = {
          success: false,
          error: "Missing query parameters: start, end",
          statusCode: 400,
        }
        res.status(400).json(response)
        return
      }

      const startDate = new Date(start as string)
      const endDate = new Date(end as string)

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        const response: ApiResponse<null> = {
          success: false,
          error: "Invalid date format. Use ISO 8601 format (e.g., 2025-01-23T00:00:00Z)",
          statusCode: 400,
        }
        res.status(400).json(response)
        return
      }

      const timeslots = await TimeslotService.getTimeslotsByRange(startDate, endDate)
      const response: ApiResponse<ITimeslot[]> = {
        success: true,
        data: timeslots,
        statusCode: 200,
      }
      res.status(200).json(response)
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: (error as Error).message,
        statusCode: 500,
      }
      res.status(500).json(response)
    }
  }

  // POST /api/timeslots
  async createTimeslot(req: Request, res: Response): Promise<void> {
    try {
      const { slot } = req.body

      if (!slot) {
        const response: ApiResponse<null> = {
          success: false,
          error: "Missing required field: slot",
          statusCode: 400,
        }
        res.status(400).json(response)
        return
      }

      const slotDate = new Date(slot)
      if (isNaN(slotDate.getTime())) {
        const response: ApiResponse<null> = {
          success: false,
          error: "Invalid slot date format",
          statusCode: 400,
        }
        res.status(400).json(response)
        return
      }

      const newTimeslot = await TimeslotService.createTimeslot(slotDate)
      const response: ApiResponse<ITimeslot> = {
        success: true,
        data: newTimeslot,
        statusCode: 201,
      }
      res.status(201).json(response)
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: (error as Error).message,
        statusCode: 400,
      }
      res.status(400).json(response)
    }
  }

  // POST /api/timeslots/bulk
  async createMultipleTimeslots(req: Request, res: Response): Promise<void> {
    try {
      const { slots } = req.body

      if (!Array.isArray(slots)) {
        const response: ApiResponse<null> = {
          success: false,
          error: "Invalid input: slots must be an array of dates",
          statusCode: 400,
        }
        res.status(400).json(response)
        return
      }

      const timeslots = await TimeslotService.createMultipleTimeslots(slots.map((s) => new Date(s)))
      const response: ApiResponse<ITimeslot[]> = {
        success: true,
        data: timeslots,
        statusCode: 201,
      }
      res.status(201).json(response)
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: (error as Error).message,
        statusCode: 400,
      }
      res.status(400).json(response)
    }
  }

  // DELETE /api/timeslots/:id
  async deleteTimeslot(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      const deleted = await TimeslotService.deleteTimeslot(id)

      if (!deleted) {
        const response: ApiResponse<null> = {
          success: false,
          error: `Timeslot with id ${id} not found`,
          statusCode: 404,
        }
        res.status(404).json(response)
        return
      }

      const response: ApiResponse<null> = {
        success: true,
        statusCode: 200,
      }
      res.status(200).json(response)
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: (error as Error).message,
        statusCode: 500,
      }
      res.status(500).json(response)
    }
  }
}

export default new TimeslotController()

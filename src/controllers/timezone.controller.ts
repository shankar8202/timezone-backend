import type { Request, Response } from "express"
import TimezoneService from "../services/timezone.service"
import type { ApiResponse, ITimezone } from "../types/index"

class TimezoneController {
  // GET /api/timezones
  async getAllTimezones(_req: Request, res: Response): Promise<void> {
    try {
      const timezones = await TimezoneService.getAllTimezones()
      const response: ApiResponse<ITimezone[]> = {
        success: true,
        data: timezones,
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

  // GET by id
  async getTimezoneById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      const timezone = await TimezoneService.getTimezoneById(id)

      if (!timezone) {
        const response: ApiResponse<null> = {
          success: false,
          error: `Timezone with id ${id} not found`,
          statusCode: 404,
        }
        res.status(404).json(response)
        return
      }

      const response: ApiResponse<ITimezone> = {
        success: true,
        data: timezone,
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

  // POST /api/timezones
  async createTimezone(req: Request, res: Response): Promise<void> {
    try {
      const timezoneData: ITimezone = req.body

      // Validate required fields
      if (!timezoneData.id || !timezoneData.name || timezoneData.offset === undefined) {
        const response: ApiResponse<null> = {
          success: false,
          error: "Missing required fields: id, name, offset",
          statusCode: 400,
        }
        res.status(400).json(response)
        return
      }

      const newTimezone = await TimezoneService.createTimezone(timezoneData)
      const response: ApiResponse<ITimezone> = {
        success: true,
        data: newTimezone,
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

  // PUT /api/timezones/:id
  async updateTimezone(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      const updateData: Partial<ITimezone> = req.body

      const updatedTimezone = await TimezoneService.updateTimezone(id, updateData)

      if (!updatedTimezone) {
        const response: ApiResponse<null> = {
          success: false,
          error: `Timezone with id ${id} not found`,
          statusCode: 404,
        }
        res.status(404).json(response)
        return
      }

      const response: ApiResponse<ITimezone> = {
        success: true,
        data: updatedTimezone,
        statusCode: 200,
      }
      res.status(200).json(response)
    } catch (error) {
      const response: ApiResponse<null> = {
        success: false,
        error: (error as Error).message,
        statusCode: 400,
      }
      res.status(400).json(response)
    }
  }

  // DELETE /api/timezones/:id
  async deleteTimezone(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      const deleted = await TimezoneService.deleteTimezone(id)

      if (!deleted) {
        const response: ApiResponse<null> = {
          success: false,
          error: `Timezone with id ${id} not found`,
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

export default new TimezoneController()

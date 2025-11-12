import Timeslot from "../models/timeslot.model"
import type { ITimeslot } from "../types/index"

class TimeslotService {
  // Get all timeslots
  async getAllTimeslots(): Promise<ITimeslot[]> {
    try {
      const timeslots = await Timeslot.find().sort({ slot: 1 }).select("-__v").lean()
      return timeslots.map((ts) => ({
        ...ts,
        _id: String(ts._id),
      })) as ITimeslot[]
    } catch (error) {
      throw new Error(`Failed to fetch timeslots: ${error}`)
    }
  }

  // Get timeslots within a date range
  async getTimeslotsByRange(startDate: Date, endDate: Date): Promise<ITimeslot[]> {
    try {
      const timeslots = await Timeslot.find({
        slot: { $gte: startDate, $lte: endDate },
      })
        .sort({ slot: 1 })
        .select("-__v")
        .lean()
      return timeslots.map((ts) => ({
        ...ts,
        _id: String(ts._id),
      })) as ITimeslot[]
    } catch (error) {
      throw new Error(`Failed to fetch timeslots in range: ${error}`)
    }
  }

  // Create new timeslot
  async createTimeslot(slot: Date): Promise<ITimeslot> {
    try {
      // Validate input
      if (!slot || !(slot instanceof Date) || isNaN(slot.getTime())) {
        throw new Error("Invalid slot date")
      }

      const timeslot = new Timeslot({ slot })
      const savedTimeslot = await timeslot.save()
      return savedTimeslot.toObject() as ITimeslot
    } catch (error) {
      throw new Error(`Failed to create timeslot: ${error}`)
    }
  }

  // Create multiple timeslots
  async createMultipleTimeslots(slots: Date[]): Promise<ITimeslot[]> {
    try {
      if (!Array.isArray(slots) || slots.length === 0) {
        throw new Error("Invalid slots array")
      }

      const timeslots = await Timeslot.insertMany(slots.map((slot) => ({ slot })))
      return timeslots.map((ts) => ts.toObject() as ITimeslot)
    } catch (error) {
      throw new Error(`Failed to create timeslots: ${error}`)
    }
  }

  // Delete timeslot by ID
  async deleteTimeslot(id: string): Promise<boolean> {
    try {
      const result = await Timeslot.deleteOne({ _id: id })
      return result.deletedCount > 0
    } catch (error) {
      throw new Error(`Failed to delete timeslot: ${error}`)
    }
  }
}

export default new TimeslotService()

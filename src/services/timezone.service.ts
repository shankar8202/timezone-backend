import Timezone from "../models/timezone.model"
import type { ITimezone } from "../types/index"

class TimezoneService {
  // Get all timezones from database
  async getAllTimezones(): Promise<ITimezone[]> {
    try {
      const timezones = await Timezone.find().select("-__v").lean()
      return timezones.map((tz) => ({
        ...tz,
        _id: String(tz._id),
      })) as ITimezone[]
    } catch (error) {
      throw new Error(`Failed to fetch timezones: ${error}`)
    }
  }

  // Get timezone by ID
  async getTimezoneById(id: string): Promise<ITimezone | null> {
    try {
      const timezone = await Timezone.findOne({ id }).select("-__v").lean()
      if (!timezone) return null
      return {
        ...timezone,
        _id: String(timezone._id),
      } as ITimezone
    } catch (error) {
      throw new Error(`Failed to fetch timezone: ${error}`)
    }
  }

  // Create new timezone
  async createTimezone(timezoneData: ITimezone): Promise<ITimezone> {
    try {
      // Validate input
      if (!timezoneData.id || !timezoneData.name || timezoneData.offset === undefined) {
        throw new Error("Missing required fields: id, name, offset")
      }

      // Check if timezone already exists
      const existing = await Timezone.findOne({ id: timezoneData.id })
      if (existing) {
        throw new Error(`Timezone with id ${timezoneData.id} already exists`)
      }

      const timezone = new Timezone(timezoneData)
      const savedTimezone = await timezone.save()
      return savedTimezone.toObject() as ITimezone
    } catch (error) {
      throw new Error(`Failed to create timezone: ${error}`)
    }
  }

  // Update timezone
  async updateTimezone(id: string, updateData: Partial<ITimezone>): Promise<ITimezone | null> {
    try {
      const timezone = await Timezone.findOneAndUpdate({ id }, updateData, { new: true, runValidators: true })
        .select("-__v")
        .lean()
      if (!timezone) return null
      return {
        ...timezone,
        _id: String(timezone._id),
      } as ITimezone
    } catch (error) {
      throw new Error(`Failed to update timezone: ${error}`)
    }
  }

  // Delete timezone
  async deleteTimezone(id: string): Promise<boolean> {
    try {
      const result = await Timezone.deleteOne({ id })
      return result.deletedCount > 0
    } catch (error) {
      throw new Error(`Failed to delete timezone: ${error}`)
    }
  }
}

export default new TimezoneService()

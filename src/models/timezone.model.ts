import mongoose, { Schema, type Document } from "mongoose"
import type { ITimezone } from "../types/index"

interface ITimezoneDocument extends Omit<ITimezone, "_id" | "id" | "createdAt" | "updatedAt">, Document {}

const timezoneSchema = new Schema<ITimezoneDocument>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    offset: {
      type: Number,
      required: true,
      validate: {
        validator: (value: number) => value >= -12 && value <= 14,
        message: "Offset must be between -12 and 14 hours",
      },
    },
  },
  {
    timestamps: true,
  },
)

const Timezone = mongoose.model<ITimezoneDocument>("Timezone", timezoneSchema)

export default Timezone

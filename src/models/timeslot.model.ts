import mongoose, { Schema, type Document } from "mongoose"
import type { ITimeslot } from "../types/index"

interface ITimeslotDocument extends Omit<ITimeslot, "_id" | "createdAt" | "updatedAt">, Document {}

const timeslotSchema = new Schema<ITimeslotDocument>(
  {
    slot: {
      type: Date,
      required: true,
      validate: {
        validator: (value: Date) => value instanceof Date && !isNaN(value.getTime()),
        message: "Slot must be a valid Date",
      },
    },
  },
  {
    timestamps: true,
  },
)

const Timeslot = mongoose.model<ITimeslotDocument>("Timeslot", timeslotSchema)

export default Timeslot

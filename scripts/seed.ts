import dotenv from "dotenv"
import mongoose from "mongoose"
import Timezone from "../src/models/timezone.model"
import Timeslot from "../src/models/timeslot.model"

dotenv.config()

const seedDatabase = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/timezone-timeslot-db"
    await mongoose.connect(mongoUri)
    console.log("Connected to MongoDB")

    // Clear existing data
    await Timezone.deleteMany({})
    await Timeslot.deleteMany({})
    console.log("Cleared existing data")

    // Seed timezones
    const timezones = [
      { id: "PT", name: "Pacific Time", offset: -8 },
      { id: "MT", name: "Mountain Time", offset: -7 },
      { id: "CT", name: "Central Time", offset: -6 },
      { id: "ET", name: "Eastern Time", offset: -5 },
      { id: "GMT", name: "Greenwich Mean Time", offset: 0 },
      { id: "CET", name: "Central European Time", offset: 1 },
      { id: "IST", name: "India Standard Time", offset: 5.5 },
      { id: "JST", name: "Japan Standard Time", offset: 9 },
      { id: "AEST", name: "Australian Eastern Standard Time", offset: 10 },
    ]

    const createdTimezones = await Timezone.insertMany(timezones)
    console.log(`Seeded ${createdTimezones.length} timezones`)

    // Seed timeslots (UTC times)
    const now = new Date()
    const timeslots = []
    for (let i = 0; i < 24; i++) {
      const slot = new Date(now)
      slot.setHours(i, 0, 0, 0)
      timeslots.push({ slot })
    }

    const createdTimeslots = await Timeslot.insertMany(timeslots)
    console.log(`Seeded ${createdTimeslots.length} timeslots`)

    console.log("Database seeding completed successfully!")
    process.exit(0)
  } catch (error) {
    console.error("Database seeding failed:", error)
    process.exit(1)
  }
}

seedDatabase()

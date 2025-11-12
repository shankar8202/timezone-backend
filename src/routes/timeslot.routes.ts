import { Router } from "express"
import TimeslotController from "../controllers/timeslot.controller"

const router = Router()

// GET all timeslots
router.get("/", TimeslotController.getAllTimeslots.bind(TimeslotController))

// GET timeslots by range
router.get("/range", TimeslotController.getTimeslotsByRange.bind(TimeslotController))

// POST create single timeslot
router.post("/", TimeslotController.createTimeslot.bind(TimeslotController))

// POST create multiple timeslots
router.post("/bulk", TimeslotController.createMultipleTimeslots.bind(TimeslotController))

// DELETE timeslot
router.delete("/:id", TimeslotController.deleteTimeslot.bind(TimeslotController))

export default router

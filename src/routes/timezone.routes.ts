import { Router } from "express"
import TimezoneController from "../controllers/timezone.controller"

const router = Router()

// GET all timezones
router.get("/", TimezoneController.getAllTimezones.bind(TimezoneController))

// GET timezone by id
router.get("/:id", TimezoneController.getTimezoneById.bind(TimezoneController))

// POST create new timezone
router.post("/", TimezoneController.createTimezone.bind(TimezoneController))

// PUT update timezone
router.put("/:id", TimezoneController.updateTimezone.bind(TimezoneController))

// DELETE timezone
router.delete("/:id", TimezoneController.deleteTimezone.bind(TimezoneController))

export default router

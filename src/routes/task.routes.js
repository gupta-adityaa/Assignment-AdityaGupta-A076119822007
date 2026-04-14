const TaksControllers = require("../controllers/task.controllers")

const express = require("express")
const router = express.Router()

router.post("/tasks", TaksControllers.createTask)
router.get("/tasks", TaksControllers.getTask)
router.get("/tasks/:id", TaksControllers.getTaskById)
router.put("/tasks/:id", TaksControllers.updateTask)
router.patch("/tasks/:id/done", TaksControllers.markTask)
router.delete("/tasks/:id", TaksControllers.deleteTask)

module.exports = router
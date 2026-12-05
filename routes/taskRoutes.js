
const express = require("express");
const router = express.Router();
const {
    createTask,
    assignTask,
    getAllTasks,
    getSingleTask,
    updateTask,
    updateTaskStatus,
    deleteTask
} = require("../controllers/taskController");
router.post("/", createTask);

router.patch("/:id/assign", assignTask);
router.get("/", getAllTasks);
router.get("/:id", getSingleTask);
router.put("/:id", updateTask);
router.patch("/:id/status", updateTaskStatus);
router.delete("/:id", deleteTask);
module.exports = router;

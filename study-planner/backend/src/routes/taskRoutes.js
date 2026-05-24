const express = require("express");

const router = express.Router();

const taskController = require("../controllers/taskController");

const {
  getTasks,
  createTask,
  deleteTask,
  toggleTask,
  updateTask,
} = taskController;


// ==========================
// GET ALL TASKS
// ==========================
router.get("/", getTasks);


// ==========================
// CREATE TASK
// ==========================
router.post("/", createTask);


// ==========================
// DELETE TASK
// ==========================
router.delete("/:id", deleteTask);


// ==========================
// TOGGLE COMPLETE
// ==========================
router.put("/:id", toggleTask);


// ==========================
// UPDATE TASK
// ==========================
router.patch("/:id", updateTask);


module.exports = router;
const Task = require("../models/Task");


// GET TASKS
const getTasks = async (req, res) => {

  try {

    const tasks = await Task.find();

    res.json(tasks);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

};


// CREATE TASK
const createTask = async (req, res) => {

  try {

    const newTask = new Task({
      title: req.body.title,
      subject: req.body.subject,
      deadline: req.body.deadline,

      // 🔥 FIX
      completed: false,

      // 🔥 FIX
      category: req.body.category || "Study",

      // 🔥 FIX
      priority: req.body.priority || "Medium",

      // 🔥 FIX
      weekDay: req.body.weekDay || "Monday",
    });

    const savedTask = await newTask.save();

    res.status(201).json(savedTask);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};


// DELETE TASK
const deleteTask = async (req, res) => {

  try {

    await Task.findByIdAndDelete(req.params.id);

    res.json({
      message: "Task deleted",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};


// TOGGLE TASK
const toggleTask = async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    // 🔥 FIX
    if (!task) {

      return res.status(404).json({
        message: "Task not found",
      });

    }

    task.completed = !task.completed;

    await task.save();

    res.json(task);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};


// UPDATE TASK
const updateTask = async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    // 🔥 FIX
    if (!task) {

      return res.status(404).json({
        message: "Task not found",
      });

    }

    // 🔥 FIX UPDATE ALL FIELDS
    task.title =
      req.body.title || task.title;

    task.subject =
      req.body.subject || task.subject;

    task.priority =
      req.body.priority || task.priority;

    task.category =
      req.body.category || task.category;

    task.deadline =
      req.body.deadline || task.deadline;

    // 🔥 FIX WEEKDAY
    task.weekDay =
      req.body.weekDay || task.weekDay;

    const updatedTask = await task.save();

    res.json(updatedTask);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};


module.exports = {
  getTasks,
  createTask,
  deleteTask,
  toggleTask,
  updateTask,
};
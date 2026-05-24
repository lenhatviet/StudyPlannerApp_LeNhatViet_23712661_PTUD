const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
  },

  subject: {
    type: String,
    required: true,
  },

  completed: {
    type: Boolean,
    default: false,
  },

  priority: {
    type: String,
    default: "Medium",
  },

  // 🔥 FIX CATEGORY
  category: {
    type: String,
    default: "Study",
  },
weekDay: {
  type: String,
  default: "Monday",
},
  // 🔥 FIX DEADLINE
  deadline: {
    type: String,
    default: "",
  },

});

module.exports = mongoose.model(
  "Task",
  taskSchema
);

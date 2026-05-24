const mongoose = require("mongoose");
const express = require("express");

const cors = require("cors");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const authRoutes =
  require("./routes/authRoutes");
  

app.use(express.json());
app.use(cors());
app.use(express.json());

app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

// ✅ FIX MONGODB CONNECT
mongoose.set("strictQuery", false);

mongoose.connect("mongodb://127.0.0.1:27017/studyplanner")
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log("MongoDB Error:", err);
});


// 👇 ROOT
app.get("/", (req, res) => {
  res.send("API OK");
});


// 👇 SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
import React, { useEffect, useState } from "react";
import "../App.css";
import API from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Calendar.css";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [deadline, setDeadline] = useState("");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Study");
  const [weekDay, setWeekDay] = useState("Monday");
  const [editWeekDay, setEditWeekDay] = useState("Monday");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSubject, setEditSubject] = useState("");
  const [editPriority, setEditPriority] = useState("Medium");

  const [editCategory, setEditCategory] = useState("Study");

  const [editDeadline, setEditDeadline] = useState(""); 
  const [darkMode, setDarkMode] = useState(

  localStorage.getItem("darkMode") === "true"

);

  // 🔥 CALENDAR
  const [date, setDate] = useState(new Date());

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );
  const categoryData = [

  {
    name: "Study",
    value: tasks.filter(
      (t) => t.category === "Study"
    ).length,
  },

  {
    name: "Homework",
    value: tasks.filter(
      (t) => t.category === "Homework"
    ).length,
  },
  

  {
    name: "Exam",
    value: tasks.filter(
      (t) => t.category === "Exam"
    ).length,
  },

  {
    name: "Project",
    value: tasks.filter(
      (t) => t.category === "Project"
    ).length,
  },

  {
    name: "Personal",
    value: tasks.filter(
      (t) => t.category === "Personal"
    ).length,
  },
  

];
const COLORS = [
  "#2196f3",
  "#ff9800",
  "#f44336",
  "#9c27b0",
  "#4caf50",
];
  // 🔥 LOAD TASKS
  const fetchTasks = async () => {
    try {
      const res = await API.get("/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";

  };

  // 🔥 ADD TASK
  const addTask = async () => {

    if (!title || !subject) {
      alert("Please fill all fields");
      return;
    }

    try {

      await API.post("/api/tasks", {
        title,
        subject,
        deadline,
        priority,
        category,
        weekDay,
      });

      setTitle("");
      setSubject("");
      setDeadline("");
      setPriority("Medium");
      setCategory("Study");
      setWeekDay("Monday");

      fetchTasks();

    } catch (err) {

      console.log(err);

    }

  };

  // 🔥 DELETE TASK
  const deleteTask = async (id) => {

    try {

      await API.delete(`/api/tasks/${id}`);

      fetchTasks();

    } catch (err) {

      console.log(err);

    }

  };

const toggleTask = async (id) => {

  console.log("TOGGLE CLICKED");

  try {

    const res = await API.put(`/api/tasks/${id}`);

    console.log(res.data);

    fetchTasks();

  } catch (err) {

    console.log("TOGGLE ERROR");

    console.log(err);

  }

};


  // 🔥 SAVE EDIT
const saveEdit = async (id) => {

  console.log("SAVE CLICKED");

  try {

    const res = await API.patch(`/api/tasks/${id}`, {
      title: editTitle,
      subject: editSubject,
      priority: editPriority,
      category: editCategory,
      deadline: editDeadline,
      weekDay: editWeekDay, 
    });

    console.log(res.data);

    setEditingId(null);

    await fetchTasks();

  } catch (err) {

    console.log("SAVE ERROR");

    console.log(err);

  }

};
  useEffect(() => {

    fetchTasks();

  }, []);

 useEffect(() => {

  if (darkMode) {

    document.body.classList.add("dark");

  } else {

    document.body.classList.remove("dark");

  }

  localStorage.setItem(
    "darkMode",
    darkMode
  );

}, [darkMode]);

  return (

    <div style={{ padding: "40px" }}>

      <h1>📚 Study Planner Dashboard</h1>

      {/* 🔥 TOP BUTTONS */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >

        {/* 🔥 LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "red",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>

        {/* 🔥 DARK MODE */}
        <button
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode
            ? "☀ Light Mode"
            : "🌙 Dark Mode"}
        </button>

      </div>

      {/* 🔥 STATS */}
      <div className="stats-container">

        <div className="stat-card">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{completedTasks}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <h2>{pendingTasks}</h2>
          <p>Pending</p>
        </div>

      </div>

      {/* 🔥 PROGRESS BAR */}
      {/* 🔥 TASKS PER CATEGORY */}
      <div className="category-card">


  

</div>
<div
  style={{
    marginTop: "30px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
  }}
>

  {Object.entries(
    tasks.reduce((acc, task) => {

      const cat = task.category || "Study";

      acc[cat] = (acc[cat] || 0) + 1;

      return acc;

    }, {})
  ).map(([cat, count]) => (

    <div
      key={cat}
      style={{
  background: darkMode
    ? "rgba(17,24,39,0.9)"
    : "white",

  backdropFilter: "blur(10px)",

  padding: "20px",

  borderRadius: "20px",

  color: darkMode
    ? "white"
    : "#222",

  textAlign: "center",

  boxShadow: "0 8px 32px rgba(0,0,0,0.15)",

  border: darkMode
    ? "1px solid rgba(255,255,255,0.08)"
    : "1px solid #eee",
}}
    >

      <h2
  style={{
    margin: 0,
    fontSize: "32px",

    color: darkMode
      ? "white"
      : "#222",
  }}
>
        {count}
      </h2>

      <p
  style={{
    marginTop: "10px",
    fontWeight: "bold",

    color: darkMode
      ? "white"
      : "#555",
  }}
>
        {cat}
      </p>

    </div>

  ))}

</div>
      <div className="progress-section">

        <p>Progress: {progress}%</p>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          ></div>

        </div>

      </div>

      {/* 🔥 ADD TASK */}
      {/* 🔥 TASKS PER CATEGORY */}

<div
  style={{
    marginTop: "40px",

    background: darkMode
      ? "rgba(255,255,255,0.15)"
      : "white",

    padding: "30px",

    borderRadius: "20px",

    backdropFilter: "blur(10px)",

    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  }}
>

  <h2
  className="chart-title"
  style={{
    color: darkMode ? "white" : "#222",
    marginBottom: "20px",
  }}
>
    📊 Tasks Per Category
  </h2>

  <ResponsiveContainer
    width="100%"
    height={350}
  >

    <PieChart>

      <Pie
        data={categoryData}
        cx="50%"
        cy="50%"
        outerRadius={120}
        dataKey="value"
        label
      >

        {categoryData.map(
          (entry, index) => (

            <Cell
              key={index}
              fill={
                COLORS[
                  index % COLORS.length
                ]
              }
            />

          )
        )}

      </Pie>

      <Tooltip
  contentStyle={{
    backgroundColor: darkMode
      ? "#1f2937"
      : "white",

    border: "none",

    color: darkMode
      ? "white"
      : "#222",
  }}
/>

      <Legend
  wrapperStyle={{
    color: darkMode ? "white" : "#222",
  }}
/>

    </PieChart>

  </ResponsiveContainer>

</div>
      <div style={{ marginTop: "20px" }}>

        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
          style={{ marginLeft: "10px" }}
        />

        <input
          type="date"
          value={deadline}
          onChange={(e) =>
            setDeadline(e.target.value)
          }
          style={{ marginLeft: "10px" }}
        />

        {/* 🔥 PRIORITY */}
        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }

          style={{ marginLeft: "10px" }}
        >
          <option value="Low">Low</option>

          <option value="Medium">
            Medium
          </option>

          <option value="High">High</option>

        </select>

        {/* 🔥 CATEGORY */}
        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          style={{ marginLeft: "10px" }}
        >
          <select
  value={weekDay}
  onChange={(e) =>
    setWeekDay(e.target.value)
  }
  style={{ marginLeft: "10px" }}
>
  <option value="Monday">Monday</option>

  <option value="Tuesday">Tuesday</option>

  <option value="Wednesday">Wednesday</option>

  <option value="Thursday">Thursday</option>

  <option value="Friday">Friday</option>

  <option value="Saturday">Saturday</option>

  <option value="Sunday">Sunday</option>
</select>

          <option value="Study">
            Study
          </option>

          <option value="Homework">
            Homework
          </option>

          <option value="Exam">
            Exam
          </option>

          <option value="Project">
            Project
          </option>

          <option value="Personal">
            Personal
          </option>

        </select>

        <button
          onClick={addTask}
          style={{ marginLeft: "10px" }}
        >
          Add Task
        </button>

      </div>

      {/* 🔥 SEARCH + FILTER */}
      <div style={{ marginTop: "20px" }}>

        <input
          type="text"
          placeholder="Search task..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
          style={{ marginLeft: "10px" }}
        >

          <option value="all">All</option>

          <option value="completed">
            Completed
          </option>

          <option value="pending">
            Pending
          </option>

        </select>

      </div>

      {/* 🔥 CALENDAR VIEW */}
      <div
        style={{
          marginTop: "30px",
          marginBottom: "30px",
        }}
      >

        <h2>📅 Calendar View</h2>

        <Calendar
          onChange={setDate}
          value={date}

          tileContent={({ date, view }) => {

            if (view === "month") {

              const hasTask = tasks.some((task) => {

                if (!task.deadline) return false;

                return (
                  new Date(task.deadline)
                    .toDateString() ===
                  date.toDateString()
                );

              });

              if (hasTask) {

                const dayTasks = tasks.filter((task) => {

                  if (!task.deadline) return false;

                  return (
                    new Date(task.deadline)
                      .toDateString() ===
                    date.toDateString()
                  );

                });

                return (

                  <div>

                    <div className="calendar-dot"></div>

                    <div className="calendar-task-count">
                      {dayTasks.length}
                    </div>

                  </div>

                );

              }

              return null;

            }

          }}
        />
        {/* 🔥 SELECT DAY TASKS */}
<div style={{ marginTop: "30px" }}>

  <h2
    style={{
      color: darkMode ? "white" : "#222",
      marginBottom: "20px",
    }}
  >
    📅 Weekly Schedule
  </h2>

  {["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
    .map((dayName, dayIndex) => {

      const dayTasks = tasks.filter((task) => {

        if (!task.deadline) return false;

        return task.weekDay === dayName;

      });

      return (

        <div
          key={dayName}
          style={{
            marginBottom: "20px",
            background: darkMode
              ? "rgba(17,24,39,0.9)"
              : "rgba(255,255,255,0.15)",
            padding: "20px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
            color: darkMode ? "white" : "#222",
          }}
        >

          <h3
  style={{
    color: darkMode
      ? "white"
      : "#222",
  }}
>
  {dayName}
</h3>

          {dayTasks.length === 0 ? (

            <p>No tasks</p>

          ) : (

            dayTasks.map((task) => (

              <div
                key={task._id}
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  borderRadius: "10px",
                  background: darkMode
                    ? "#1f2937"
                    : "#f5f5f5",
                }}
              >

                <strong>{task.title}</strong>

                <p>
                  {task.subject}
                </p>

                <p>
                  📅{" "}
                  {new Date(
                    task.deadline
                  ).toLocaleDateString()}
                </p>

              </div>

            ))

          )}

        </div>

      );

    })}

</div>

        {/* 🔥 SELECTED DAY TASKS */}
        <div style={{ marginTop: "25px" }}>

          <h3
            style={{
              marginBottom: "15px",
              color: "#6c63ff",
              fontWeight: "700",
            }}
          >
            📌 Tasks On This Day
          </h3>

          {tasks
            .filter((task) => {

              if (!task.deadline) return false;

              return (
                new Date(task.deadline)
                  .toDateString() ===
                date.toDateString()
              );

            })

            .map((task) => (

              <div
                key={task._id}
                style={{
                  padding: "18px",
                  marginTop: "15px",
                  borderRadius: "18px",
                  background:
                    "linear-gradient(135deg, #ffffff, #f5f7ff)",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.08)",
                  borderLeft:
                    task.priority === "High"
                      ? "8px solid red"
                      : task.priority === "Medium"
                      ? "8px solid orange"
                      : "8px solid green",
                }}
              >

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >

                  <h3
                    style={{
                      margin: 0,
                      color: "#333",
                    }}
                  >
                    {task.title}
                  </h3>

                  <span
                    style={{
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      color: "white",
                      backgroundColor:
                        task.priority === "High"
                          ? "red"
                          : task.priority === "Medium"
                          ? "orange"
                          : "green",
                    }}
                  >
                    {task.priority}
                  </span>

                </div>

                <p
                  style={{
                    marginTop: "12px",
                    color: "#666",
                    fontSize: "15px",
                  }}
                >
                  📚 {task.subject}
                </p>

                {/* 🔥 CATEGORY */}
                <p
                  style={{
                    marginTop: "8px",
                    fontWeight: "bold",
                    color:
                      task.category === "Exam"
                        ? "red"
                        : task.category === "Project"
                        ? "purple"
                        : task.category === "Homework"
                        ? "orange"
                        : task.category === "Personal"
                        ? "green"
                        : "#2196f3",
                  }}
                >
                  🏷 {task.category || "Study"}
                </p>

                <p
                  style={{
                    marginTop: "10px",
                    fontSize: "14px",
                    color: "#888",
                  }}
                >
                  📅 Deadline:{" "}
                  {new Date(
                    task.deadline
                  ).toLocaleDateString()}
                </p>

              </div>

            ))}

          {tasks.filter((task) => {

            if (!task.deadline) return false;

            return (
              new Date(task.deadline)
                .toDateString() ===
              date.toDateString()
            );

          }).length === 0 && (

            <div
              style={{
                marginTop: "20px",
                padding: "25px",
                borderRadius: "15px",
                backgroundColor: "#f5f5f5",
                textAlign: "center",
                color: "#888",
                fontWeight: "500",
              }}
            >
              🚫 No tasks on this day
            </div>

          )}

        </div>

      </div>

      {/* 🔥 TASK LIST */}
      <div className="task-list">

        {tasks

            .filter((task) => {

            const matchesSearch =
              task.title
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                );

            const matchesFilter =
              filter === "all"
                ? true
                : filter === "completed"
                ? task.completed
                : !task.completed;

            return (
              matchesSearch &&
              matchesFilter
            );
            
            

          })

.sort((a, b) => {

  // 🔥 COMPLETED xuống dưới
  if (a.completed !== b.completed) {

    return a.completed - b.completed;

  }

  // 🔥 SẮP XẾP DEADLINE TĂNG DẦN
  const dateA = a.deadline
    ? new Date(a.deadline)
    : new Date(9999, 11, 31);

  const dateB = b.deadline
    ? new Date(b.deadline)
    : new Date(9999, 11, 31);

  return dateA - dateB;

})

.map((task) => (

            <div
              className="task-card"
              key={task._id}
              style={{
                position: "relative",
                zIndex: 999,
                pointerEvents: "auto",
              }}
            >

              {editingId === task._id ? (
                

                <div
                  style={{
                    width: "100%",
                    position: "relative",
                    zIndex: 999,

            
                  }
                  
                }
                
                >
                  <select
  value={editPriority}
  onChange={(e) =>
    setEditPriority(e.target.value)
  }
  style={{
    marginLeft: "10px",
  }}
>
  <option value="Low">Low</option>

  <option value="Medium">
    Medium
  </option>

  <option value="High">High</option>
</select>

<select
  value={editCategory}
  onChange={(e) =>
    setEditCategory(e.target.value)
  }
  style={{
    marginLeft: "10px",
  }}
>
  <select
  value={editWeekDay}
  onChange={(e) =>
    setEditWeekDay(e.target.value)
  }
  style={{
    marginLeft: "10px",
  }}
>
  <option value="Monday">Monday</option>

  <option value="Tuesday">Tuesday</option>

  <option value="Wednesday">Wednesday</option>

  <option value="Thursday">Thursday</option>

  <option value="Friday">Friday</option>

  <option value="Saturday">Saturday</option>

  <option value="Sunday">Sunday</option>
</select>
  <option value="Study">
    Study
  </option>

  <option value="Homework">
    Homework
  </option>

  <option value="Exam">
    Exam
  </option>

  <option value="Project">
    Project
  </option>

  <option value="Personal">
    Personal
  </option>
</select>

<input
  type="date"
  value={editDeadline}
  onChange={(e) =>
    setEditDeadline(e.target.value)
  }
  style={{
    marginLeft: "10px",
  }}
/>

                  <input
                    value={editTitle}
                    onChange={(e) =>
                      setEditTitle(
                        e.target.value
                      )
                    }
                  />

                  <input
                    value={editSubject}
                    onChange={(e) =>
                      setEditSubject(
                        e.target.value
                      )
                    }
                    style={{
                      marginLeft: "10px",
                    }}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      saveEdit(task._id)
                    }
                    style={{
                      marginLeft: "10px",
                      position: "relative",
                      zIndex: 9999,
                      pointerEvents: "auto",
                    }}
                  >
                    Save
                  </button>

                </div>

              ) : (

                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >

                  <div>

                    <h3
                      style={{
                        textDecoration:
                          task.completed
                            ? "line-through"
                            : "none",

                        color:
                          task.completed
                            ? "gray"
                            : "black",
                      }}
                    >
                      {task.title}
                    </h3>

                    <p>{task.subject}</p>

                    {/* 🔥 CATEGORY */}
                    <p>

                      Category:{" "}

                      <strong
                        style={{
                          color:
                            task.category === "Exam"
                              ? "red"
                              : task.category === "Project"
                              ? "purple"
                              : task.category === "Homework"
                              ? "orange"
                              : task.category === "Personal"
                              ? "green"
                              : "blue",
                        }}
                      >
                        {task.category || "Study"}
                      </strong>

                    </p>

                    <p>

                      Priority:{" "}
                      <p>

  Weekly Day:{" "}

  <strong
    style={{
      color: "#6c63ff",
    }}
  >
    {task.weekDay || "Monday"}
  </strong>

</p>

                      <strong
                        style={{
                          color:
                            task.priority === "High"
                              ? "red"
                              : task.priority ===
                                "Medium"
                              ? "orange"
                              : "green",
                        }}
                      >
                        {task.priority ||
                          "Medium"}
                      </strong>

                    </p>

                    <p>

  Deadline:{" "}

  {task.deadline
    ? new Date(
        task.deadline
      ).toLocaleDateString()
    : "No deadline"}

  {/* 🔥 OVERDUE */}
  {task.deadline &&
    !task.completed &&
    new Date(task.deadline) < new Date() && (
      <span
        style={{
          marginLeft: "10px",
          background: "red",
          color: "white",
          padding: "4px 10px",
          borderRadius: "10px",
          fontSize: "12px",
          fontWeight: "bold",
        }}
      >
        OVERDUE
      </span>
    )}

</p>

                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      position: "relative",
                      zIndex: 9999,
                    }}
                  >

                    <button
                      type="button"
                      onClick={() => {

                        setEditingId(
                          task._id
                        );

                        setEditTitle(
                          task.title
                        );

                        setEditSubject(
                          task.subject
                        );
                        setEditPriority(task.priority);

                        setEditCategory(task.category);
                        
                        setEditDeadline(
                          task.deadline
                            ? task.deadline.split("T")[0]
                            : ""
                            
                        );
                        setEditWeekDay(task.weekDay || "Monday");
                      }}
                      style={{
                        position: "relative",
                        zIndex: 9999,
                        pointerEvents: "auto",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        toggleTask(task._id)
                      }
                      style={{
                        position: "relative",
                        zIndex: 9999,
                        pointerEvents: "auto",
                      }}
                    >
                      {task.completed
                        ? "Undo"
                        : "Complete"}
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() =>
                        deleteTask(task._id)
                      }
                      style={{
                        position: "relative",
                        zIndex: 9999,
                        pointerEvents: "auto",
                      }}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              )}

            </div>

          ))}

      </div>

    </div>

  );

}

export default Dashboard;

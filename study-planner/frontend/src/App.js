import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <div className="app">

        <header className="header">
          📚 Study Planner
        </header>

        <main className="main">

          <Routes>

            <Route
              path="/"
              element={<Login />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

          </Routes>

        </main>

        <footer className="footer">
          © 2026 Study Planner
        </footer>

      </div>

    </BrowserRouter>

  );

}

export default App;
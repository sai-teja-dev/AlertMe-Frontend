// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddTask from "./pages/AddTask";
import Overview from "./pages/Overview";
import TaskView from "./pages/TaskView";
import EditTask from "./pages/EditTask";
import FeatureBalls from "./components/FeatureBalls";
import TaskListPage from "./pages/TaskListPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import { AuthProvider } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          {/* standalone view of the feature list */}
          <Route path="/features" element={<FeatureBalls />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route element={<RequireAuth />}>
            <Route path="/add" element={<AddTask />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/task/:id" element={<TaskView />} />
            <Route path="/edit/:id" element={<EditTask />} />
            <Route path="/tasks" element={<TaskListPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

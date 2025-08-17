import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Dashboard from "./pages/Dashboard";
import AddTopics from "./pages/AddTopics";
import GenerateAI from "./pages/GenerateAI";
import ManualQuestions from "./pages/ManualQuestions";
import ReviewQuestions from "./pages/ReviewQuestions";
import ConfigurePaper from "./pages/ConfigurePaper";
import Export from "./pages/Export";

export default function App() {
  return (
    <div className="min-h-screen relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      <Navbar />
      <main className="max-w-1xl mx-auto  ">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-topics"
            element={
              <ProtectedRoute>
                <AddTopics />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai-generate"
            element={
              <ProtectedRoute>
                <GenerateAI />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manual"
            element={
              <ProtectedRoute>
                <ManualQuestions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/review"
            element={
              <ProtectedRoute>
                <ReviewQuestions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/configure"
            element={
              <ProtectedRoute>
                <ConfigurePaper />
              </ProtectedRoute>
            }
          />
          <Route
            path="/export"
            element={
              <ProtectedRoute>
                <Export />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

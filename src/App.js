import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import Resources from "./pages/Resources";
import Settings from "./pages/Settings";

export default function App() {
  
  return (
  <Router>
  <div className="min-h-screen flex bg-gray-50">
    <Sidebar />
    <main className="flex-1 p-8">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/settings" element={<Settings />} />
        </Routes>
    </main>
  </div>
  </Router>
  );
}


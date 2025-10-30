import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "./lib/supabaseClient";
import LoginForm from "./components/auth/LoginForm";
import SignupForm from "./components/auth/SignupForm";
import RoleSelection from "./components/auth/RoleSelection";
import ForgotPassword from "./components/auth/ForgotPassword";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import "./index.css";

function App() {
  // ✅ Use React effect to set SEO metadata dynamically
  useEffect(() => {
    document.title =
      "Saka Keja - House Hunting Solutions | Find Affordable Houses in Kenya";

    const metaTags = [
      { name: "description", content: "Find affordable houses across Kenya - bedsitters, 1 & 2 bedroom apartments, and BnBs in Nairobi, Mombasa, Kisumu, Thika. Your trusted house hunting solution." },
      { name: "keywords", content: "cheap houses Kenya, bedsitter Nairobi, 1 bedroom Thika, 2 bedroom Mombasa, affordable BnB Kisumu, rent Kenya, apartments in Kenya, Saka Keja, house hunting solutions" },
      { property: "og:title", content: "Saka Keja - House Hunting Solutions" },
      { property: "og:description", content: "Find affordable houses across Kenya - bedsitters, 1 & 2 bedroom apartments, and BnBs." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: window.location.origin },
      { property: "og:image", content: "https://i.postimg.cc/3J5tKCDB/Chat-GPT-Image-Oct-30-2025-12-30-40-PM-removebg-preview.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Saka Keja - House Hunting Solutions" },
      { name: "twitter:description", content: "Find affordable houses across Kenya - bedsitters, 1 & 2 bedroom apartments, and BnBs." },
      { name: "twitter:image", content: "https://i.postimg.cc/3J5tKCDB/Chat-GPT-Image-Oct-30-2025-12-30-40-PM-removebg-preview.png" },
    ];

    metaTags.forEach((tag) => {
      const element = document.createElement("meta");
      Object.entries(tag).forEach(([key, value]) => element.setAttribute(key, value));
      document.head.appendChild(element);
    });

    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = window.location.origin;
    document.head.appendChild(link);
  }, []);

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/role-selection" element={<RoleSelection />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <div>Lessor Dashboard - Coming Soon</div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <div>Tenant Home - Coming Soon</div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <div>Admin Dashboard - Coming Soon</div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/id-upload"
            element={
              <ProtectedRoute>
                <div>ID Upload - Coming Soon</div>
              </ProtectedRoute>
            }
          />

          {/* Default and 404 */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

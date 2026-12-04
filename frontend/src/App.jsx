

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Authentication
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Login
import Login from "./pages/Login";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import Faculty from "./pages/admin/Faculty";
import Subjects from "./pages/admin/subjects";
import Divisions from "./pages/admin/Divisions";
import LoadDistribution from "./pages/admin/LoadDistribution";
import GenerateTimetable from "./pages/admin/GenerateTimetable";
import ManageTimetable from "./pages/admin/ManageTimetable";
import Settings from "./pages/admin/Settings";

// Teacher Pages
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import MyTimetable from "./pages/teacher/MyTimetable";
import MyWorkload from "./pages/teacher/MyWorkload";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Login Route */}
          <Route path="/" element={<Login />} />

          {/* ================= ADMIN ROUTES ================= */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="Admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/faculty"
            element={
              <ProtectedRoute allowedRole="Admin">
                <Faculty />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/subjects"
            element={
              <ProtectedRoute allowedRole="Admin">
                <Subjects />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/divisions"
            element={
              <ProtectedRoute allowedRole="Admin">
                <Divisions />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/load-distribution"
            element={
              <ProtectedRoute allowedRole="Admin">
                <LoadDistribution />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/generate"
            element={
              <ProtectedRoute allowedRole="Admin">
                <GenerateTimetable />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/timetable"
            element={
              <ProtectedRoute allowedRole="Admin">
                <ManageTimetable />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/Settings"
            element={
              <ProtectedRoute allowedRole="Admin">
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* ================= TEACHER ROUTES ================= */}

          <Route
            path="/teacher"
            element={
              <ProtectedRoute allowedRole="Teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/timetable"
            element={
              <ProtectedRoute allowedRole="Teacher">
                <MyTimetable />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teacher/workload"
            element={
              <ProtectedRoute allowedRole="Teacher">
                <MyWorkload />
              </ProtectedRoute>
            }
          />

          {/* Invalid URL */}
          <Route path="*" element={<Login />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

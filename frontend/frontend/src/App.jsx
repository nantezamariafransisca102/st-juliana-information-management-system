import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./LoginPage";
import Dashboard from "./Dashboard";
import AcademicOfficeDashboard from "./AcademicOfficeDashboard";
import "./App.css";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LoginPage />} />

      {/* Role-Based Dashboard Routes */}
      <Route path="/academic_office" element={<AcademicOfficeDashboard />} />
      <Route path="/academic-office/*" element={<AcademicOfficeDashboard />} />
      <Route path="/teacher" element={<Dashboard />} />
      <Route path="/headteacher" element={<Dashboard />} />
      <Route path="/bursar" element={<Dashboard />} />
      <Route path="/deputy_headteacher" element={<Dashboard />} />

      {/* Fallback for undefined routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminIT from "./pages/admin/AdminIT";
import AdminMath from "./pages/admin/AdminMath";
import AdminNature from "./pages/admin/AdminNature";
import Courses from "./pages/admin/Courses";
import Login from "./pages/admin/Login";
import Register from "./pages/admin/Register";
import { ThemeProvider } from "./context/ThemeContext"; // 👈 importăm providerul

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Pagini publice */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Grupare pagini admin sub DashboardLayout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="courses" element={<Courses />} />
            <Route path="adminit" element={<AdminIT />} />
            <Route path="adminmath" element={<AdminMath />} />
            <Route path="adminnature" element={<AdminNature />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}




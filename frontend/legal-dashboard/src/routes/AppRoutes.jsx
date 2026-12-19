import { Navigate, Route, Routes } from "react-router-dom";

import Login from "../pages/Login";
import Overview from "../pages/Overview";
import Cases from "../pages/Cases";
import Documents from "../pages/Documents";
import Settings from "../pages/Settings";
import CareerApplications from "../career/CareerApplications";

import DashboardLayout from "../components/layout/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";
import authService from "../services/authService";

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          authService.isAuthenticated()
            ? <Navigate to="/" replace />
            : <Login />
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/career" element={<CareerApplications />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
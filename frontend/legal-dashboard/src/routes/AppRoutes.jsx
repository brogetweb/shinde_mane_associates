
import { Navigate, Route, Routes } from "react-router-dom";

import Login from "../pages/Login";
import Overview from "../pages/Overview";
import Cases from "../pages/Cases";
import Documents from "../pages/Documents";
import Settings from "../pages/Settings";
import CareerApplications from "../career/CareerApplications";

import CaseOverview from "../pages/CaseOverview";
import HearingCalendar from "../pages/HearingCalender";
import CaseAnalytics from "../pages/CaseAnalytics";
import CaseDocumentsPage from "../pages/CaseDocumentsPage";
import CaseReports from "../pages/CaseReports";

import DashboardLayout from "../components/layout/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";
import authService from "../services/authService";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Route */}
      <Route
        path="/login"
        element={
          authService.isAuthenticated()
            ? <Navigate to="/" replace />
            : <Login />
        }
      />

      {/* Protected Dashboard Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Overview />} />

          {/* Case Management */}
          <Route
            path="/case-overview"
            element={<CaseOverview />}
          />

          <Route
            path="/cases"
            element={<Cases />}
          />

          <Route
            path="/hearings"
            element={<HearingCalendar />}
          />

          <Route
  path="cases-analytics"
  element={<CaseAnalytics />}
/>

          <Route
            path="/case-documents"
            element={<CaseDocumentsPage />}
          />

          <Route
            path="/case-reports"
            element={<CaseReports />}
          />

          {/* Existing Pages */}
          <Route path="/documents" element={<Documents />} />
          <Route path="/career" element={<CareerApplications />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

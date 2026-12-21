import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout() {
  const location = useLocation();

  const titles = {
    "/dashboard": "Dashboard Overview",
    "/dashboard/statistics": "Website Statistics",

    "/dashboard/content/practice-areas": "Practice Areas",
    "/dashboard/content/expertise": "Areas of Expertise",
    "/dashboard/content/courts": "Courts",
    "/dashboard/content/team": "Our Team",
    "/dashboard/content/about": "About Us",
    "/dashboard/content/testimonials": "Testimonials",
    "/dashboard/content/panel-advocates": "Panel Advocates",
    "/dashboard/content/blogs": "Blogs & News",
    "/dashboard/content/media-events": "Media & Events",
    "/dashboard/content/achievements": "Achievements",
    "/dashboard/content/case-statistics": "Case Statistics",
    "/dashboard/content/office": "Office Information",

    "/dashboard/change-password": "Change Password",
    "/dashboard/content/settings": "Website Settings",
  };

  const title = titles[location.pathname] || "Content Management";

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Header title={title} />

        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout() {
  const location = useLocation();

  const titles = {
    "/": "Dashboard Overview",
    "/statistics": "Website Statistics",
    '/settings': 'Website Settings',
    "/content/practice-areas": "Practice Areas",
    "/content/expertise": "Areas of Expertise",
    "/content/courts": " Courts",
    "/content/team": "Our Team",
    "/content/about": "About Us",
    "/content/testimonials": "Testimonials",
    "/content/panel-advocates":"Panel Advocates",
    "/content/blogs": "Blogs & News",
    "/content/media-events": "Media & Events",
    "/content/achievements": "Achievements",
    "/content/case-statistics": "Case Statistics",
    "/content/office": "Office Information",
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

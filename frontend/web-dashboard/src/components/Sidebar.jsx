
import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Scale,
  Users,
  MessageSquare,
  Newspaper,
  Image,
  Phone,
  Settings,
  LogOut,
  Globe,
  Info,
  Award,
  ImageIcon,
  ChartNoAxesCombined,
  Files,
  ChevronDown,
  Mail,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

import { logoutAdmin } from "../services/auth";

const contentItems = [
  { title: "Hero & Banners", path: "/content/hero", icon: Image },
  { title: "Practice Areas", path: "/content/practice-areas", icon: BriefcaseBusiness },
  { title: "Expertise", path: "/content/expertise", icon: Scale },
  { title: "Courts & Authorities", path: "/content/courts", icon: Scale},
  { title: "Our Team", path: "/content/team", icon: Users },
  { title: "About Us", path: "/content/about", icon: Info },
  { title: "Testimonials", path: "/content/testimonials", icon: MessageSquare },
  {title: "Panel Advocates",path: "/content/panel-advocates", icon: Users },
  { title: "Blogs & News", path: "/content/blogs", icon: Newspaper },
  { title: "Media & Events", path: "/content/media-events", icon: ImageIcon },
  { title: "Achievements", path: "/content/achievements", icon: Award },
  { title: "Case Statistics", path: "/content/case-statistics",icon: ChartNoAxesCombined },
  { title: "Office Information", path: "/content/office", icon: Phone },
];

const settingsItems = [
  { title: "General Settings", section: "general", icon: Settings },
  { title: "Contact & Enquiry", section: "contact", icon: Mail },
  { title: "Social Media Links", section: "social", icon: Share2 },
  { title: "Disclaimer Settings", section: "disclaimer", icon: ShieldCheck },
  { title: "Website Controls", section: "controls", icon: SlidersHorizontal },
];

export default function Sidebar() {
  const location = useLocation();

  const isContentPage =
    location.pathname.startsWith("/content/") &&
    location.pathname !== "/content/settings";

  const isSettingsPage = location.pathname === "/content/settings";

  const activeSection =
    new URLSearchParams(location.search).get("section") || "general";

  const [contentOpen, setContentOpen] = useState(isContentPage);
  const [settingsOpen, setSettingsOpen] = useState(isSettingsPage);

  useEffect(() => {
    if (isContentPage) setContentOpen(true);
    if (isSettingsPage) setSettingsOpen(true);
  }, [location.pathname, isContentPage, isSettingsPage]);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">B</div>
        <div>
          <h2>Website Admin</h2>
          <span>Management Panel</span>
        </div>
      </div>

      <div className="sidebar-label">MAIN MENU</div>

      <nav className="sidebar-nav">
        {/* Overview */}
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <LayoutDashboard size={19} />
          <span>Overview</span>
        </NavLink>

        {/* Website Content Dropdown */}
        <div className="sidebar-dropdown">
          <button
            type="button"
            className={`sidebar-link sidebar-dropdown-toggle ${
              isContentPage ? "active" : ""
            }`}
            onClick={() => setContentOpen((prev) => !prev)}
            aria-expanded={contentOpen}
          >
            <Files size={19} />
            <span>Website Content</span>
            <ChevronDown
              size={17}
              className={`dropdown-arrow ${contentOpen ? "rotated" : ""}`}
            />
          </button>

          {contentOpen && (
            <div className="sidebar-submenu">
              {contentItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `sidebar-sublink ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={17} />
                    <span>{item.title}</span>
                  </NavLink>
                );
              })}
            </div>
          )}
        </div>

        {/* Statistics */}
        <NavLink
          to="/statistics"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <ChartNoAxesCombined size={19} />
          <span>Statistics</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noreferrer"
          className="sidebar-link"
        >
          <Globe size={19} />
          <span>View Website</span>
        </a>

        <button
          type="button"
          className="sidebar-link logout-button"
          onClick={logoutAdmin}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

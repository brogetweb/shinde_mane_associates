
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Scale,
  Users,
  MessageSquare,
  Newspaper,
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
  LockKeyhole,
  Menu,
  X,
} from "lucide-react";

import { logoutAdmin } from "../services/auth";

const contentItems = [
  { title: "Hero & Banners", path: "/dashboard/content/hero", icon: ImageIcon },
  { title: "Practice Areas", path: "/dashboard/content/practice-areas", icon: BriefcaseBusiness },
  { title: "Expertise", path: "/dashboard/content/expertise", icon: Scale },
  { title: "Courts & Authorities", path: "/dashboard/content/courts", icon: Scale },
  { title: "Our Team", path: "/dashboard/content/team", icon: Users },
  { title: "About Us", path: "/dashboard/content/about", icon: Info },
  { title: "Testimonials", path: "/dashboard/content/testimonials", icon: MessageSquare },
  { title: "Panel Advocates", path: "/dashboard/content/panel-advocates", icon: Users },
  { title: "Blogs & News", path: "/dashboard/content/blogs", icon: Newspaper },
  { title: "Media & Events", path: "/dashboard/content/media-events", icon: ImageIcon },
  { title: "Achievements", path: "/dashboard/content/achievements", icon: Award },
  { title: "Case Statistics", path: "/dashboard/content/case-statistics", icon: ChartNoAxesCombined },
  { title: "Office Information", path: "/dashboard/content/office", icon: Phone },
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

  const [contentOpen, setContentOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isContentPage =
    location.pathname.startsWith("/dashboard/content/") &&
    location.pathname !== "/dashboard/content/settings";

  const isSettingsPage =
    location.pathname === "/dashboard/content/settings";

  const isPasswordPage =
    location.pathname === "/dashboard/change-password";

  const activeSection =
    new URLSearchParams(location.search).get("section") || "general";

  useEffect(() => {
    if (isContentPage) setContentOpen(true);
    if (isSettingsPage) setSettingsOpen(true);
  }, [location.pathname, isContentPage, isSettingsPage]);

  // Close mobile sidebar after navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Lock background scrolling while drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        className="mobile-sidebar-toggle"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="mobile-sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">B</div>

          <div>
            <h2>Website Admin</h2>
            <span>Management Panel</span>
          </div>

          <button
            type="button"
            className="mobile-sidebar-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          {/* Overview */}
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <LayoutDashboard size={19} />
            <span>Overview</span>
          </NavLink>

          {/* Website Content */}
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
            to="/dashboard/statistics"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <ChartNoAxesCombined size={19} />
            <span>Statistics</span>
          </NavLink>

          {/* Website Settings */}
          {/* <div className="sidebar-dropdown">
            <button
              type="button"
              className={`sidebar-link sidebar-dropdown-toggle ${
                isSettingsPage ? "active" : ""
              }`}
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-expanded={settingsOpen}
            >
              <Settings size={19} />
              <span>Website Settings</span>

              <ChevronDown
                size={17}
                className={`dropdown-arrow ${settingsOpen ? "rotated" : ""}`}
              />
            </button>

            {settingsOpen && (
              <div className="sidebar-submenu">
                {settingsItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.section}
                      to={`/dashboard/content/settings?section=${item.section}`}
                      className={({ isActive }) =>
                        `sidebar-sublink ${
                          isActive && activeSection === item.section
                            ? "active"
                            : ""
                        }`
                      }
                    >
                      <Icon size={17} />
                      <span>{item.title}</span>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div> */}

          {/* Change Password */}
          <NavLink
            to="/dashboard/change-password"
            className={({ isActive }) =>
              `sidebar-link ${isActive || isPasswordPage ? "active" : ""}`
            }
          >
            <LockKeyhole size={19} />
            <span>Change Password</span>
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
    </>
  );
}

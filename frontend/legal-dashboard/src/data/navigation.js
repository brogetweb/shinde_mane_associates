import {
  LayoutDashboard,
  BriefcaseBusiness,
  FolderOpen,
  Users,
  Settings
} from "lucide-react";

export const navigationItems = [
  {
    label: "Overview",
    path: "/",
    icon: LayoutDashboard
  },
  {
    label: "Cases",
    path: "/cases",
    icon: BriefcaseBusiness
  },
  {
    label: "Documents",
    path: "/documents",
    icon: FolderOpen
  },
  {
    label: "Career Applications",
    path: "/career",
    icon: Users
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings
  }
];
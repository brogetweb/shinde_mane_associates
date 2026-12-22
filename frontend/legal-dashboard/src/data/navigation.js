
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Files,
  CalendarDays,
  FolderOpen,
  FileSpreadsheet,
  Settings,
  Users,
   ChartNoAxesCombined,
} from "lucide-react";

export const navigationItems = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Case Overview",
    path: "/case-overview",
    icon: BriefcaseBusiness,
  },
  {
    label: "All Cases",
    path: "/cases",
    icon: BriefcaseBusiness,
  },
  {
    label: "Hearing Calendar",
    path: "/hearings",
    icon: CalendarDays,
  },
  {
  label: "Cases Analytics",
  path: "/cases-analytics",
  icon: ChartNoAxesCombined,
},
  {
    label: "Case Documents",
    path: "/case-documents",
    icon: FolderOpen,
  },
  {
    label: "Case Reports",
    path: "/case-reports",
    icon: FileSpreadsheet,
  },
  {
    label: "Documents",
    path: "/documents",
    icon: Files,
  },
  {
    label: "Career Applications",
    path: "/career",
    icon: Users,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

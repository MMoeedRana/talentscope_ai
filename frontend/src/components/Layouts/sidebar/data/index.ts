import * as Icons from "../icons";

export interface NavSubItem {
  title: string;
  url: string;
}

export interface NavItem {
  title: string;
  url?: string;
  icon: any;
  items: NavSubItem[];
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_DATA: NavSection[] = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: Icons.HomeIcon,
        items: [],
      },
      {
        title: "Jobs",
        url: "/dashboard/jobs",
        icon: Icons.Table,
        items: [],
      },
      {
        title: "Analytics",
        icon: Icons.PieChart,
        url: "/dashboard/analytics",
        items: [],
      },
      {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Icons.Alphabet,
        items: [],
      },
    ],
  },
];

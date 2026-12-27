import {
  Archive,
  BriefcaseBusiness,
  FileSearch,
  FileText,
  FlaskConical,
  Handshake,
  History,
  Inbox,
  Landmark,
  Library,
  Radar,
  Send,
  Settings,
  SquareKanban,
  Sun,
  Target,
  type LucideIcon,
} from "lucide-react";

export type GroupTone = "brand" | "sky" | "verified" | "ink";

export type NavItem = { label: string; href: string; icon: LucideIcon; count?: number; urgent?: boolean };
export type NavGroup = { label?: string; tone: GroupTone; items: NavItem[] };

/*
  The menu follows the work: find a company, reach it, win the project, run the
  system. Each group keeps one colour, the same one its charts use.
*/
export const groups: NavGroup[] = [
  { tone: "brand", items: [{ label: "Today", href: "/", icon: Sun }] },
  {
    label: "Find",
    tone: "brand",
    items: [
      { label: "Signals", href: "/signals", icon: Radar, count: 42 },
      { label: "Knowledge Centre", href: "/knowledge-centre", icon: Library },
      { label: "Dossiers", href: "/dossiers", icon: FileSearch },
    ],
  },
  {
    label: "Reach",
    tone: "sky",
    items: [
      { label: "Outreach", href: "/outreach", icon: Send, count: 6, urgent: true },
      { label: "Partners", href: "/partners", icon: Handshake },
      { label: "Reactivation", href: "/reactivation", icon: History },
      { label: "Associations", href: "/associations", icon: Landmark },
      { label: "Enquiries", href: "/enquiries", icon: Inbox, count: 2 },
    ],
  },
  {
    label: "Win",
    tone: "verified",
    items: [
      { label: "Pipeline", href: "/pipeline", icon: SquareKanban },
      { label: "Proposals", href: "/proposals", icon: FileText, count: 2, urgent: true },
    ],
  },
  {
    label: "Run",
    tone: "ink",
    items: [
      { label: "Scorecard", href: "/scorecard", icon: Target },
      { label: "Learning Centre", href: "/learning", icon: FlaskConical },
      { label: "Company Profile", href: "/company-profile", icon: BriefcaseBusiness },
      { label: "Projects", href: "/projects", icon: Archive },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function locate(pathname: string) {
  for (const group of groups) {
    const item = group.items.find((i) => isActive(pathname, i.href));
    if (item) return { group, item };
  }
  return { group: groups[0], item: groups[0].items[0] };
}

/* The six stages a signal sits in, coloured along the journey from signal to reply. */
export const stageColors = ["#8f72ff", "#6a5cf6", "#2f80ff", "#f5a524", "#17a9c9", "#12a676"];

/*
  Sample data for the UI build. Every company, person, source and event below is
  fictional and exists only to fill the screens. Replace this file with API calls.
  The service names are the lead services from IMR's 2027 strategy; the project
  rows are placeholders except where noted.
*/

export type SignalTypeKey = "ma" | "partnership" | "launch" | "expansion" | "startup";

export const signalTypes: { key: SignalTypeKey; name: string }[] = [
  { key: "ma", name: "Merger and acquisition" },
  { key: "partnership", name: "Partnership" },
  { key: "launch", name: "New product launch" },
  { key: "expansion", name: "Expansion or new facility" },
  { key: "startup", name: "Funded startup or new business" },
];

export const typeName = (key: SignalTypeKey) => signalTypes.find((t) => t.key === key)!.name;

export type Confidence = "High" | "Medium" | "Low";
export type Stage =
  | "New"
  | "Compatible"
  | "Contact found"
  | "Awaiting approval"
  | "Sent"
  | "Replied"
  | "Held";

export type Source = { title: string; site: string; published: string };

export type Signal = {
  id: string;
  ref: string;
  company: string;
  headline: string;
  type: SignalTypeKey;
  eventDate: string;
  industry: string;
  city: string;
  country: string;
  confidence: Confidence;
  sources: Source[];
  fit: number | null;
  stage: Stage;
  owner: string | null;
  contactReady: boolean;
};

export const signals: Signal[] = [
  {
    id: "sg-1042",
    ref: "SG-1042",
    company: "Greenfern Hospitals",
    headline: "Plans a 200-bed multi-specialty hospital at Kokapet, Hyderabad",
    type: "expansion",
    eventDate: "2026-12-22",
    industry: "Healthcare",
    city: "Hyderabad",
    country: "India",
    confidence: "High",
    sources: [
      { title: "Greenfern to build 200-bed hospital at Kokapet", site: "newsroom.greenfern.example", published: "2026-12-22" },
      { title: "Hospital chain announces Hyderabad expansion", site: "businessdaily.example", published: "2026-12-22" },
      { title: "New 200-bed facility planned in west Hyderabad", site: "healthtrade.example", published: "2026-12-23" },
    ],
    fit: 86,
    stage: "Awaiting approval",
    owner: "Akshay Patil",
    contactReady: true,
  },
  {
    id: "sg-1041",
    ref: "SG-1041",
    company: "Novaquill Medtech",
    headline: "Raises a Series B round to scale point-of-care diagnostic devices",
    type: "startup",
    eventDate: "2026-12-21",
    industry: "Healthcare devices",
    city: "Bengaluru",
    country: "India",
    confidence: "High",
    sources: [
      { title: "Novaquill closes Series B", site: "startupledger.example", published: "2026-12-21" },
      { title: "Diagnostics startup raises growth round", site: "businessdaily.example", published: "2026-12-21" },
    ],
    fit: 78,
    stage: "Contact found",
    owner: "Akshay Patil",
    contactReady: true,
  },
  {
    id: "sg-1039",
    ref: "SG-1039",
    company: "Northfield Polymers",
    headline: "Acquires the speciality compounds unit of Kestrel Speciality Chem",
    type: "ma",
    eventDate: "2026-12-19",
    industry: "Manufacturing",
    city: "Ahmedabad",
    country: "India",
    confidence: "Medium",
    sources: [
      { title: "Northfield buys compounds business", site: "exchangefilings.example", published: "2026-12-19" },
      { title: "Polymer maker expands through acquisition", site: "chemtrade.example", published: "2026-12-20" },
    ],
    fit: 74,
    stage: "Compatible",
    owner: null,
    contactReady: false,
  },
  {
    id: "sg-1037",
    ref: "SG-1037",
    company: "Saffron Table Foods",
    headline: "Launches a ready-to-cook range in the UAE and Saudi Arabia",
    type: "launch",
    eventDate: "2026-12-18",
    industry: "FMCG",
    city: "Dubai",
    country: "UAE",
    confidence: "High",
    sources: [
      { title: "Saffron Table enters GCC ready-to-cook", site: "gccretail.example", published: "2026-12-18" },
      { title: "New range reaches Gulf shelves", site: "newsroom.saffrontable.example", published: "2026-12-18" },
      { title: "Indian food brand launches in the Gulf", site: "businessdaily.example", published: "2026-12-19" },
      { title: "Ready-to-cook launch listing", site: "presswire.example", published: "2026-12-19" },
    ],
    fit: 69,
    stage: "Sent",
    owner: "Akshay Patil",
    contactReady: true,
  },
  {
    id: "sg-1034",
    ref: "SG-1034",
    company: "Torqline Auto Components",
    headline: "Signs a technology partnership with Helix Drives for EV drivetrain parts",
    type: "partnership",
    eventDate: "2026-12-17",
    industry: "Automotive",
    city: "Chennai",
    country: "India",
    confidence: "Medium",
    sources: [{ title: "Torqline and Helix sign EV parts pact", site: "autoassociation.example", published: "2026-12-17" }],
    fit: null,
    stage: "New",
    owner: null,
    contactReady: false,
  },
  {
    id: "sg-1031",
    ref: "SG-1031",
    company: "Pinewell Diagnostics",
    headline: "To be acquired by Calder Health Partners",
    type: "ma",
    eventDate: "2026-12-16",
    industry: "Healthcare",
    city: "Mumbai",
    country: "India",
    confidence: "High",
    sources: [
      { title: "Calder to acquire Pinewell", site: "exchangefilings.example", published: "2026-12-16" },
      { title: "Diagnostics chain changes hands", site: "businessdaily.example", published: "2026-12-16" },
      { title: "Deal announced in diagnostics", site: "healthtrade.example", published: "2026-12-17" },
    ],
    fit: 81,
    stage: "Replied",
    owner: "Akshay Patil",
    contactReady: true,
  },
  {
    id: "sg-1028",
    ref: "SG-1028",
    company: "Coldharbour Logistics",
    headline: "Announces a second cold-storage facility at Chakan, Pune",
    type: "expansion",
    eventDate: "2026-12-15",
    industry: "Logistics",
    city: "Pune",
    country: "India",
    confidence: "High",
    sources: [
      { title: "Coldharbour to add Chakan cold store", site: "newsroom.coldharbour.example", published: "2026-12-15" },
      { title: "Cold chain capacity grows near Pune", site: "businessdaily.example", published: "2026-12-16" },
    ],
    fit: 72,
    stage: "Compatible",
    owner: null,
    contactReady: false,
  },
  {
    id: "sg-1025",
    ref: "SG-1025",
    company: "Brightleaf Retail",
    headline: "Opens its first stores in Nashik and Kolhapur",
    type: "expansion",
    eventDate: "2026-12-14",
    industry: "Retail",
    city: "Nashik",
    country: "India",
    confidence: "Low",
    sources: [{ title: "Brightleaf opens in two cities", site: "presswire.example", published: "2026-12-14" }],
    fit: null,
    stage: "New",
    owner: null,
    contactReady: false,
  },
  {
    id: "sg-1019",
    ref: "SG-1019",
    company: "Harrowgate Capital",
    headline: "Closes a mid-market fund focused on healthcare services",
    type: "startup",
    eventDate: "2026-12-11",
    industry: "Private equity",
    city: "Mumbai",
    country: "India",
    confidence: "Medium",
    sources: [
      { title: "Harrowgate closes new fund", site: "startupledger.example", published: "2026-12-11" },
      { title: "Fund close announced", site: "presswire.example", published: "2026-12-12" },
    ],
    fit: 58,
    stage: "Held",
    owner: null,
    contactReady: false,
  },
];

export const getSignal = (id: string) => signals.find((s) => s.id === id);

/* ------------------------------------------------------------------ detail */

export type Fact = { label: string; value: string; cite: number[] };
export type Ref = { n: number; title: string; where: string; date?: string };

export type Project = {
  id: string;
  title: string;
  client: string;
  emailLabel: string;
  permission: "Name the client" | "Anonymise" | "Do not reference";
  similarity: number;
  why: string;
  sentence: string;
};

export type Contact = {
  name: string;
  title: string;
  email: string | null;
  foundIn: string;
  status: "Valid" | "Risky" | "Not found";
  verified: string | null;
};

export type SignalDetail = {
  segment: { name: string; decisionMakers: string; leadService: string } | null;
  recommendation: "Pursue" | "Hold" | "Discard";
  reasoning: string[];
  decision: { value: string; cite: number[] };
  capacity: { value: string; cite: number[] };
  urgency: { level: "High" | "Medium" | "Low"; reason: string; cite: number[] };
  refs: Ref[];
  alreadyClient: boolean;
  primaryService: { id: string; name: string; angle: string };
  secondaryServices: { id: string; name: string; angle: string }[];
  projects: Project[];
  contacts: Contact[];
  dossier: { facts: Fact[]; notFound: string[]; updated: string };
};

export const details: Record<string, SignalDetail> = {
  "sg-1042": {
    segment: {
      name: "Hospital chains",
      decisionMakers: "CEO, COO, Expansion Head",
      leadService: "Location and demand feasibility",
    },
    recommendation: "Pursue",
    reasoning: [
      "Hospital chains are a target segment, and location and demand feasibility is the lead service for them.",
      "The announcement names a site and a bed count but not the bed mix, so demand evidence can still change the plan.",
    ],
    decision: { value: "Final bed mix and phasing for the Kokapet hospital", cite: [1] },
    capacity: { value: "Stated project cost of ₹320 crore", cite: [1] },
    urgency: { level: "High", reason: "The company says construction starts in mid-2027.", cite: [2] },
    refs: [
      { n: 1, title: "Greenfern to build 200-bed hospital at Kokapet", where: "newsroom.greenfern.example", date: "22 Dec 2026" },
      { n: 2, title: "Hospital chain announces Hyderabad expansion", where: "businessdaily.example", date: "22 Dec 2026" },
      { n: 3, title: "New 200-bed facility planned in west Hyderabad", where: "healthtrade.example", date: "23 Dec 2026" },
      { n: 4, title: "About Greenfern", where: "greenfern.example/about", date: "read 23 Dec 2026" },
      { n: 5, title: "Our hospitals", where: "greenfern.example/locations", date: "read 23 Dec 2026" },
      { n: 6, title: "Leadership", where: "greenfern.example/leadership", date: "read 23 Dec 2026" },
    ],
    alreadyClient: false,
    primaryService: {
      id: "SV-03",
      name: "Location and demand feasibility",
      angle: "Test catchment demand and competing bed supply before the bed mix is fixed.",
    },
    secondaryServices: [
      { id: "SV-07", name: "Primary research", angle: "Interviews with referring doctors and insurers in the catchment." },
      { id: "SV-02", name: "Market and capacity expansion", angle: "Sequence later sites once Kokapet is committed." },
    ],
    projects: [
      {
        id: "PR-0318",
        title: "Hospital location and demand feasibility, western India",
        client: "Sample client A",
        emailLabel: "a hospital group in India",
        permission: "Anonymise",
        similarity: 0.91,
        why: "Same decision: where to build and how many beds.",
        sentence:
          "We completed a hospital location and demand feasibility study for a hospital group in India.",
      },
      {
        id: "PR-0274",
        title: "Diagnostic centre catchment study, Telangana",
        client: "Sample client B",
        emailLabel: "a healthcare provider in Telangana",
        permission: "Anonymise",
        similarity: 0.84,
        why: "Same geography and a catchment question.",
        sentence: "We completed a diagnostic centre catchment study for a healthcare provider in Telangana.",
      },
      {
        id: "PR-0102",
        title: "Global Invasive Medical Devices Market",
        client: "MedWatch Technology, USA",
        emailLabel: "a medical technology company in the USA",
        permission: "Anonymise",
        similarity: 0.62,
        why: "Healthcare, but a market study, not a location decision.",
        sentence:
          "We completed a study of the global invasive medical devices market for a medical technology company in the USA.",
      },
    ],
    contacts: [
      {
        name: "Dr. Meera Raghavan",
        title: "Chief Operating Officer",
        email: "m.raghavan@greenfern.example",
        foundIn: "Dossier, then Hunter.io",
        status: "Valid",
        verified: "2026-12-24",
      },
      {
        name: "Arjun Sethi",
        title: "Head of Expansion and Projects",
        email: "a.sethi@greenfern.example",
        foundIn: "Hunter.io",
        status: "Risky",
        verified: "2026-12-24",
      },
      {
        name: "Kavita Nair",
        title: "Chief Executive Officer",
        email: null,
        foundIn: "Dossier",
        status: "Not found",
        verified: null,
      },
    ],
    dossier: {
      updated: "2026-12-24",
      facts: [
        { label: "Head office", value: "Hyderabad, Telangana", cite: [4] },
        { label: "Hospitals operating", value: "4, all in Telangana", cite: [5] },
        { label: "New facility", value: "200 beds at Kokapet, multi-specialty", cite: [1, 3] },
        { label: "Stated project cost", value: "₹320 crore", cite: [1] },
        { label: "Construction start", value: "Mid-2027, as stated", cite: [2] },
        { label: "Ownership", value: "Privately held, promoter-led", cite: [6] },
      ],
      notFound: ["Revenue", "Employees", "Bed mix by specialty", "Research firms used before"],
    },
  },
};

/* ------------------------------------------------------------------- draft */

export const draft = {
  signalId: "sg-1042",
  to: "Dr. Meera Raghavan",
  toEmail: "m.raghavan@greenfern.example",
  from: "Akshay Patil",
  fromEmail: "akshay@imr.example",
  subject: "Your 200-bed hospital at Kokapet",
  opening:
    "Dear Dr. Raghavan,\n\nGreenfern announced a 200-bed multi-specialty hospital at Kokapet, Hyderabad, on 22 December.\n\nBefore the bed mix and phasing are fixed, two questions usually decide how fast a new hospital fills: how much demand the catchment holds for each specialty, and how many competing beds are already planned around it. Our location and demand feasibility work answers both with evidence from the field.",
  ask: "Would a 20-minute call next week be useful?",
  signoff:
    "Regards,\nAkshay Patil\nIntrospective Market Research\n\nTo stop receiving emails from us, reply with the word unsubscribe.",
};

export const claims = [
  {
    statement: "Greenfern announced a 200-bed multi-specialty hospital at Kokapet, Hyderabad, on 22 December.",
    record: "Signal SG-1042",
    detail: "3 sources, event date 22 Dec 2026",
  },
  {
    statement: "Two questions usually decide how fast a new hospital fills.",
    record: "Signal type note",
    detail: "Expansion or new facility, why it matters, version 3",
  },
  {
    statement: "Our location and demand feasibility work answers both with evidence from the field.",
    record: "Service SV-03",
    detail: "Catalogue description",
  },
  {
    statement: "The project reference.",
    record: "Project Database",
    detail: "Uses the anonymised label; states only that the study was completed",
  },
];

export const sequence = [
  { day: 3, brief: "A second matched project" },
  { day: 7, brief: "One sourced point about the event, from the dossier" },
  { day: 12, brief: "The secondary service: primary research" },
  { day: 18, brief: "A question about phasing" },
  { day: 25, brief: "A third matched project" },
  { day: 33, brief: "A shareable sample report" },
  { day: 42, brief: "A short check-in" },
  { day: 52, brief: "Last note, and an offer to stop" },
];

/* --------------------------------------------------------- knowledge centre */

export type SourceRow = {
  name: string;
  url: string;
  kind: string;
  readFor: string;
  frequency: string;
  lastSuccess: string;
  items: number;
  signals: number;
  pursued: number;
  replies: number;
  status: "Active" | "Paused" | "Failing" | "Manual only";
};

export const sources: SourceRow[] = [
  { name: "Business daily, companies feed", url: "businessdaily.example/companies.xml", kind: "RSS feed", readFor: "All types", frequency: "Hourly", lastSuccess: "12 min ago", items: 1840, signals: 96, pursued: 31, replies: 4, status: "Active" },
  { name: "Stock exchange announcements", url: "exchangefilings.example/announcements", kind: "Listing page", readFor: "M&A, Partnership", frequency: "Every 6 hours", lastSuccess: "2 h ago", items: 920, signals: 58, pursued: 22, replies: 3, status: "Active" },
  { name: "Startup funding tracker", url: "startupledger.example/funding", kind: "Listing page", readFor: "Funded startup", frequency: "Daily", lastSuccess: "5 h ago", items: 310, signals: 44, pursued: 19, replies: 2, status: "Active" },
  { name: "Press release wire, India", url: "presswire.example/india/feed", kind: "RSS feed", readFor: "All types", frequency: "Hourly", lastSuccess: "20 min ago", items: 2610, signals: 71, pursued: 12, replies: 1, status: "Active" },
  { name: "Hospital sector trade journal", url: "healthtrade.example/news", kind: "Sitemap", readFor: "Expansion, M&A", frequency: "Daily", lastSuccess: "7 h ago", items: 188, signals: 27, pursued: 14, replies: 2, status: "Active" },
  { name: "Auto components association news", url: "autoassociation.example/members/news", kind: "Listing page", readFor: "Partnership, Launch", frequency: "Daily", lastSuccess: "3 days ago", items: 74, signals: 9, pursued: 2, replies: 0, status: "Failing" },
  { name: "GCC retail news", url: "gccretail.example/feed", kind: "RSS feed", readFor: "Launch, Expansion", frequency: "Daily", lastSuccess: "6 h ago", items: 402, signals: 18, pursued: 6, replies: 1, status: "Active" },
  { name: "State industrial policy notices", url: "industrynotices.example/tenders.pdf", kind: "PDF", readFor: "Expansion", frequency: "Weekly", lastSuccess: "4 days ago", items: 36, signals: 0, pursued: 0, replies: 0, status: "Paused" },
  { name: "Chemicals trade weekly", url: "chemtrade.example/subscribers", kind: "Single article", readFor: "M&A", frequency: "Weekly", lastSuccess: "Pasted 2 days ago", items: 12, signals: 3, pursued: 1, replies: 0, status: "Manual only" },
];

export const sourcePreview = {
  url: "https://newsroom.greenfern.example/press",
  kind: "Listing page",
  detail: "A page of links to press releases. A feed was not found; a sitemap was.",
  itemsFound: 14,
  suggestedName: "Greenfern Hospitals newsroom",
  wouldExtract: [
    { headline: "Plans a 200-bed multi-specialty hospital at Kokapet", type: "Expansion or new facility", date: "22 Dec 2026", note: "Already in the repository; would merge as a new source" },
    { headline: "Appoints a new chief medical officer", type: "No signal type matches", date: "11 Dec 2026", note: "Skipped" },
    { headline: "Signs a tie-up with an insurer for cashless care", type: "Partnership", date: "2 Dec 2026", note: "New signal" },
  ],
};

/* ---------------------------------------------------------------- dashboard */

export const pipeline: { stage: string; count: number }[] = [
  { stage: "New", count: 42 },
  { stage: "Compatible", count: 18 },
  { stage: "Contact found", count: 11 },
  { stage: "Awaiting approval", count: 6 },
  { stage: "Sent", count: 31 },
  { stage: "Replied", count: 5 },
];

export const needsYou = [
  { count: 6, label: "drafts wait for your approval", href: "/signals/sg-1042/draft", tone: "signal" as const },
  { count: 3, label: "replies to read", href: "/signals", tone: "verified" as const },
  { count: 2, label: "risky emails need a decision", href: "/signals/sg-1042", tone: "signal" as const },
  { count: 1, label: "possible duplicate to review", href: "/signals", tone: "neutral" as const },
  { count: 1, label: "source is failing", href: "/knowledge-centre", tone: "alert" as const },
];

export const today = {
  date: "Sunday 27 December 2026",
  newSignals: 14,
  /* Signals found on each of the last 14 days; the last figure is today. */
  trend: [6, 9, 4, 7, 11, 8, 3, 5, 10, 12, 7, 9, 11, 14],
  trendStart: "2026-12-14",
  prospects: { done: 31, quota: 50, india: 17, international: 14 },
  sends: { done: 18, limit: 40 },
  spend: [
    { label: "Language model", used: 3180, cap: 8000, unit: "₹" },
    { label: "Hunter.io credits", used: 412, cap: 1000, unit: "" },
  ],
  sourceStatus: [
    { label: "Active", count: 46 },
    { label: "Paused", count: 3 },
    { label: "Failing", count: 2 },
    { label: "Manual only", count: 4 },
  ],
};

/* ------------------------------------------------------------------ helpers */

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function shortDate(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]}`;
}

export function fullDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthsLong = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function longDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return `${weekdays[d.getUTCDay()]} ${d.getUTCDate()} ${monthsLong[d.getUTCMonth()]}`;
}

export function dayParts(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return { day: d, month: months[m - 1] };
}

/* Rupees in lakh, the unit the team quotes in. */
export function lakh(n: number) {
  return `₹${n % 1 === 0 ? n : n.toFixed(2).replace(/0$/, "")} lakh`;
}

/* Whole rupees, grouped the Indian way. Takes an amount in lakh. */
export function rupees(lakhs: number) {
  return `₹${Math.round(lakhs * 100000).toLocaleString("en-IN")}`;
}

export function daysOld(iso: string, now = "2026-12-27") {
  return Math.round((Date.parse(now) - Date.parse(iso)) / 86400000);
}

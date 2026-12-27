/*
  Sample data for the modules beyond the core signal flow.

  What is real configuration, taken from IMR's 2027 strategy and the build
  specification: the partner lanes and categories, the target segments, the
  association types, the lead service names, the proposal sections, the payment
  schedule and the weekly targets.

  What is fictional: every firm, person, figure achieved, reply, proposal and
  project below, unless a comment says otherwise. Replace with API calls.
*/

/* ---------------------------------------------------------------- dossiers */

export const dossierList = [
  { id: "greenfern-hospitals", company: "Greenfern Hospitals", segment: "Hospital chains", city: "Hyderabad", completeness: 68, state: "Current", updated: "2026-12-24", lastChange: "New facility recorded", signals: 1 },
  { id: "pinewell-diagnostics", company: "Pinewell Diagnostics", segment: "Not in a target segment", city: "Mumbai", completeness: 72, state: "Current", updated: "2026-12-20", lastChange: "Ownership change recorded", signals: 1 },
  { id: "northfield-polymers", company: "Northfield Polymers", segment: "Manufacturing companies", city: "Ahmedabad", completeness: 61, state: "Current", updated: "2026-12-21", lastChange: "Acquisition recorded", signals: 1 },
  { id: "harrowgate-capital", company: "Harrowgate Capital", segment: "Private equity firms", city: "Mumbai", completeness: 58, state: "2 fields out of date", updated: "2026-12-12", lastChange: "Fund close recorded", signals: 1 },
  { id: "novaquill-medtech", company: "Novaquill Medtech", segment: "Funded startups", city: "Bengaluru", completeness: 54, state: "Current", updated: "2026-12-22", lastChange: "Funding round recorded", signals: 1 },
  { id: "saffron-table-foods", company: "Saffron Table Foods", segment: "Not in a target segment", city: "Dubai", completeness: 47, state: "Current", updated: "2026-12-19", lastChange: "New market recorded", signals: 1 },
  { id: "coldharbour-logistics", company: "Coldharbour Logistics", segment: "Not in a target segment", city: "Pune", completeness: 12, state: "Queued: monthly research cap reached", updated: "2026-12-16", lastChange: "Waiting to be built", signals: 1 },
];

export type DossierFact = { label: string; value: string | null; cite?: number[] };

export const dossier = {
  id: "greenfern-hospitals",
  company: "Greenfern Hospitals",
  segment: "Hospital chains",
  completeness: 68,
  filled: 19,
  fields: 28,
  updated: "2026-12-24",
  nextRefresh: "2027-02-07",
  refs: [
    { n: 1, title: "Greenfern to build 200-bed hospital at Kokapet", where: "newsroom.greenfern.example", date: "22 Dec 2026" },
    { n: 2, title: "Hospital chain announces Hyderabad expansion", where: "businessdaily.example", date: "22 Dec 2026" },
    { n: 3, title: "New 200-bed facility planned in west Hyderabad", where: "healthtrade.example", date: "23 Dec 2026" },
    { n: 4, title: "About Greenfern", where: "greenfern.example/about", date: "read 23 Dec 2026" },
    { n: 5, title: "Our hospitals", where: "greenfern.example/locations", date: "read 23 Dec 2026" },
    { n: 6, title: "Leadership", where: "greenfern.example/leadership", date: "read 23 Dec 2026" },
  ],
  sections: [
    {
      n: 1,
      name: "Identity",
      facts: [
        { label: "Legal name", value: "Greenfern Hospitals Pvt. Ltd.", cite: [4] },
        { label: "Website", value: "greenfern.example", cite: [4] },
        { label: "Head office", value: "Hyderabad, Telangana", cite: [4] },
        { label: "Company type", value: "Privately held, promoter-led", cite: [6] },
        { label: "Year founded", value: null },
      ],
    },
    {
      n: 2,
      name: "Business",
      facts: [
        { label: "What it does", value: "Runs multi-specialty hospitals", cite: [4] },
        { label: "Main market", value: "Telangana", cite: [5] },
        { label: "Customer segments", value: null },
      ],
    },
    {
      n: 3,
      name: "Footprint",
      facts: [
        { label: "Hospitals operating", value: "4, all in Telangana", cite: [5] },
        { label: "New facility", value: "200 beds at Kokapet, Hyderabad, multi-specialty", cite: [1, 3] },
      ],
    },
    {
      n: 4,
      name: "Scale",
      facts: [
        { label: "Stated project cost", value: "₹320 crore", cite: [1] },
        { label: "Revenue", value: null },
        { label: "Employees", value: null },
      ],
    },
    {
      n: 5,
      name: "Ownership and leadership",
      facts: [
        { label: "Chief Executive Officer", value: "Kavita Nair", cite: [6] },
        { label: "Chief Operating Officer", value: "Dr. Meera Raghavan", cite: [6] },
        { label: "Head of Expansion and Projects", value: "Arjun Sethi", cite: [6] },
      ],
    },
    {
      n: 7,
      name: "Plans and priorities",
      facts: [
        { label: "Kokapet hospital", value: "Construction starts in mid-2027, as stated", cite: [2] },
        { label: "Bed mix by specialty", value: null },
      ],
    },
    {
      n: 10,
      name: "Buying indicators",
      facts: [
        { label: "Research firms used before", value: null },
        { label: "Tenders issued", value: null },
      ],
    },
  ] as { n: number; name: string; facts: DossierFact[] }[],
  otherSections: ["6 Decision-makers for this workspace", "8 Timeline", "9 Market context", "11 Operations", "12 Risks and sensitivities", "13 Relationship with this workspace", "14 Analysis"],
  timeline: [
    { date: "2026-12-24", text: "Dossier built: 19 facts from 6 sources", kind: "Dossier" },
    { date: "2026-12-23", text: "Trade journal reports the new facility", kind: "Source", cite: [3] },
    { date: "2026-12-22", text: "Announces a 200-bed hospital at Kokapet", kind: "Signal", cite: [1, 2] },
  ],
  analysis: {
    needs: ["Demand by specialty in the Kokapet catchment", "Competing bed supply already planned in west Hyderabad"],
    questions: ["Is the bed mix already fixed?", "Who approves a feasibility budget?", "Has a research firm been used before?"],
  },
  ask: { q: "When does construction start?", a: "Mid-2027, according to the company.", cite: [2] },
};

/* ---------------------------------------------------------------- outreach */

export const approvals = [
  { contact: "Dr. Meera Raghavan", company: "Greenfern Hospitals", subject: "Your 200-bed hospital at Kokapet", service: "Location and demand feasibility", claims: "4 of 4", words: 105, href: "/signals/sg-1042/draft" },
  { contact: "Ishaan Varma", company: "Novaquill Medtech", subject: "After your Series B round", service: "Market validation and growth", claims: "4 of 4", words: 118, href: "/signals/sg-1041" },
  { contact: "Rhea Kapadia", company: "Northfield Polymers", subject: "The Kestrel compounds acquisition", service: "Commercial due diligence", claims: "3 of 4", words: 131, href: "/signals/sg-1039" },
  { contact: "Farid Al Mansoor", company: "Saffron Table Foods", subject: "Follow-up, day 12", service: "Primary research", claims: "3 of 3", words: 64, href: "/signals/sg-1037" },
  { contact: "Sunil Menon", company: "Coldharbour Logistics", subject: "Your second cold store at Chakan", service: "Location and project feasibility", claims: "4 of 4", words: 112, href: "/signals/sg-1028" },
  { contact: "Neha Rao", company: "Torqline Auto Components", subject: "Introduction from Vikram Joshi", service: "Primary research", claims: "3 of 3", words: 88, href: "/signals/sg-1034" },
];

export const inSequence = [
  { contact: "Farid Al Mansoor", company: "Saffron Table Foods", step: "4 of 9", next: "Email, day 12", due: "30 Dec", state: "Waiting for approval" },
  { contact: "Sunil Menon", company: "Coldharbour Logistics", step: "2 of 9", next: "Email, day 3", due: "29 Dec", state: "On schedule" },
  { contact: "Priya Deshpande", company: "Brightleaf Retail", step: "6 of 9", next: "Email, day 25", due: "2 Jan", state: "On schedule" },
  { contact: "Karan Bhatia", company: "Harrowgate Capital", step: "3 of 9", next: "Paused", due: "", state: "Out of office until 5 Jan" },
];

export const replies = [
  { from: "Dr. Anita Kulkarni", company: "Pinewell Diagnostics", kind: "Asks for a plan or proposal", text: "Can you send a short note on how you would approach this?", action: "Open a requirement brief", href: "/proposals/pinewell-approach", tone: "verified" as const },
  { from: "Rhea Kapadia", company: "Northfield Polymers", kind: "Interested", text: "Happy to talk. Thursday afternoon works.", action: "Open the qualification form", href: "/pipeline", tone: "verified" as const },
  { from: "Karan Bhatia", company: "Harrowgate Capital", kind: "Out of office", text: "Back on 5 January.", action: "Paused until 5 Jan", href: "/outreach", tone: "neutral" as const },
  { from: "Vikram Joshi", company: "Torqline Auto Components", kind: "Referred to a colleague", text: "Please write to our strategy head, Neha Rao.", action: "Draft an introduction to Neha Rao", href: "/outreach", tone: "signal" as const },
  { from: "Sara Thomas", company: "Brightleaf Retail", kind: "Not now", text: "Ask me again after March.", action: "Snoozed to 1 Apr 2027", href: "/outreach", tone: "neutral" as const },
];

export const mailbox = { address: "akshay@imr.example", checks: ["SPF", "DKIM", "DMARC"], bounce: "0.8%", sentToday: 18, limit: 40 };

/* ---------------------------------------------------------------- partners */

/* Lanes, categories and playbooks are IMR's own, from the 2027 strategy. */
export const lanes = [
  {
    n: 1,
    name: "Project feasibility",
    approach: "Organisations already involved in investment and location decisions.",
    playbook: {
      positioning: "Market validation as a complement to the partner's design, planning or consulting work.",
      ask: "One live or upcoming investment project.",
      avoid: "Treating a builder as a partner when it is really a direct buyer.",
    },
    categories: ["Builders", "Architectural firms", "Real estate consultancies", "Engineering consultancies", "Retail expansion consultants", "Franchise management consultants"],
  },
  {
    n: 2,
    name: "Commercial due diligence",
    approach: "Complement financial, legal and transaction advisory with market evidence.",
    playbook: {
      positioning: "Commercial research, not financial or legal due diligence.",
      ask: "Referrals, white-label execution or joint assignments.",
      avoid: "Calling a private equity firm a partner when it can be a direct client.",
    },
    categories: ["CA firms", "M&A advisory firms", "Boutique investment banks", "Private equity firms", "Venture capital firms", "Business valuation firms", "Corporate finance consultancies", "Business acquisition brokers"],
  },
  {
    n: 3,
    name: "Research and consulting",
    approach: "Recurring research outsourcing and project collaboration.",
    playbook: {
      positioning: "Delivery capability, quality controls, turnaround time and coverage.",
      ask: "A first white-label assignment.",
      avoid: "Low-margin interview-only work, unless the volume justifies it.",
    },
    categories: ["Management consulting firms", "Market research companies", "Boutique strategy consulting firms", "Healthcare research companies", "B2B research companies", "Survey panel companies"],
  },
];

export const partnerStages = ["Identify", "Qualify", "Pitch", "Activate", "Keep in touch"] as const;

export const partners = [
  { firm: "Sahyadri Design Studio", category: "Architectural firms", lane: 1, city: "Pune", stage: "Identify", next: "Check client overlap" },
  { firm: "Ridgeline Engineering Consultants", category: "Engineering consultancies", lane: 1, city: "Pune", stage: "Identify", next: "Check client overlap" },
  { firm: "Marlow & Iyer LLP", category: "CA firms", lane: 2, city: "Mumbai", stage: "Identify", next: "Find the advisory partner" },
  { firm: "Kestrel Deal Advisors", category: "M&A advisory firms", lane: 2, city: "Mumbai", stage: "Qualify", next: "Confirm the qualification note" },
  { firm: "Northlight Retail Advisory", category: "Retail expansion consultants", lane: 1, city: "Bengaluru", stage: "Qualify", next: "Set the partnership model" },
  { firm: "Tamarind Strategy Partners", category: "Boutique strategy consulting firms", lane: 3, city: "Delhi NCR", stage: "Pitch", next: "Approve the pitch email" },
  { firm: "Halden Valuation Services", category: "Business valuation firms", lane: 2, city: "Ahmedabad", stage: "Pitch", next: "Follow-up due 30 Dec" },
  { firm: "Estuary Real Estate Advisors", category: "Real estate consultancies", lane: 1, city: "Pune", stage: "Activate", next: "Meeting on 6 Jan about a township project" },
  { firm: "Quillon Research", category: "Market research companies", lane: 3, city: "London, UK", stage: "Keep in touch", next: "Touch due 3 Jan" },
];

export const touches = [
  { firm: "Quillon Research", category: "Market research companies", due: "3 Jan", cadence: "Every 30 days, active", reason: "A healthcare study was completed this month in their field." },
  { firm: "Kestrel Deal Advisors", category: "M&A advisory firms", due: "5 Jan", cadence: "Every 45 days", reason: "An acquisition signal in chemicals: Northfield Polymers, 19 Dec." },
  { firm: "Halden Valuation Services", category: "Business valuation firms", due: "Overdue by 4 days", cadence: "Every 45 days", reason: "No real reason found. The touch was skipped and moved, not padded." },
];

export const partnerTargets = [
  { label: "New partners approached this week", value: 14, max: 25 },
  { label: "Partner meetings this week", value: 1, max: 3 },
  { label: "Active partners, 90-day goal", value: 1, max: 5 },
];

/* ------------------------------------------------------------ reactivation */

export const contactImport = { file: "IMR contacts.xlsx", sheet: "Clients and enquiries", rows: 1284, matched: 1102, doubtful: 96, toFix: 86 };

export const reactivation = [
  { contact: "Anand Kulkarni", company: "Sample client A", segment: "Previous client", last: "Hospital feasibility study, delivered Mar 2025", strength: "Strong", reason: "The study is 21 months old; a refresh is due." },
  { contact: "Mariam Haddad", company: "Sample client C", segment: "Inactive international client", last: "Market study, delivered Aug 2024", strength: "Medium", reason: "A new signal at the company: a regional launch." },
  { contact: "Deepak Rao", company: "Sample prospect D", segment: "Lost proposal", last: "Proposal sent Jun 2026, lost on timing", strength: "Medium", reason: "They said to ask again after December." },
  { contact: "Leena Pillai", company: "Sample prospect E", segment: "Old enquiry", last: "Enquiry about dealer research, Feb 2026", strength: "Weak", reason: "No project followed; the requirement may still be open." },
  { contact: "Rohit Malhotra", company: "Sample contact F", segment: "Referral source", last: "Introduced one client in 2025", strength: "Strong", reason: "Has not been thanked or updated since." },
];

/* ------------------------------------------------------------ associations */

/* Organisation types and whom to approach are from IMR's 2027 strategy. */
export const associations = [
  { org: "CREDAI", approach: "Chapter Secretary or Events Head", access: "Builders and developers", status: "Session agreed", owner: "Executive 2" },
  { org: "MCCIA, CII, FICCI", approach: "Sector or Regional Head", access: "Manufacturers and corporate leaders", status: "Approached", owner: "Executive 2" },
  { org: "Chambers of commerce", approach: "Trade and Investment Head", access: "Market entry and expansion", status: "Approached", owner: "Executive 2" },
  { org: "Startup incubators", approach: "Programme Head", access: "Startup validation projects", status: "Contact to find", owner: "Executive 2" },
  { org: "Angel investor networks", approach: "Network Lead or Investment Partner", access: "Investor and founder relationships", status: "Contact to find", owner: "Executive 2" },
  { org: "Sector associations and business networks", approach: "Secretary or Chapter President", access: "Sector-specific work and referrals", status: "Not started", owner: "Executive 2" },
];

export const sessions = [
  { topic: "Choosing a project location with evidence", host: "A builders' association chapter", date: "16 Jan 2027", service: "Location and project feasibility", registrations: 34, attendees: null as number | null, state: "Planned" },
  { topic: "Acquisition risk: what the market can tell you", host: "A chamber of commerce", date: "12 Dec 2026", service: "Commercial due diligence", registrations: 41, attendees: 28 as number | null, state: "Follow-up sent to 28 attendees" },
];

export const associationTargets = [
  { label: "Association contacts approached this week", value: 3, max: 5 },
  { label: "Knowledge sessions this month", value: 1, max: 2 },
];

/* --------------------------------------------------------------- enquiries */

export const enquiries = [
  { source: "Instagram", contact: "Nikhil Sawant", company: "A food brand, Pune", asked: "How to test demand before opening a second kitchen", date: "26 Dec", state: "To qualify" },
  { source: "Knowledge session", contact: "Pooja Agarwal", company: "A real estate developer", asked: "Feasibility for a plotted development", date: "24 Dec", state: "To qualify" },
  { source: "Partner", contact: "Estuary Real Estate Advisors", company: "A township promoter", asked: "Introduction for a location study", date: "23 Dec", state: "Qualified" },
  { source: "Website", contact: "James Whitfield", company: "A consulting firm, UK", asked: "White-label interviews in India", date: "21 Dec", state: "Kept in nurture" },
];

export const content = [
  { topic: "Three questions before you pick a hospital site", date: "24 Dec", reach: 4200, enquiries: 1 },
  { topic: "What a feasibility study costs you if you skip it", date: "22 Dec", reach: 6900, enquiries: 2 },
  { topic: "Due diligence is not only about the numbers", date: "19 Dec", reach: 3100, enquiries: 0 },
];

export const topicIdeas = [
  { idea: "Why hospital chains test demand before fixing the bed mix", evidence: "3 expansion signals in healthcare this week" },
  { idea: "What a buyer should ask about the market before an acquisition", evidence: "2 acquisition signals, 1 reply asking this question" },
];

/* ---------------------------------------------------------------- pipeline */

export const pipelineStages = ["Qualified", "Discovery and scope", "Methodology and pricing", "Proposal sent", "Negotiation", "Signed"] as const;

export const opportunities = [
  { company: "Pinewell Diagnostics", service: "Commercial due diligence", value: 3, stage: "Discovery and scope", close: "20 Jan", channel: "Signal", next: "Scope call on 30 Dec" },
  { company: "Northfield Polymers", service: "Commercial due diligence", value: 3, stage: "Qualified", close: "31 Jan", channel: "Signal", next: "Discovery call on Thursday" },
  { company: "A township promoter", service: "Location and project feasibility", value: 3.5, stage: "Methodology and pricing", close: "15 Jan", channel: "Partner", next: "Set the fee" },
  { company: "Sample client A", service: "Location and demand feasibility", value: 3.5, stage: "Proposal sent", close: "10 Jan", channel: "Reactivation", next: "Proposal opened twice; follow up" },
  { company: "A real estate developer", service: "Location and project feasibility", value: 3.5, stage: "Signed", close: "Signed 18 Dec", channel: "Knowledge session", next: "Delivery handover" },
];

export const money = { target: 10, signed: 3.5, invoiced: 1.75, cash: 1.75 };

export const gate = [
  { lead: "Greenfern Hospitals", have: 5, of: 8, missing: ["Who approves the project", "Timing", "Objective of the meeting"] },
  { lead: "A food brand, Pune", have: 3, of: 8, missing: ["Decision-maker role", "Purchasing capacity", "Service", "Timing", "Next action"] },
];

/* --------------------------------------------------------------- proposals */

export const proposals = [
  { id: "pinewell-approach", ref: "IMR/PLAN/2026/PWD/DD-01", client: "Pinewell Diagnostics", kind: "Proposed plan", service: "Commercial due diligence", fee: null as number | null, status: "Brief to confirm", activity: "Requirement brief drafted from the reply", tone: "signal" as const },
  { id: "township-feasibility", ref: "IMR/PROP/2026/TSP/LF-01", client: "A township promoter", kind: "Proposal", service: "Location and project feasibility", fee: null as number | null, status: "Fee to set", activity: "All 15 sections drafted", tone: "signal" as const },
  { id: "sample-client-a", ref: "IMR/PROP/2026/SCA/LD-01", client: "Sample client A", kind: "Proposal", service: "Location and demand feasibility", fee: 3.5, status: "Sent, opened twice", activity: "Commercials read for 4 minutes", tone: "neutral" as const },
  { id: "developer-signed", ref: "IMR/PROP/2026/RED/LF-01", client: "A real estate developer", kind: "Proposal", service: "Location and project feasibility", fee: 3.5, status: "Accepted", activity: "Accepted on the share page, 18 Dec", tone: "verified" as const },
];

/* The fifteen sections of IMR's standard proposal. */
export const proposalSections = [
  "Executive Summary",
  "Understanding of Client Requirement",
  "Research Objectives",
  "Scope",
  "Methodology",
  "Evaluation Framework",
  "Survey Design and Sampling Plan",
  "Key Deliverables",
  "Project Execution Plan",
  "Quality Assurance and Ethics",
  "Commercials and Payment Terms",
  "Why IMR",
  "Assumptions, Exclusions and Limitations",
  "Next Steps and Acceptance",
  "Contact Information",
];

export const studio = {
  id: "township-feasibility",
  ref: "IMR/PROP/2026/TSP/LF-01",
  client: "A township promoter",
  title: "Location and project feasibility for a plotted township",
  brief: [
    { label: "Decision to make", value: "Whether to launch a 40-acre plotted township on the current site", from: "Call notes, 23 Dec" },
    { label: "Asked for, in their words", value: "“Tell us if plots at this price will sell here, and how fast.”", from: "Email from the promoter, 22 Dec" },
    { label: "Geography", value: "One site and its catchment, Pune district", from: "Call notes, 23 Dec" },
    { label: "Deadline", value: "Findings before the launch decision in March 2027", from: "Email from the promoter, 22 Dec" },
    { label: "Budget", value: null, from: "Not stated" },
    { label: "Who approves", value: null, from: "Not stated" },
  ],
  openQuestions: ["Budget was not stated.", "The approver was not named.", "Is plot sizing fixed, or part of the study?"],
  sectionState: ["Drafted", "Drafted", "Drafted", "Drafted", "Drafted", "Drafted", "Needs your input", "Drafted", "Drafted", "Drafted", "Fee to set", "Drafted", "Drafted", "Drafted", "Drafted"],
  preview: {
    n: 2,
    paragraphs: [
      "The promoter is deciding whether to launch a 40-acre plotted township on a site in Pune district, and needs to know whether plots at the planned price will sell in this location and how quickly.",
      "The decision is due in March 2027. The study therefore has to give a clear answer on demand, price acceptance and absorption for this one site and its catchment, not a general view of the Pune market.",
    ],
    evidence: [
      { text: "Decision and site size", record: "Requirement brief: decision to make" },
      { text: "Question on price and speed of sale", record: "Requirement brief: asked for, in their words" },
      { text: "March 2027 decision date", record: "Requirement brief: deadline" },
    ],
  },
  fee: {
    suggested: 3.5,
    band: "₹3 to ₹4 lakh",
    basis: ["Rate card: location and project feasibility, one site, one catchment", "Past proposal for a similar scope: ₹3.5 lakh, accepted", "Past proposal for a similar scope: ₹3.75 lakh, lost on price"],
    schedule: [
      { step: "Advance", pct: 50 },
      { step: "First milestone", pct: 15 },
      { step: "Second milestone", pct: 15 },
      { step: "Last milestone", pct: 20 },
    ],
  },
};

/* --------------------------------------------------------- company profile */

/* Lead service names are from IMR's 2027 strategy. Pitch angles are left for IMR to write. */
export const services = [
  { id: "SV-01", name: "Location and project feasibility", triggers: "Expansion or new facility", angle: true, shareable: true },
  { id: "SV-02", name: "Market and capacity expansion", triggers: "Expansion or new facility, New product launch", angle: false, shareable: true },
  { id: "SV-03", name: "Location and demand feasibility", triggers: "Expansion or new facility", angle: true, shareable: true },
  { id: "SV-04", name: "Location and expansion strategy", triggers: "Expansion or new facility", angle: false, shareable: true },
  { id: "SV-05", name: "Commercial due diligence", triggers: "Merger and acquisition", angle: true, shareable: true },
  { id: "SV-06", name: "Research outsourcing and consulting", triggers: "Partnership", angle: false, shareable: true },
  { id: "SV-07", name: "Primary research", triggers: "New product launch, Partnership", angle: true, shareable: true },
  { id: "SV-08", name: "Market validation and growth", triggers: "Funded startup or new business", angle: true, shareable: true },
];

/* The seven target segments and the excluded one, from IMR's 2027 strategy. */
export const segments = [
  { name: "Real estate developers", who: "Owner, Promoter, MD", lead: "Location and project feasibility" },
  { name: "Manufacturing companies", who: "CEO, MD, Strategy Head", lead: "Market and capacity expansion" },
  { name: "Hospital chains", who: "CEO, COO, Expansion Head", lead: "Location and demand feasibility" },
  { name: "Retail chains", who: "Founder, Expansion Director", lead: "Location and expansion strategy" },
  { name: "Private equity firms", who: "Investment Director, Partner", lead: "Commercial due diligence" },
  { name: "International consulting firms", who: "Managing Partner, Director", lead: "Research outsourcing and consulting" },
  { name: "Funded startups", who: "Founder, CEO, Strategy Head", lead: "Market validation and growth" },
];

export const profileSections = [
  { name: "Identity and contact block", state: "Complete" },
  { name: "Service catalogue", state: "3 pitch angles missing" },
  { name: "Target segments and service focus", state: "Complete" },
  { name: "Industries and geographies served", state: "Complete" },
  { name: "Proof points", state: "2 need a source" },
  { name: "Tone and things never to say", state: "Complete" },
  { name: "Commercial rules and rate card", state: "Rate card not started" },
  { name: "Proposal templates and method library", state: "3 of 8 services have method blocks" },
  { name: "Asset library", state: "Not started" },
];

/* ---------------------------------------------------------------- projects */

/* PR-0102 is the example IMR gave. The other rows are placeholders. */
export const projectRows = [
  { id: "PR-0318", title: "Hospital location and demand feasibility, western India", client: "Sample client A", industry: "Healthcare", geography: "India", service: "Location and demand feasibility", year: 2025, permission: "Anonymise", cited: 6, replies: 2 },
  { id: "PR-0274", title: "Diagnostic centre catchment study, Telangana", client: "Sample client B", industry: "Healthcare", geography: "India", service: "Location and demand feasibility", year: 2025, permission: "Anonymise", cited: 3, replies: 1 },
  { id: "PR-0251", title: "Acquisition market assessment, speciality chemicals", client: "Sample client G", industry: "Manufacturing", geography: "India", service: "Commercial due diligence", year: 2024, permission: "Do not reference", cited: 0, replies: 0 },
  { id: "PR-0230", title: "Plotted development feasibility, Pune district", client: "Sample client H", industry: "Real estate", geography: "India", service: "Location and project feasibility", year: 2024, permission: "Name the client", cited: 4, replies: 1 },
  { id: "PR-0102", title: "Global Invasive Medical Devices Market", client: "MedWatch Technology", industry: "Healthcare devices", geography: "USA", service: "Primary research", year: 2023, permission: "Anonymise", cited: 1, replies: 0 },
];

/* --------------------------------------------------------------- scorecard */

/* Weekly targets and the monthly figures are IMR's own, from the 2027 strategy. Actuals are sample numbers. */
export const weekly = [
  { measure: "Signal-based prospects", owner: "Executive 1", target: 250, actual: 181 },
  { measure: "New potential partners", owner: "Executive 2", target: 25, actual: 14 },
  { measure: "Client reactivation touches", owner: "Executive 2", target: 25, actual: 11 },
  { measure: "Association contacts", owner: "Executive 2", target: 5, actual: 3 },
  { measure: "Partner meetings", owner: "Executive 2", target: 3, actual: 1 },
  { measure: "Qualified opportunities", owner: "Akshay Patil", target: 5, actual: 3 },
  { measure: "Proposals", owner: "Akshay Patil", target: 3, actual: 2 },
  { measure: "Awareness videos", owner: "Akshay Patil", target: 3, actual: 3 },
];

export const month = { bookingsTarget: 10, signed: 3.5, budget: 25000, spent: 9340 };

export const channelResults = [
  { channel: "Signal outbound", prospects: 181, replies: 5, qualified: 2, proposals: 1, won: 0, baseline: "Pilot: 2 positive replies from 200 emails" },
  { channel: "Partners", prospects: 14, replies: 4, qualified: 1, proposals: 1, won: 0, baseline: "No baseline yet" },
  { channel: "Client reactivation", prospects: 11, replies: 3, qualified: 1, proposals: 1, won: 0, baseline: "No baseline yet" },
  { channel: "Associations and sessions", prospects: 28, replies: 2, qualified: 1, proposals: 1, won: 1, baseline: "No baseline yet" },
];

/* --------------------------------------------------------- learning centre */

export const whatWorks = [
  { type: "Expansion or new facility", sent: 64, replies: 4, meetings: 2 },
  { type: "Merger and acquisition", sent: 41, replies: 3, meetings: 1 },
  { type: "Funded startup or new business", sent: 38, replies: 1, meetings: 0 },
  { type: "New product launch", sent: 22, replies: 0, meetings: 0 },
  { type: "Partnership", sent: 16, replies: 0, meetings: 0 },
];

export const suggestions = [
  { title: "Pause the source: State industrial policy notices", evidence: "36 items fetched, 0 signals produced in 30 days." },
  { title: "Add a negative example to Partnership", evidence: "4 of the last 6 partnership signals were rejected as distributor appointments." },
  { title: "Promote the project reference PR-0318", evidence: "Cited in 6 emails, 2 replies. The next best reference has 1 reply from 4." },
];

export const experiment = { step: "First email, expansion signals", a: "Your 200-bed hospital at Kokapet", b: "Before you fix the bed mix at Kokapet", sentA: 18, sentB: 17, need: 30 };

/* ---------------------------------------------------------------- settings */

export const signalTypeRows = [
  { name: "Merger and acquisition", version: 2, examples: 5, roles: "Head of strategy or corporate development", window: "30 days", state: "Active" },
  { name: "Partnership", version: 1, examples: 3, roles: "Head of strategy or business development", window: "45 days", state: "Active" },
  { name: "New product launch", version: 2, examples: 4, roles: "Head of marketing or product", window: "45 days", state: "Active" },
  { name: "Expansion or new facility", version: 3, examples: 6, roles: "CEO, managing director or head of expansion", window: "60 days", state: "Active" },
  { name: "Funded startup or new business", version: 1, examples: 4, roles: "Founder or CEO", window: "30 days", state: "Active" },
];

export const providers = [
  { name: "Hunter.io", does: "Find and verify emails, phone where returned", state: "Connected", detail: "412 of 1,000 credits used this month" },
  { name: "Apollo", does: "Find contacts", state: "Not connected", detail: "Fields are ready" },
  { name: "Prospeo", does: "Find contacts", state: "Not connected", detail: "Fields are ready" },
];

export const callRules = [
  { country: "India", state: "Off", basis: "Legal basis not recorded" },
  { country: "United States", state: "Off", basis: "Legal basis not recorded" },
  { country: "United Kingdom", state: "Off", basis: "Legal basis not recorded" },
  { country: "United Arab Emirates", state: "Off", basis: "Legal basis not recorded" },
];

export const people = [
  { name: "Akshay Patil", role: "Admin, commercial owner", owns: "Pipeline, pricing, proposals, awareness" },
  { name: "Executive 1", role: "Executive", owns: "Signal-based outbound" },
  { name: "Executive 2", role: "Executive", owns: "Partners, reactivation, associations" },
];

# SignalIQ web

Front end for SignalIQ: Next.js (App Router), TypeScript and Tailwind CSS.
It covers every module of the product as screens on sample data. It makes no API calls yet.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Screens

| Group | Route | Screen |
| --- | --- | --- |
| | `/` | Today: the day in one sentence, the signal chart, the queue, what is waiting on you |
| Find | `/signals` | Signals as a dated ledger, with saved views and filters |
| | `/signals/[id]` | One signal: fit, service to pitch, closest projects, contacts, sources |
| | `/signals/[id]/draft` | Email draft, project reference, claim check, follow-ups, approval |
| | `/knowledge-centre` | Sources: add, test fetch, preview, health and yield |
| | `/dossiers`, `/dossiers/[id]` | Company dossiers: sourced facts, gaps, timeline, analysis, questions |
| Reach | `/outreach` | Approvals, sequences, replies, AI calling rules |
| | `/partners` | Partner board by stage, touches due, lanes and playbooks |
| | `/reactivation` | Excel import and the past contacts to write to next |
| | `/associations` | Knowledge sessions and the association directory |
| | `/enquiries` | Enquiry inbox, awareness videos, topic ideas |
| Win | `/pipeline` | Bookings, invoices and cash; a board of opportunities by stage; the qualification gate |
| | `/proposals`, `/proposals/[id]` | Proposal list and Proposal Studio: brief, document, fee, approval |
| Run | `/scorecard` | Weekly targets against actuals, and what each channel turned into |
| | `/learning` | What works, experiments, suggested changes |
| | `/company-profile` | Service catalogue, target segments, service focus |
| | `/projects` | Project Database with naming permissions |
| | `/settings` | Signal types, providers, mailboxes, AI calling, CRM, people |

## Where things live

- `app/` routes and the shared layout.
- `components/ui.tsx` the design system: `Section`, `Panel`, `Stat`, `Ring`, `Fit`, `Meter`, `Status`, `Tag`, `Mono`, `IconTile`, `Cite`, `Sources`, `Table`, `KV`, `Button`.
- `components/` the sidebar, top bar, step rail, tabs, signal type chip and the interactive screens.
- `lib/nav.ts` the menu, its icons and the colour of each group.
- `lib/data.ts` types and sample data for the core signal flow.
- `lib/modules.ts` sample data for every other module. Its header says which values are IMR's real configuration and which are placeholders.
- `app/globals.css` design tokens, as Tailwind theme variables, plus the few custom classes (buttons, the hero, chart motion).

To connect a backend, replace the exports in `lib/` with API calls. The types are the contract.

## Design system: "live"

The product watches for signals and turns them into revenue. The interface stays calm until data arrives, and then the data carries the colour.

- **Surfaces.** A mist canvas behind the menu, one white workspace, soft grey tiles inside it (`Section`, `Panel`). A white card with a light shadow (`card`) is one thing a person can act on. Depth comes from tone, so there are almost no borders.
- **Colour follows the journey.** Violet is a signal, blue is reaching the company, green is anything verified or won. Amber only ever means "waiting on you". Red only ever means a fault. The menu groups (Find, Reach, Win, Run) and the charts use the same colours.
- **Type.** Bricolage Grotesque for titles and large figures, Geist for everything operational. Both are bundled through `@fontsource`; nothing is fetched at run time.
- **Figures are drawn, not only printed.** A share of a target is a `Ring`, fit is a ring with its score, a comparison is a `Meter`, a split is one bar cut into coloured parts. Use these before reaching for another table column.
- **Identity.** A company or person gets initials on a tint picked from the name (`Mono`), so the same name looks the same on every screen. Each signal type keeps one icon and one colour (`components/SignalType.tsx`).
- **One loud thing.** The dark hero on Today is the only large dark surface. Do not add a second.
- **Motion.** Charts draw themselves once when a page opens, and cards lift on hover. Nothing else moves unasked, and all of it is off under `prefers-reduced-motion`.
- **Sources.** A fact carries a small numbered mark that points to its source (`Cite`, `Sources`). Use it wherever the system states something about a company.
- **Figures.** Tabular lining figures everywhere (`.num`). Money is quoted in lakh, the way the team quotes it.

## Sample data

Every company, person, source and event is fictional, and addresses use the `.example` domain. The top bar says so on every screen; remove that chip in `components/TopBar.tsx` when real data is connected.

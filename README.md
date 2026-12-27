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
| | `/` | Today: the day in one sentence, the queue, what is waiting on you |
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
| Win | `/pipeline` | Bookings, invoices and cash; opportunities by stage; the qualification gate |
| | `/proposals`, `/proposals/[id]` | Proposal list and Proposal Studio: brief, document, fee, approval |
| Run | `/scorecard` | Weekly targets against actuals, and what each channel turned into |
| | `/learning` | What works, experiments, suggested changes |
| | `/company-profile` | Service catalogue, target segments, service focus |
| | `/projects` | Project Database with naming permissions |
| | `/settings` | Signal types, providers, mailboxes, AI calling, CRM, people |

## Where things live

- `app/` routes and the shared layout.
- `components/ui.tsx` the design system: `Section`, `Table`, `Status`, `Tag`, `Cite`, `Sources`, `Progress`, `KV`, `Button`.
- `components/` the sidebar, step rail, tabs and the interactive screens.
- `lib/data.ts` types and sample data for the core signal flow.
- `lib/modules.ts` sample data for every other module. Its header says which values are IMR's real configuration and which are placeholders.
- `app/globals.css` design tokens, as Tailwind theme variables.

To connect a backend, replace the exports in `lib/` with API calls. The types are the contract.

## Design system: "the desk"

The product reads the news about companies and answers with evidence, so it is laid out like a research desk, not a dashboard.

- **Type.** Newsreader, an editorial serif, for anything that is a headline or a document: signals, titles, proposal text. Libre Franklin, a news gothic, for everything operational. Both are bundled through `@fontsource`; nothing is fetched at run time.
- **Colour.** White paper and navy ink. Amber marks a signal or something waiting for the user. Teal marks anything verified, sourced or approved. Each colour has one meaning.
- **Ruled sections, not cards.** A section is a heavy rule, a small title and its content. Tables are ledgers with hairlines. There are no shadows and no filled pills.
- **Numbered sources.** A fact carries a small numbered mark that points to its source in the margin. Use `Cite` and `Sources` wherever the system states something about a company.
- **States are words.** A state is a small square and a word (`Status`). A category is a thin outlined label (`Tag`).
- **Figures.** Tabular lining figures everywhere (`.num`). Money is quoted in lakh, the way the team quotes it.

## Sample data

Every company, person, source and event is fictional, and addresses use the `.example` domain. Each screen says so in the strip at the top; remove that strip in `app/layout.tsx` when real data is connected.

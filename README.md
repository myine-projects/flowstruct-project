# StructFlow

StructFlow is a guided writing studio for speeches and essays. The writer chooses a text type, works through four steps with supporting questions, revises against the criteria for that genre, and exports the finished text. The product does not generate the writing: prompts organize the work, and the words stay the author's.

**Live demo:** [https://structflow.vercel.app](https://structflow.vercel.app)

**The application interface is in Portuguese.** This README is in English so a technical reviewer can inspect the repository, run the app, and map the product to the code.

No account is required. Drafts are stored in the browser (`localStorage`). There is no application database for the writing studio, and the current studio does not call a generative AI service.

## What the studio does

The home page (`/`) explains the product and links to the studio. The studio lives at `/preparar`. Saved work is listed at `/meus-discursos` (labeled **Meus textos** in the interface).

### Text types

Nine types are offered in the studio chooser (`models` in `structflow/src/lib/writing.ts`):

| Group | Type in the interface | Role in the studio |
| --- | --- | --- |
| Spoken / church | Discurso religioso | Sacrament-meeting style talk, typically 5–15 minutes, with a time-based outline |
| Spoken / church | Mensagem breve | 2–3 minute spiritual thought |
| Spoken / church | Testemunho | Short testimony; personal experience is optional |
| Spoken / church | Aula | 20–40 minute lesson outline with questions for the class |
| Written / study | Redação do ENEM | Four-paragraph argumentative essay with an intervention proposal |
| Written / study | Redação de concurso | Exam essay aimed at the board's prompt (Cebraspe, FGV, FCC, Vunesp, and others) |
| Written / study | Redação de vestibular | Critical argumentative essay for exams such as Fuvest, Vunesp, and UERJ |
| Written / study | Dissertação expositiva | Informative, technical explanation without taking a position |
| Written / study | Artigo de opinião | Opinion article with a title, written for a stated audience |

Each type has its own sections, supporting questions, review prompts, and interface labels. Spoken types include timing, rehearsal, and a cue card. Written types include genre rules and self-evaluation.

An internal argumentative-essay model (`redacao-argumentativa`) remains in the code so drafts and tests can still load it. It is not offered in the chooser.

### Writing flow

1. Choose the text type and topic. Spoken types can record available minutes. The religious speech can apply a suggested outline from that duration (1–120 whole minutes).
2. Write one section at a time. Each section is already part of the text; there is no later generation step.
3. Develop the remaining sections. Optional notes, idea prompts, and references stay out of the finished text until the writer inserts them.
4. Conclude and review. Spoken types can open rehearsal mode. Written types show exam reminders and a self-evaluation.

Writers can also paste an existing draft (kept intact) or open a labeled sample speech about prayer. Sample edits are not saved over the personal draft.

### Review, rehearsal, and exam self-evaluation

- Spoken types estimate reading time from word count and a chosen pace (80–180 words per minute), show suggested time per section when an outline was applied, and offer rehearsal with a timer, optional auto-scroll, and a comparison against the available minutes.
- A cue card lists one line per spoken section so the writer can speak without reading the full text. Cards can be printed.
- Written types show a self-evaluation. The writer picks a level for each criterion. The app does not grade the text and does not produce an official exam score.
- For the ENEM essay, the five competencies use the 0–200 levels published in the 2026 participant booklet cited in the code (`A Redação do Enem 2026 – Cartilha do(a) Participante`, Inep). The maximum self-score is 1000.
- For the other written types, each review question becomes a three-level check (not yet / in part / yes). The result is a revision aid, not a board score.

### Local storage, backup, and export

- Drafts save automatically in the browser. The same browser on a shared device can see them.
- `/meus-discursos` can continue, duplicate, or delete a text.
- **Backup:** download a JSON file of the texts in that browser.
- **Restore:** import a StructFlow backup. Existing texts are not overwritten. Identical copies are skipped. A changed version of the same text is added as a separate restored copy.
- Export options: download a PDF (`@react-pdf/renderer`, A4), print, copy the text, or send it through WhatsApp. Very long texts fall back to the device share sheet or the clipboard instead of a WhatsApp link.
- If the same text changes in another tab, saving pauses so one tab does not silently overwrite the other.

### Other routes

These pages are still in the Next.js app. Several keep the earlier visual layout.

| Route | Purpose |
| --- | --- |
| `/` | Product introduction and entry to the studio |
| `/preparar` | Four-step writing studio, sample, rehearsal, PDF, and print |
| `/meus-discursos` | Local library, backup, and restore |
| `/guide`, `/examples`, `/resources`, `/blog`, `/about`, `/contact`, `/privacy`, `/terms`, `/develop` | Earlier content pages |
| `/autoAvaliacoes`, `/autoAvaliacao-lideranca`, `/resultado-lider-avaliacao` | Separate Christian leadership self-assessment, including charts and a PDF report |
| `/api/contact` | Contact form handler (needs email environment variables) |
| `/api/hello` | Sample API route |

Older login, dashboard, and editor URLs (`/signin`, `/dashboard`, `/create`, `/speech/...`, and related paths) redirect to `/preparar` or `/meus-discursos`. That earlier Supabase-backed code is kept under `structflow/src/legacy/pages` and is not part of the current writing studio.

## Tech stack

From `structflow/package.json`:

- [Next.js](https://nextjs.org/) 15 (Pages Router; `next dev --turbopack`)
- [React](https://react.dev/) 19
- TypeScript (`strict`)
- Tailwind CSS 3
- `@react-pdf/renderer` for PDF export
- Node.js built-in test runner (`node --test`)
- ESLint with `eslint-config-next`

Also used in the app: Radix UI primitives, Lucide icons, and, on the leadership assessment pages, Chart.js. `@supabase/supabase-js` remains in the dependency list for the legacy pages. The writing studio does not require Supabase.

## Repository structure

```text
.
├── README.md                 English project overview (this file)
├── docs/                     Portuguese planning and architecture notes
│   ├── ANALISE_PROJETO_2026-10-16.md
│   ├── ESCOPO_E_ROTEIRO_STRUCTFLOW.md
│   └── REESTRUTURACAO_STRUCTFLOW.md
└── structflow/               Next.js application
    ├── package.json
    ├── src/pages/            Current routes
    ├── src/legacy/pages/     Previous authenticated editors (not routed)
    ├── src/lib/              Draft model, text types, local library
    ├── src/components/       Studio UI, PDF export, shared components
    ├── src/hooks/            Draft persistence
    └── tests/                Node test runner suites
```

`docs/` holds the earlier Portuguese planning notes. They describe past scope and restructuring; the running product is the code in `structflow/`.

Inside the app, the main implementation files are:

- `src/lib/writing.ts` — text types, draft format, outline-by-time, validation, self-evaluation
- `src/lib/speechLibrary.ts` — local collection, duplicate, delete, backup, restore
- `src/hooks/useWritingDraft.ts` — autosave, tab conflicts, sample mode
- `src/components/writing/` — editor, companion, timing, rehearsal, export
- `tests/writing.test.cjs` and `tests/speechLibrary.test.cjs` — data-layer tests

`structflow/README.md` is a shorter Portuguese note for the app directory.

## Local setup

The Next.js app lives in `structflow/`. From the repository root:

```sh
cd structflow
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm test` | Data-layer tests with `node --test` |
| `npm run lint` | ESLint via `next lint` |
| `npm run build` | Production build |
| `npm start` | Serve the production build |

The writing studio does not need environment variables. The contact form at `/contact` uses `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`, `EMAIL_USER`, `EMAIL_PASSWORD`, and `CONTACT_EMAIL` when those are set.

## Deployment

The live site is [https://structflow.vercel.app](https://structflow.vercel.app).

On Vercel, import this repository and set **Root Directory** to `structflow`. The writing studio does not need environment variables. Set the `EMAIL_*` and `CONTACT_EMAIL` variables only if the `/contact` form should send mail.

## Privacy notes for reviewers

- Studio texts stay in the writer's browser and are not uploaded by the writing flow.
- Clearing site data, using another browser, or switching devices does not carry drafts over. Export a PDF or a JSON backup to keep a copy.
- The privacy page states that contact-form name, email, and message are used only to reply.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).

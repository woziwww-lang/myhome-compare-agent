# MyHome Compare Agent

English-first, local-first MVP for comparing candidate homes in Japan. Users actively add individual property URLs or pasted listing text, confirm structured property cards, save data after login, run AI analysis, compare up to five homes, and keep a Buying Profile that personalizes scoring and red-flag detection.

## Product Scope

The MVP is intentionally small:

- Next.js App Router, TypeScript, Tailwind CSS.
- Auth.js with Prisma persistence.
- SQLite + Prisma for local persistence, with a clear PostgreSQL/PostGIS migration path.
- User-initiated single URL ingestion with SSRF protection and text fallback.
- Ollama as the default local AI runtime.
- Buying Profile used by single-property analysis and multi-property comparison.
- Docker, GitHub Actions, Vitest, and deployment-ready environment variables.

Compliance boundaries:

- No bulk crawling.
- No bypassing login, captcha, robots, or platform terms.
- No public third-party listing database.
- Listing data comes from properties actively added by the user.
- AI output is reference-only and not real estate, legal, or financial advice.

## Functional Section Audit

| Section | Current Purpose | Actual User Value | Duplicate With | Decision | Final Route |
| --- | --- | --- | --- | --- | --- |
| Landing | Explain product and compliance | Sets trust and sign-in path | None | Keep, English-first | `/` |
| Dashboard | Workspace overview | Shows next actions and saved work | None | Keep | `/dashboard` |
| Add Property | URL/text ingestion | Fast creation of property cards | None | Keep, canonical route renamed | `/properties/new` |
| Property Detail | Review one candidate | Facts, public data, AI analysis | Reports only stores snapshots | Keep | `/properties/[id]` |
| Compare | Rank 2-5 candidates | Core decision report | Buying Profile supplies criteria | Keep | `/compare` |
| Preferences | Previously unclear configuration | Needed for personalization | Settings and Compare | Redesign as Buying Profile | `/buying-profile` |
| Reports | Saved outputs | Future retrieval/export | Property detail history | Keep lightweight | `/reports` |
| Settings | Account/runtime/privacy | LLM, language readiness, keys | Buying Profile no longer mixed in | Keep | `/settings` |
| AI Chat / Agent | Future Q&A | Buyer education | Analysis cards | Defer full UI, keep API placeholder | `/api/ai/chat` |
| LLM Settings | Local AI runtime | Diagnoses Ollama/model status | Settings | Keep inside Settings | `/settings` |
| MLIT Enrichment | Public data enhancement | Adds official context | Property Detail | Keep as optional panel/API | `/properties/[id]` |

## Language and i18n

English is the only visible MVP language. Copy is centralized in:

```txt
src/lib/i18n/config.ts
src/lib/i18n/dictionaries/en.ts
src/lib/i18n/dictionaries/ja.ts
src/lib/i18n/dictionaries/zh.ts
src/lib/i18n/index.ts
```

`ja` and `zh` are reserved for future locales. Settings includes a disabled language selector so the future multilingual path is visible without implying support that does not exist yet.

## Package Manager

This project uses pnpm by default:

- Faster installs.
- Efficient disk usage through a content-addressable store.
- Strong fit for modern JS/TS projects and future workspace/monorepo growth.

The canonical lockfile is `pnpm-lock.yaml`. Do not commit `package-lock.json` or `yarn.lock`.

## Local Development

```bash
cd /Users/kain/dev/myhome-compare-agent
cp .env.example .env
pnpm install
pnpm db:generate
pnpm db:push
pnpm dev
```

Useful commands:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

If pnpm is not installed globally, use Corepack or run once with:

```bash
npx pnpm@10.12.1 install
```

## Docker + Ollama

The default local model is `qwen2.5:7b`.

Supported fallback models:

- `qwen2.5:0.5b`
- `qwen2.5:1.5b`
- `qwen2.5:3b`
- `qwen2.5:7b`

Environment:

```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen2.5:7b
```

Ollama scripts:

```bash
pnpm ollama:up
pnpm ollama:list
OLLAMA_MODEL=qwen2.5:7b pnpm ollama:pull
pnpm ollama:ps
pnpm ollama:logs
pnpm ollama:down
```

Model resolution order:

1. Saved user LLM setting.
2. `OLLAMA_MODEL`.
3. `qwen2.5:7b`.

If Ollama is offline, Settings shows `pnpm ollama:up`. If a model is missing, Settings shows the exact pull command.

## Buying Profile

Buying Profile answers: “What does a good home mean for me?”

It saves:

- Budget: max purchase price, down payment, loan years, interest rate, max monthly payment.
- Commute: work location, preferred station, max commute minutes, max transfer count.
- Lifestyle: family size, parking, quiet area, supermarket, park, hospital, school.
- Risk tolerance: disaster, old building, repair cost, resale risk.
- Ranking weights: price fit, monthly payment pressure, commute, lifestyle, asset value, disaster risk, maintenance risk, neighborhood convenience.

The profile is persisted in SQLite through Prisma and is passed into:

- Single-property AI analysis.
- Multi-property comparison.
- Deterministic fallback ranking.
- Future recommendation workflows.

## API Overview

Core APIs:

- `POST /api/properties/ingest-url`
- `POST /api/properties/extract-from-text`
- `GET/POST /api/properties`
- `GET/PATCH/DELETE /api/properties/:id`
- `POST /api/properties/:id/enrich`
- `POST /api/properties/:id/analyze`
- `GET/PATCH /api/preferences`
- `GET/PATCH /api/settings/llm`
- `POST /api/comparisons/generate`
- `GET /api/llm/health`

All user data APIs require authentication and enforce user-owned records.

## Data Model

Primary models:

- `User`, `Account`, `Session`, `VerificationToken`
- `UserPreference` for Buying Profile
- `UserSetting` for local LLM model selection
- `Property`, `PropertyExtraction`, `PropertyPublicData`
- `PropertyAnalysis`, `PropertyComparison`, `PropertyComparisonItem`
- `SavedReport`, `ApiUsageLog`, `AuditLog`

SQLite is enough for the MVP because local write volume is small and geography is lightweight. Future PostgreSQL/PostGIS migration can move `latitude`/`longitude` to geometry and JSON strings to `jsonb`.

## Testing

Current tests cover:

- URL source detection.
- SSRF URL validation.
- Monthly payment calculation.
- Comparison scoring.
- AI JSON fallback parsing.
- Property extraction fallback schema.
- Buying Profile schema.
- Ollama health/model availability behavior.

Run:

```bash
pnpm test
```

## CI/CD and Deployment Readiness

GitHub Actions runs:

- `pnpm install --frozen-lockfile`
- Prisma generate
- lint
- typecheck
- tests
- build

Dockerfile uses pnpm and Next standalone output. Future deployment paths remain open for Vercel + managed PostgreSQL or AWS ECS/Fargate + RDS + Secrets Manager.

# PulseCover

AI-powered parametric insurance for India's gig economy workers.

PulseCover protects delivery partners from loss of income caused by external disruptions like heavy rain, bad air quality, curfews, strikes, and partner-system outages. It does not cover health, accidents, or vehicle repair. Pricing is weekly, claims are automatic, and fraud review is AI-assisted.

## Brand Positioning

- Product name: `PulseCover`
- Tagline: `Income continuity insurance for the gig economy`
- Demo angle: `Startup-grade fintech UX with practical parametric insurance mechanics`

## Core Product Flows

1. Worker onboarding
   - Select platform
   - Select city / operating zone
   - Enter weekly income and working hours
   - Choose coverage percentage
   - Receive AI-generated weekly quote
2. AI risk engine
   - Scores disruption risk from weather, AQI, route exposure, outage signals, and zone sensitivity
   - Explains why premium increased or decreased
3. Parametric claims
   - Triggers automatically when live thresholds are crossed
   - Simulates instant payout into worker wallet
4. Fraud detection
   - Flags GPS spoofing, duplicate claims, impossible travel, and multi-device anomalies
5. Admin controls
   - Monitor fraud alerts, loss ratio, risk heatmap, and next-week reserve pressure

## Tech Stack

- Frontend: Next.js App Router, React 19, Tailwind CSS, Framer Motion
- Backend: Next.js Route Handlers
- Data: Demo-first in-memory TypeScript repositories with production Prisma schema for PostgreSQL
- AI/ML structure: Heuristic risk engine + anomaly scoring pipeline with production-ready service boundaries
- Payments: RazorpayX-style checkout and wallet payout simulation

## Folder Structure

```text
.
|-- app/
|   |-- admin/page.tsx
|   |-- api/
|   |   |-- admin/overview/route.ts
|   |   |-- notifications/route.ts
|   |   |-- payments/checkout/route.ts
|   |   |-- quote/route.ts
|   |   `-- triggers/evaluate/route.ts
|   |-- onboarding/page.tsx
|   |-- worker/page.tsx
|   |-- globals.css
|   |-- layout.tsx
|   `-- page.tsx
|-- components/
|   |-- charts/
|   |-- layout/
|   |-- sections/
|   |-- reveal.tsx
|   |-- theme-provider.tsx
|   |-- theme-toggle.tsx
|   `-- ui.tsx
|-- lib/
|   |-- mock/data.ts
|   |-- services/
|   |   |-- fraud-engine.ts
|   |   |-- platform-service.ts
|   |   `-- risk-engine.ts
|   |-- types.ts
|   `-- utils.ts
|-- prisma/schema.prisma
|-- package.json
`-- README.md
```

## Design Language

- Vibrant cyan-blue-violet gradients
- Glassmorphism cards and fintech dashboard layout
- Motion-based reveal transitions
- Mobile-responsive layouts
- Dark and light mode support
- Visual storytelling optimized for a 2 to 5 minute demo

## Business Logic

### Covered events

- Heavy rain
- Severe AQI
- Curfew
- Strike
- Partner system outage
- Heatwave monitoring support

### Explicitly not covered

- Health incidents
- Accidents
- Vehicle damage
- Repairs

### Weekly pricing model

- Premiums are recalculated every 7 days
- Coverage is based on weekly income and working hours
- Safe-zone behaviour can reduce premium pressure

### Parametric trigger model

Example thresholds:

- Heavy rain: `>= 75 mm`
- AQI: `>= 280`
- Curfew: active civic order
- Strike: confirmed operational disruption
- System outage: `>= 30 min` dispatch outage

## AI Layer

### Risk engine

Location: [`lib/services/risk-engine.ts`](./lib/services/risk-engine.ts)

Inputs:

- Platform sensitivity
- Rainfall
- AQI
- Temperature
- Flood-prone zone index
- Working hours
- System outage duration
- Safe-zone credit

Outputs:

- Risk score
- Volatility band
- Weekly premium
- Coverage amount
- Payout cap
- Forecast trigger probabilities
- Premium explanation

### Fraud engine

Location: [`lib/services/fraud-engine.ts`](./lib/services/fraud-engine.ts)

Signals used:

- GPS spoofing probability
- Impossible travel distance
- Duplicate claim count
- Route consistency
- Device swap count

Outputs:

- Fraud score
- Alert severity
- Suggested ops action

## API Surface

- `GET /api/quote`
  - Returns available platforms and zones
- `POST /api/quote`
  - Generates AI quote for a worker payload
- `GET /api/admin/overview`
  - Returns loss ratio, heatmap, fraud alerts, and zone analytics
- `GET /api/notifications?workerId=wrk-aarav`
  - Returns worker or global notifications
- `GET /api/triggers/evaluate`
  - Evaluates live parametric triggers and returns claims
- `POST /api/payments/checkout`
  - Simulates premium checkout / wallet activation

## Database Schema

Production schema lives in [`prisma/schema.prisma`](./prisma/schema.prisma) and includes:

- `Worker`
- `Policy`
- `ZoneSignal`
- `Claim`
- `Payout`
- `FraudAlert`
- `Notification`

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Demo Script

1. Open landing page and explain that PulseCover covers only disruption-led income loss.
2. Visit `/onboarding` and generate a weekly quote.
3. Show AI explanation for premium movement and live trigger forecast.
4. Visit `/worker` and explain auto-triggered claims, safe-zone savings, and payout simulation.
5. Visit `/admin` and show loss ratio, fraud queue, trigger heatmap, and next-week reserve narrative.

## Deployment

### Vercel

1. Push the repo to GitHub.
2. Import the project into Vercel.
3. Add environment variables from `.env.example`.
4. Set `DATABASE_URL` to Neon, Supabase Postgres, or Railway Postgres.
5. Deploy.

### Production hardening ideas

- Replace mock zone feeds with OpenWeather, AQI, and civic alert APIs
- Persist worker onboarding and claim lifecycle via Prisma
- Add background jobs for hourly trigger evaluation
- Integrate Razorpay payout webhooks
- Add audit logs, role-based access control, and encrypted telemetry storage

## Hackathon Highlights

- Highly visual fintech-grade UI
- Practical parametric insurance logic
- Easy 2 to 5 minute demo path
- Strong AI explanation and fraud story
- Clear India-first use case for gig workers

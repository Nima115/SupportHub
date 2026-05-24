# SupportHub

SupportHub is an internal operations platform for a company that has outgrown support work spread across Slack, spreadsheets, email, and one-off admin tools. It centralizes support tickets, incidents, notifications, audit history, dashboards, and knowledge base runbooks.

The product is intentionally business-oriented rather than a generic CRUD demo. Seed data includes stale tickets, old archived work, a cancelled incident, failed notification retries, inactive users, and practical operations wording.

**Live demo:** https://supporthub-six.vercel.app/

## Screenshots

![Operations dashboard](docs/screenshots/dashboard.svg)

![Login](docs/screenshots/login.svg)

## Architecture

- **Frontend:** Next.js App Router, TypeScript, operational dashboard UI.
- **Backend:** Node.js and Express REST API.
- **Database:** PostgreSQL with Prisma models and seed data.
- **Authentication:** JWT login with bcrypt password verification.
- **Authorization:** Role-based middleware for admin, operations manager, support lead, agent, and viewer roles.
- **Containers:** Dockerfile and docker-compose for Postgres, API, and web services.

## Core Features

- JWT authentication at `/api/auth/login`
- Role-based access control middleware
- Support ticket queue, comments, SLA fields, archived and cancelled states
- Incident management with severity, commander, monitoring, resolved, and cancelled states
- Operational dashboard summary endpoints
- Notification history with retry counters and failed states
- Audit logs for controlled operational changes
- Knowledge base articles with published, draft, and stale states
- Department and cost center structure

## Environment Variables

Create `.env` from `.env.example`.

```bash
DATABASE_URL="postgresql://supporthub:supporthub@localhost:5432/supporthub?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=4000
NEXT_PUBLIC_API_BASE_URL="http://localhost:4000/api"
```

## Local Setup

For the frontend-only demo:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Run the basic verification checks:

```bash
npm run typecheck
npm run build
```

For the full local stack:

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev:api
npm run dev:web
```

The seeded admin login is:

```text
maya.lindholm@northstar.example
SupportHub!2026
```

## Docker

```bash
docker compose up --build
```

Then run migrations and seed data from the API container:

```bash
docker compose exec api npm run prisma:migrate
docker compose exec api npm run seed
```

Services:

- Web: `http://localhost:3000`
- API: `http://localhost:4000`
- Postgres: `localhost:5432`

## API Examples

Login:

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"maya.lindholm@northstar.example","password":"SupportHub!2026"}'
```

List stale tickets:

```bash
curl http://localhost:4000/api/tickets?stale=true \
  -H "Authorization: Bearer <token>"
```

Create an incident:

```bash
curl -X POST http://localhost:4000/api/incidents \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Customer export queue stuck behind failed batch",
    "severity":"SEV3",
    "departmentId":"<department-id>",
    "commander":"Jonas Keller",
    "startedAt":"2026-05-24T07:45:00.000Z",
    "summary":"Export jobs are delayed after a retry loop hit the queue cap."
  }'
```

Retry a failed notification:

```bash
curl -X PATCH http://localhost:4000/api/notifications/<notification-id>/retry \
  -H "Authorization: Bearer <token>"
```

## Deployment Notes

- Set a strong `JWT_SECRET` through the deployment platform secret store.
- Run `npm run prisma:generate` during image build and migrations during release.
- Keep API and web services separately scalable in production.
- Configure Postgres backups and audit log retention before handling real customer data.
- Add an external notification provider adapter before enabling live Slack, email, or PagerDuty delivery.

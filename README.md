# AI Interview Preparation Assistant

A full-stack AI SaaS app where students upload a resume, enter their target role/company,
and receive a personalized AI Interview Preparation Report generated through an n8n
workflow (Form Trigger → Extract from File → Basic LLM Chain → Gmail).

```
ai-interview-prep/
├── backend/     Node.js + Express + MongoDB API
├── frontend/    Next.js 15 App Router client
└── README.md
```

---

## 1. Architecture

```
Browser (Next.js)
   │  1. Sign up / log in (JWT, httpOnly cookie)
   │  2. Fill form + upload resume
   ▼
Express API  ──►  Cloudinary (resume storage)
   │
   │  3. Creates Report doc (status: processing)
   │  4. Submits data + resume to n8n production form
   ▼
n8n workflow: On form submission → Extract from File → Basic LLM Chain → Send email
   │
   │  5. (recommended addition) HTTP Request node POSTs result back to:
   │     POST /api/reports/n8n-callback   (see section 4)
   ▼
Express API updates Report doc → status: completed
   │
   ▼
Next.js polls GET /api/reports/:id every 4s while processing, renders report on completion
```

---

## 2. Local Setup

### Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (or local MongoDB)
- A Cloudinary account
- Your n8n production form URL (already have this)

### Backend

```bash
cd backend
cp .env.example .env
# edit .env with your MongoDB URI, JWT secret, Cloudinary keys, n8n URL
npm install
npm run dev
```

The API runs on `http://localhost:5000`. Health check: `GET /api/health`.

### Frontend

```bash
cd frontend
cp .env.local.example .env.local
# edit .env.local if your backend runs on a different URL
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

---

## 3. Environment Variables

### backend/.env
| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Long random string for signing JWTs |
| `CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET` | From your Cloudinary dashboard |
| `N8N_FORM_URL` | Your production form URL |
| `N8N_API_KEY` | Shared secret n8n uses to call back `/api/reports/n8n-callback` |
| `CLIENT_URL` | Your deployed frontend URL (for CORS) |

### frontend/.env.local
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Your deployed backend API base URL |

---

## 4. IMPORTANT — Wiring up your n8n workflow

Your current workflow (`On form submission → Extract from File → Basic LLM Chain → Send a message`)
only **emails** the report — it never returns the generated content over HTTP. For the report
to show up inside the app (not just the inbox), add **one more node**:

1. Open your n8n workflow.
2. Add a hidden field to the Form Trigger node labeled **"Report ID"** (the backend sends this
   automatically with every submission — see `backend/src/services/n8nService.js`).
3. After **Basic LLM Chain**, add an **HTTP Request** node (in parallel with "Send a message"):
   - Method: `POST`
   - URL: `https://<your-backend-url>/api/reports/n8n-callback`
   - Headers: `x-n8n-api-key: <same value as N8N_API_KEY in backend/.env>`
   - Body (JSON):
     ```json
     {
       "reportId": "{{ $json['Report ID'] }}",
       "report": {
         "atsScore": 82,
         "overallReadinessScore": 76,
         "sections": {
           "resumeSummary": "...",
           "strengths": ["...", "..."],
           "roadmap7Day": [{ "day": 1, "focus": "...", "tasks": ["..."] }]
         }
       }
     }
     ```
   - Shape the LLM Chain's output into this `sections` structure (matching
     `frontend/src/types/index.ts` → `ReportSections`) using a Set/Code node before the
     HTTP Request node.
4. Keep the Gmail node as a backup notification — the app polls automatically and needs no
   further action from the student once the callback lands.

Until this node is added, submissions still work end-to-end (resume uploads, n8n receives the
form), but the report page will stay in "processing" and rely on the emailed copy.

---

## 5. Deployment

### Backend → Render
1. Push `backend/` to a GitHub repo (or the monorepo root, Render lets you set a root directory).
2. New Web Service on Render → connect the repo → root directory `backend`.
3. Render will read `render.yaml`, or set manually: build `npm install`, start `npm start`.
4. Add all environment variables from the table above in the Render dashboard.
5. Copy the deployed URL (e.g. `https://ai-interview-prep-backend.onrender.com`).

### Frontend → Vercel
1. Import the repo into Vercel, root directory `frontend`.
2. Framework preset: Next.js (auto-detected via `vercel.json`).
3. Add `NEXT_PUBLIC_API_URL` = your Render backend URL + `/api`.
4. Deploy. Update `CLIENT_URL` in the backend's env vars to this Vercel URL, then redeploy the backend so CORS allows it.

---

## 6. Tech Stack

**Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui-style
components on Radix primitives, Framer Motion, React Hook Form + Zod, TanStack Query, Recharts.

**Backend:** Node.js, Express, MongoDB Atlas + Mongoose, JWT auth (httpOnly cookie + bearer),
Cloudinary (resume storage), Multer, Zod validation, Winston logging, Helmet + rate limiting.

## 7. Key Folders

```
backend/src/
  config/        MongoDB + Cloudinary setup
  models/        User.js, Report.js
  middleware/    auth.js, upload.js, errorHandler.js
  controllers/   authController, userController, reportController
  routes/        authRoutes, userRoutes, reportRoutes
  services/      cloudinaryService.js, n8nService.js
  validators/    Zod schemas
  utils/         logger, AppError, asyncHandler

frontend/src/
  app/           (marketing) (auth) (dashboard) route groups
  components/    ui/ layout/ marketing/ form/ report/
  hooks/         useAuth.tsx, useReports.ts
  services/      authService.ts, reportService.ts
  types/         shared TypeScript types (Report, ReportSections, etc.)
```

## 8. Notes & Known Limitations

- The n8n callback endpoint (`/api/reports/n8n-callback`) is unauthenticated by JWT (it's
  called by n8n, not a logged-in browser) — it's protected instead by the `x-n8n-api-key`
  shared secret. Make sure this key is a long random value in production.
- Multer stores uploads in memory before streaming to Cloudinary — fine for 5MB resumes; for
  much larger files switch to disk storage or Cloudinary's unsigned upload widget.
- `Report.sections` is a flexible `Map` (not a rigid schema) because the LLM's exact output
  shape will keep evolving — the frontend's `ReportRenderer` gracefully shows "no data yet"
  for any section that's missing.

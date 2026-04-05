# Interview Summary — Interview Prep AI

## Project Overview
- **Purpose**: A React + Vite frontend for "Interview Prep AI" that helps users create interview sessions (role, experience, topics), generate tailored interview Q&A via AI, view/manage sessions, and get AI-generated explanations for questions.
- **User Flows**: Sign up / Login → Dashboard (list sessions) → Create Session (AI generates questions) → Interview Prep (view questions, ask AI for explanations, pin/delete, add more questions).

## How to Run (local)
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build: `npm run build`
- Preview production build: `npm run preview`

(See `package.json` for scripts.)

## Tech Stack
- Framework: `React` + `Vite`
- Styling: `TailwindCSS`
- HTTP: `axios` (custom instance with interceptors)
- Routing: `react-router-dom`
- UI/UX helpers: `react-hot-toast`, `framer-motion`, `react-icons`
- Markdown/Syntax: `react-markdown`, `react-syntax-highlighter`
- Date formatting: `moment`

## Repo Structure (important files)
- Root: [package.json](package.json)
- App entry: [src/main.jsx](src/main.jsx), [src/App.jsx](src/App.jsx)
- Auth & global user: [src/context/userContext.jsx](src/context/userContext.jsx)
- API helpers: [src/utils/apiPaths.js](src/utils/apiPaths.js), [src/utils/axiosInstance.js](src/utils/axiosInstance.js)
- Pages:
  - [src/pages/LandingPage.jsx](src/pages/LandingPage.jsx)
  - [src/pages/Home/Dashboard.jsx](src/pages/Home/Dashboard.jsx)
  - [src/pages/Home/CreateSessionForm.jsx](src/pages/Home/CreateSessionForm.jsx)
  - [src/pages/InterviewPrep/InterviewPrep.jsx](src/pages/InterviewPrep/InterviewPrep.jsx)
- Components and layout: [src/components/layouts/Navbar.jsx](src/components/layouts/Navbar.jsx), `DashboardLayout`, cards, modal, drawer components.

## Architecture & Data Flow (high level)
- App is wrapped in `UserProvider` (context) which attempts to fetch profile if `token` exists in `localStorage`.
- HTTP requests use `axiosInstance` with `BASE_URL` (development vs production) from `apiPaths.js` and request/response interceptors:
  - Adds `Authorization` header when token exists.
  - Redirects to `/` on 401 responses.
- Key API endpoints are defined in `API_PATHS` (auth, sessions, AI, questions).
- Creating a session triggers AI-generated questions, then posts session to backend; Dashboard lists sessions from backend; InterviewPrep fetches session details and allows generating explanations or adding more questions.

## Authentication
- Token stored in `localStorage` under `token`.
- `UserContext` stores `user` and `loading` and exposes `updateUser` and `clearUser`.
- `axiosInstance` attaches `Bearer` token automatically.

## AI Features & Backend Interaction
- Two main AI-related APIs:
  - `API_PATHS.AI.GENERATE_QUESTIONS` — accepts `{ role, experience, topicsToFocus, numberOfQuestions }`, returns questions used to populate sessions.
  - `API_PATHS.AI.GENERATE_EXPLANATION` — accepts a `question` and returns an explanation object.
- Frontend calls AI endpoints, then persists returned Q&A via session/question endpoints.

## Notable Implementation Details
- `CreateSessionForm` performs: request to AI to get questions → then POST to create session → navigates to session page.
- `InterviewPrep` supports: fetching session by id, generating explanations, uploading more questions, pinning questions.
- UX: Uses modals, drawers, toasts, and framer-motion for animations.
- Error handling: try/catch around API calls; UI feedback via toasts and local error state.

## Design Decisions (good talking points)
- Centralized API paths (`apiPaths.js`) improves maintainability and avoids scattering endpoints.
- `axiosInstance` interceptors centralize token handling and response error handling (e.g., redirect on 401).
- `UserContext` handles fetching profile once and exposes helper methods — simplifies auth state across components.
- Separation of concerns: Page components orchestrate data; smaller UI components (cards, inputs, modal) handle presentation.

## Known Assumptions & Limitations
- Backend base URL toggles between `localhost:8000` (development) and a provided Render app (production), controlled via `import.meta.env.MODE` in `apiPaths.js`.
- Token lifecycle: frontend assumes token validity; refresh token flow is not implemented here.
- Error messages are basic; retries/backoff or offline handling are not implemented.

## Potential Improvements / Advanced Features to Mention in Interviews
- Add refresh-token support + secure cookie-based auth to improve security.
- Add robust error boundary and centralized error reporting (Sentry/LogRocket).
- Add unit & integration tests (Jest + React Testing Library) for core flows: Create session, fetch sessions, AI flows.
- Add optimistic UI when adding/removing questions and better loading states.
- Improve AI UX: incremental streaming responses for explanations, progress indicators for AI generation.
- Accessibility improvements: focus management for modals/drawers, keyboard navigation.

## How to Demo (concise steps)
1. Start dev server: `npm run dev`.
2. Create an account (or login if backend seeded).
3. Click "Add New" → fill `role`, `experience`, `topicsToFocus` → Create Session.
4. View generated Q&A in the session page; click "Learn More" to generate AI explanation; click "Load More" to add more AI-generated Q&A.

## Sample Interview Q&A (how you might present this project)
- Q: What problem does this project solve?
  - A: It accelerates interview preparation by combining user inputs (role, experience, topics) with AI to generate targeted Q&A plus explanations, and provides a lightweight workflow for managing sessions.
- Q: How do you handle authentication and API calls?
  - A: Token stored in `localStorage`; `axiosInstance` attaches the `Authorization` header; `UserContext` loads profile on app start.
- Q: What would you improve given more time?
  - A: Add secure token handling with refresh tokens, add tests, stream AI responses, and improve error handling/observability.

---

If you'd like, I can:
- Add this file to the repo (I will create `INTERVIEW_SUMMARY.md`).
- Expand any section into talking points with code snippets or diagrams.
- Produce a 2–3 minute spoken demo script you can rehearse.


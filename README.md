# TaskFlow - MERN Task Manager

## 1. Project Name and Description
TaskFlow is a lightweight full-stack task management app built with the MERN stack that helps users create, prioritize, search, filter, and track tasks.

## 2. Features and Functionality
- Create, edit, and delete tasks (title, description, priority, status, due date)
- One-click status cycling (todo -> in-progress -> done)
- Search by title and filter by status or priority
- Client-side and Mongoose schema validation with clear error handling

## 3. Technologies Used
- Frontend: React 18, Vite
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- Testing: PowerShell Invoke-RestMethod (test-api.ps1)

## 4. Application Architecture
React (Vite :5173) --proxy /api--> Express REST API (:5000) --> Mongoose --> MongoDB Atlas

- server/models/Task.js: Schema and validation rules
- server/routes/tasks.js: CRUD routes, query filters, 400/404 handling
- server/server.js: Express setup, DB connection, global error middleware
- client/src/App.jsx: UI state, form handling, filters, API integration

## 5. Setup and Installation
Run `npm install` in both `server` and `client`. Create `server/.env` with `PORT=5000` and your `MONGO_URI`.

## 6. Instructions to Run
- Terminal 1: `cd server; npm run dev`
- Terminal 2: `cd client; npm run dev`
- Terminal 3: `.\test-api.ps1`
Open http://localhost:5173 in your browser.

## 7. Screenshots / Demo
- [screenshots/app.png]
- [screenshots/api-test.png]

## 7. Screenshots / Demo
- [app.png]

## 8. AI Development Experience (Code0)
I installed the **Code0 VS Code Extension** (`frigga.code0`) and used it alongside VS Code while building and reviewing TaskFlow. It helped me understand the project structure, check edge cases in the REST API and React UI, and debug issues faster. I manually tested every change against MongoDB Atlas and the running frontend before committing.

## 9. Specific Tasks Completed with Code0
1. **Backend API Review (`server/routes/tasks.js`)** — *How Code0 helped:* [what you asked Code0] | *Verified:* Tested CRUD and `400`/`404` responses via `test-api.ps1` | *Outcome:* [final result].
2. **Mongoose Schema & Validation (`server/models/Task.js`)** — *How Code0 helped:* [what you asked Code0] | *Verified:* Sent an empty `{}` POST request and confirmed `400` error returned | *Outcome:* [final result].
3. **Frontend Kanban & List View (`client/src/App.jsx`)** — *How Code0 helped:* [what you asked Code0] | *Verified:* Added, edited, moved, filtered, and deleted tasks in `http://localhost:5173` | *Outcome:* [final result].
4. **Debugging & API Smoke Test (`test-api.ps1`)** — *How Code0 helped:* [what you asked Code0] | *Verified:* Confirmed PowerShell script output against live server | *Outcome:* [final result].

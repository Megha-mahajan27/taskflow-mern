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

## 8. AI Development Experience (Code0)
Replace with a short note on how you used the Code0 VS Code Extension (frigga.code0).

## 9. Specific Tasks Completed with Code0
Replace with 3-5 real tasks where you used Code0:
1. [Task 1] - How Code0 helped | What you verified | Final outcome
2. [Task 2] - How Code0 helped | What you verified | Final outcome
3. [Task 3] - How Code0 helped | What you verified | Final outcome

## Known Limitations
- No user authentication or multi-user workspaces
- Basic inline styling and no pagination for large task lists
- Title search uses regex instead of a MongoDB text index
# Candidate Tracker

Candidate Tracker is a full-stack hiring pipeline application. It lets a user add candidates, view the candidate list, filter by role or status, move candidates through a hiring status flow, and delete candidates.

This project was built for the requested stack:

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: SQLite

## Completed Requirements

| Requirement | Status | Implementation |
| --- | --- | --- |
| Add candidate | Complete | Form supports name, email, phone, role, and status |
| List candidates | Complete | React dashboard displays all candidates from the API |
| Filter by role | Complete | Role filter sends query params to the backend |
| Filter by status | Complete | Status filter sends query params to the backend |
| Update status | Complete | Candidates move through the defined hiring flow |
| Delete candidate | Complete | Delete button removes candidate through the API |
| Backend API | Complete | Express REST API under `/api/candidates` |
| Database | Complete | SQLite database created automatically |

## Status Flow

Candidates follow this hiring pipeline:

```text
new -> vetting -> interview -> offer -> hired
  \        \           \          \
   ---------------------> rejected
```

Allowed status changes:

- `new` can move to `vetting` or `rejected`
- `vetting` can move to `interview` or `rejected`
- `interview` can move to `offer` or `rejected`
- `offer` can move to `hired` or `rejected`
- `hired` and `rejected` are final statuses

## Project Structure

```text
candidate-tracker/
  client/
    src/
      components/
        CandidateForm.jsx
        CandidateList.jsx
        FilterBar.jsx
      App.jsx
      index.css
      main.jsx
    index.html
    package.json
    vite.config.js

  server/
    models/
      candidate.js
    routes/
      candidates.js
    index.js
    package.json

  README.md
  .gitignore
```

## How The App Works

1. The React frontend runs on `http://localhost:3000`.
2. The frontend calls `/api/candidates`.
3. Vite proxies `/api` requests to the Express backend.
4. The Express backend runs on `http://localhost:3001`.
5. The backend reads and writes candidate data in SQLite.
6. SQLite data is stored in `server/data/candidates.sqlite`.

The SQLite database file is created automatically when the backend starts.

## Setup Instructions

### 1. Install backend dependencies

```bash
cd server
npm install
```

### 2. Install frontend dependencies

```bash
cd ../client
npm install
```

### 3. Start the backend

Open one terminal:

```bash
cd server
npm start
```

The backend will run at:

```text
http://localhost:3001
```

### 4. Start the frontend

Open a second terminal:

```bash
cd client
npm run dev
```

The frontend will run at:

```text
http://localhost:3000
```

### 5. Open the app

Visit:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check if the backend is running |
| `GET` | `/api/candidates` | Get all candidates |
| `GET` | `/api/candidates?role=Designer` | Filter candidates by role |
| `GET` | `/api/candidates?status=interview` | Filter candidates by status |
| `GET` | `/api/candidates?role=Designer&status=interview` | Filter by role and status |
| `GET` | `/api/candidates/:id` | Get one candidate |
| `POST` | `/api/candidates` | Add a candidate |
| `PUT` | `/api/candidates/:id` | Update a candidate or candidate status |
| `DELETE` | `/api/candidates/:id` | Delete a candidate |

## Example Candidate Payload

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "9876543210",
  "role": "Designer",
  "status": "new"
}
```

## Example Status Update Payload

```json
{
  "status": "vetting"
}
```

## Database

The project uses SQLite, so no separate database server is required.

Default database location:

```text
server/data/candidates.sqlite
```

To use a different database file, set `SQLITE_PATH` before starting the backend.

Example:

```bash
SQLITE_PATH=./data/custom.sqlite npm start
```

## Validation

The backend validates:

- `name` is required
- `email` is required
- `role` is required
- `status` must be one of `new`, `vetting`, `interview`, `offer`, `hired`, or `rejected`
- invalid status jumps are rejected

## Verification Done

The project was checked with:

```bash
cd client
npm run build
```

The backend API was smoke tested for:

- health check
- create candidate
- filter candidate
- update status
- fetch candidate
- delete candidate

Both frontend and backend dependency audits were also checked and reported zero vulnerabilities.

## Notes For Interviewer

This project is intentionally small and focused on the requested CRUD workflow. The backend owns validation and status transition rules, while the frontend provides a simple dashboard experience for managing candidates.

GitHub push is not included in this local project state because Git/GitHub CLI was not available in the development environment. The project files are ready to commit and push later.

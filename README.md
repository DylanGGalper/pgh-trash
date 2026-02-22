# Pittsburgh Trash & Recycling Schedule

A mobile-friendly web app that lets Pittsburgh residents look up their trash and recycling pickup day by address.

**Data source:** [PGH.ST](https://pgh.st) — backed by Pittsburgh Dept. of Public Works open data.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later

## Setup

```bash
# 1. Install root dependencies (concurrently)
cd pgh-trash
npm install

# 2. Install server dependencies
cd server && npm install && cd ..

# 3. Install client dependencies
cd client && npm install && cd ..
```

## Development

```bash
# From the project root — starts both server (port 3001) and client (port 5173)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Production Build

```bash
# Build the React frontend
npm run build

# Start the Express server (serves the built frontend + API)
npm start
```

Open [http://localhost:3001](http://localhost:3001).

---

## Project Structure

```
pgh-trash/
├── client/          # React + Vite frontend (Tailwind CSS)
│   └── src/
│       ├── App.jsx
│       ├── components/
│       │   ├── AddressSearch.jsx
│       │   ├── ScheduleCard.jsx
│       │   └── ErrorMessage.jsx
│       └── hooks/
│           └── useSchedule.js
├── server/          # Node.js + Express backend
│   ├── index.js
│   └── routes/
│       └── schedule.js   # Proxies requests to pgh.st API
└── package.json
```

## Notes

- Coverage is **Pittsburgh city limits, residential addresses only**.
  Large apartment buildings and businesses use private haulers and are not covered.
- Recycling is collected **bi-weekly** on the same day as trash.
  The API does not indicate which specific week your recycling falls on;
  check the [city's recycling calendar](https://www.pittsburghpa.gov/Resident-Services/Trash-Recycling) for details.
- Holiday schedule changes are announced at the
  [Pittsburgh Dept. of Public Works](https://www.pittsburghpa.gov/Resident-Services/Trash-Recycling).

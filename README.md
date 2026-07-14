# DayFlow

A personal daily planner that combines a schedule tracker, a to-do list, and daily notes — built around one idea: design your ideal day once, then just check boxes to stay on track.

![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

---

## ✨ What it does

Most to-do apps make you rebuild your day from scratch every morning. DayFlow flips that: you define your schedule **once** as a reusable template, and every day auto-generates a checkable tracker from it — so staying consistent takes seconds, not planning.

- 🗓️ **Schedule Maker** — build your ideal daily timetable as time blocks (e.g. `6:00–7:00 AM · Workout`), tag them by category, and save multiple templates for weekdays vs. weekends
- ✅ **Schedule Tracker** — each day auto-populates from your active template into a checkbox table, with a live completion summary and missed-block highlighting
- 📝 **Daily Notes** — a freeform notes space attached to each specific date, autosaved as you type
- 📋 **To-Do List** — a separate running list for one-off tasks that aren't tied to a specific time
- 📆 **Day Navigation** — jump between any past or future day via arrows or a mini calendar, with completion-rate indicators per day
- 🔥 **Streaks & Stats** — track completion trends over time and keep a streak going

## 🎨 Design

Dark-themed, minimal, distraction-free — built to feel like a calm daily ritual rather than another cluttered productivity app. Custom-styled checkboxes, smooth transitions, and a single accent color used sparingly for progress and active states.

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Linting | Oxlint |
| Persistence | Browser Local Storage (no backend required) |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm (or your package manager of choice)

### Installation

```bash
# Clone the repository
git clone https://github.com/Sharmavatsal/DayFlow.git
cd DayFlow

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at `http://localhost:5173` (default Vite port).

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## 📁 Project Structure

```
DayFlow/
├── src/
│   ├── components/       # UI components (TrackerTable, ScheduleMaker, TodoList, Notes, Calendar)
│   ├── hooks/             # Custom hooks (local storage sync, date logic)
│   ├── types/              # TypeScript types/interfaces
│   ├── utils/              # Helper functions (schedule generation, date formatting)
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
└── package.json
```

## 🗂️ Data Model

DayFlow stores everything locally in the browser — no account, no server, no data leaving your device.

- **`templates`** — saved schedule templates, each containing an array of time blocks
- **`dayAssignments`** — which template applies to which day of the week
- **`dailyLogs`** — per-date record of checkbox states, one-off tasks, and notes
- **`todos`** — standalone to-do items with optional due date and priority

## 🗺️ Roadmap

- [ ] Export/import data as JSON (backup & restore)
- [ ] Weekly/monthly analytics view
- [ ] Optional cloud sync
- [ ] Keyboard shortcuts for quick task entry

## 📄 License

This is a personal project — feel free to fork it and adapt it for your own use.

---

<div align="center">

Built by [Vatsal Sharma](https://github.com/Sharmavatsal)

</div>

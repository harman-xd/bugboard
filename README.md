[README.md](https://github.com/user-attachments/files/35530442/README.md)
# BugBoard

BugBoard is a clean, responsive issue and bug tracking web application built with React and TypeScript. It helps users log bugs, organize them by status, priority, and category, track overall progress from a live dashboard, and persist all data locally in the browser.

## Features

- Create, view, edit, and delete issues (full CRUD workflow)
- Change issue status directly from the issue details page (`Open`, `In Progress`, `Resolved`)
- Case-insensitive search across issue titles and descriptions
- Combined filtering by status, priority, and category
- Sorting by newest, oldest, highest priority, lowest priority, and alphabetical order
- Live dashboard with dynamically calculated statistics, recent issues, and visual status summary bars
- Form validation with clear inline error feedback
- Reusable confirmation dialog for destructive actions and auto-dismissing toast notifications
- Safe `localStorage` persistence with automatic fallback if stored data is corrupted
- React Error Boundary for graceful crash recovery
- Responsive layout designed for desktop, tablet, and mobile screens

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- CSS
- Browser `localStorage`

## Running Locally

1. Clone the repository and move into the project folder:

   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/bugboard.git
   cd bugboard

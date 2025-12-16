# Notes App - Full Stack Challenge

![NodeJS](https://img.shields.io/badge/Node.js-18.17%2B-green)![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)![NestJS](https://img.shields.io/badge/Backend-NestJS-red)![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-cyan)![Tailwind](https://img.shields.io/badge/Style-Tailwind%20CSS-38bdf8)

A robust, modern **Single Page Application (SPA)** for managing notes and categories. This project demonstrates **Clean Architecture**, scalability, and strict typing using **NestJS** for the backend and **React** for the frontend.

## Key Features

* **Modern UI/UX:** Dark Mode interface with Amber accents, glassmorphism effects, and smooth transitions.
* **Reactive State:** Powered by **TanStack Query** for instant UI updates and server-state synchronization.
* **Robust Backend:** Layered architecture (Controller-Service-Repository) with strict DTO validation.
* **Categorization:** Many-to-Many relationships allowing notes to have multiple tags/categories.
* **Responsive:** Fully adaptive layout with a masonry-style grid and sidebar.

---

## Quick Start (One Command Setup)

To spin up the entire application (Backend + Frontend) with a single command, run the included script from the root directory:

```bash
chmod +x start.sh
./start.sh
```

> **Windows Users:** If you are using PowerShell or CMD, please use **Git Bash** to run the script, or follow the [Manual Installation](https://www.google.com/search?q=%23-manual-installation-fallback) steps.

**What does this script do?**

1. Installs dependencies for both Backend and Frontend.
2. Initializes the SQLite database automatically.
3. Waits for the Backend to be fully ready.
4. Starts the **NestJS Backend API** on port `3001`.
5. Starts the **React Frontend** on port `5173`.

## Tech Stack & Architecture

### Backend (NestJS)

* **Framework:** NestJS (Node.js) - Enforces modular architecture and Dependency Injection.
* **Database:** SQLite - Local relational database (zero-configuration).
* **ORM:** TypeORM - Data Access Layer with strictly typed entities and `CASCADE` deletion for integrity.
* **Validation:** `class-validator` & `class-transformer` for strict DTO validation (Whitelisting enabled).
* **Docs:** Swagger / OpenAPI.

**Architectural Decisions (Layered Pattern):**
The backend follows a strict Separation of Concerns (SoC):

1. **Controllers:** Handle HTTP requests and DTO validation. Logic is forbidden here.
2. **Services:** Contain pure business logic.
3. **Repositories:** Abstract database access, isolating the domain from the persistence layer.

### Frontend (React)

* **Core:** React + Vite + TypeScript.
* **State Management:** **TanStack Query (React Query)** for server state management, caching, and optimistic updates.
* **Forms:** **React Hook Form** for efficient, uncontrolled form validation.
* **Styling:** **Tailwind CSS** + `clsx` for conditional classes.
* **Animations:** Tailwind Animations & AutoAnimate for layout shifts.

## Prerequisites

Ensure your environment meets the following requirements:

* **Node.js:** v18.17.0 or higher (LTS recommended).
* **NPM:** v9.6.0 or higher.
* **Git:** Latest version.
* **OS:** Linux, macOS, or Windows (WSL2/Git Bash recommended).

## API Documentation

Once the backend is running, access the interactive API documentation (Swagger UI) to test endpoints manually:

* **URL:** `http://localhost:3001/api/docs`

**Implemented Endpoints:**

* `GET /notes`: List notes (supports filtering by `archived` status and `categoryIds`).
* `POST /notes`: Create a new note.
* `PATCH /notes/:id`: Update a note.
* `DELETE /notes/:id`: Delete a note.
* `PATCH /notes/:id/archive`: Archive a note.
* `PATCH /notes/:id/unarchive`: Restore a note.
* `GET /categories`: List all categories.
* `POST /categories`: Create a category.
* `DELETE /categories/:id`: Delete a category (Updates associated notes automatically).

## Features Checklist

### Phase 1: Core Note Management

* [X] **CRUD Operations:** Create, edit, and delete notes.
* [X] **Archiving:** Specific endpoints to Archive and Unarchive notes.
* [X] **Listing:** Separate views for active vs. archived notes.

### Phase 2: Categories & Advanced Filtering

* [X] **Tag Management:** Create and delete categories via Sidebar.
* [X] **Tagging:** Add multiple categories to a note via "Chips" UI in the modal.
* [X] **Advanced Filtering:** Filter notes by `Archived Status` AND `Category` simultaneously.
* [X] **Data Integrity:** Deleting a category automatically removes the association from notes without deleting the notes themselves.

## Configuration Details

* **Port:** API runs on port  **3001** .
* **Global Prefix:** All API endpoints are prefixed with `/api`.
* **Database:** `backend/database/note_db.sqlite`.
* **Authentication:** Open access (No login required for this demo).

## Manual Installation (Fallback)

If `start.sh` fails, run the projects independently in two terminals:

**Terminal 1 (Backend):**

cd backend
npm install
npm run start:dev

**Terminal 2 (Frontend):**

cd frontend
npm install
npm run dev


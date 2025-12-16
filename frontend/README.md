# Notes App - Frontend

This directory contains the **Single Page Application (SPA)** client for the Notes App, built with **React**, **TypeScript**, and **Vite**.

## Tech Stack & Libraries

We chose a robust stack focused on performance, developer experience, and type safety:

* **Core:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/).
* **Server State Management:** [TanStack Query (React Query)](https://tanstack.com/query/latest)

  * Used for caching, background refetching, and synchronizing server state with the UI.
  * Eliminates the need for global state (Redux/Zustand) for async data.
* **Form Management:** [React Hook Form](https://react-hook-form.com/)

  * Uncontrolled components for better performance (less re-renders).
  * Easy integration with backend validation.
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)

  * Utility-first approach for rapid UI development.
  * **clsx**: For constructing conditional class strings dynamically.
* **Animations:**

  * **@formkit/auto-animate**: Zero-config animation for list reordering and layout shifts.
  * **@midudev/tailwind-animations**: CSS-based entry animations (fade-ins, slides).

---

## Project Structure

The project follows a **Feature-based Architecture**. Instead of grouping by technical type (components, hooks, services), we group by **Business Domain** (Features).

```text
src/
├── api/                # Axios instance & interceptors
├── components/         # Shared / Generic UI components
│   └── ui/             # Modals
├── feat/               # DOMAIN LOGIC (The core)
│   ├── notes/          # Everything related to Notes
│   │   ├── components/ # NoteCard, NoteLayout, NoteForm, NoteNavbar
│   │   └── hooks/      # useNotes (React Query hooks)
│   └── categories/     # Everything related to Categories
│       ├── components/ # Sidebar
│       └── hooks/      # useCategories
├── interfaces/         # TypeScript shared interfaces (DTOs)
├── utils/              # Utils
└── App.tsx             # Main Layout
```


### Why this structure?

It makes the application easier to scale. If we delete the `notes` folder, we delete 100% of the notes logic without leaving "orphan" code in a generic `components` folder.

## Setup & Running

1. **Install Dependencies:**

   ```
   npm install
   ```
2. **Start Development Server:**

   ```
   npm run dev
   ```
3. **Access the App:**
   Open `http://localhost:5173` in your browser.

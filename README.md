# TaskFlow – To-Do List

A modern, responsive to-do list built with **Next.js (App Router)**, **TypeScript** and **React**. Tasks are stored in the browser's **Local Storage**, so there's no backend or database.

## Features

- Add tasks with the button or the **Enter** key. Empty and whitespace-only tasks are rejected. Each task gets a unique ID and a creation timestamp.
- Mark tasks completed or pending with a checkbox. Completed tasks are shown with a strikethrough.
- Delete a task after confirming in an accessible dialog. Cancel, Esc and clicking the backdrop all keep the task.
- Local Storage persistence: every change saves automatically and is restored on refresh or reopen. Changes sync across open tabs.
- Stats cards (Total / Pending / Completed) and a progress bar.
- Filters: All / Active / Completed, with counts.
- **Clear Completed**, with confirmation.
- A friendly message for each empty state.
- The current date, a greeting and each task's creation and completion time.
- Responsive layout for desktop, tablet and mobile, with reduced-motion support.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Project structure

```
app/
  layout.tsx        Root layout, font, metadata
  page.tsx          Renders <TodoApp />
  globals.css       Design tokens + all styles
components/
  TodoApp.tsx       Main client component (state, filters, confirm flow)
  Header.tsx        App name, current date, welcome message
  StatsCards.tsx    Total / Pending / Completed + progress bar
  TaskInput.tsx     Add-task form with validation
  FilterTabs.tsx    All / Active / Completed + Clear Completed
  TaskList.tsx      List, loading skeleton, empty state
  TaskItem.tsx      Checkbox, title, timestamps, delete button
  EmptyState.tsx    Friendly empty messages
  ConfirmDialog.tsx Native <dialog> confirmation modal
  Footer.tsx        Motivational message
  Icons.tsx         Inline SVG icons (no icon dependency)
lib/
  types.ts          Task interfaces
  taskStore.ts      Local Storage-backed store + actions
  useTasks.ts       useSyncExternalStore hooks
  format.ts         Date/time formatting helpers
```

## How hydration errors are avoided

Local Storage only exists in the browser. The store is read with `useSyncExternalStore`:

- On the server, and during hydration, the snapshot is "not loaded yet", so the server and the first client render produce the same HTML: skeleton placeholders.
- React then re-renders straight away with the saved tasks.

The date and greeting use the same pattern, because they depend on the user's clock and locale.

## Error handling

- Saved data that is damaged or unreadable is detected. The unreadable data is backed up to `todo-app:tasks:corrupt-backup`, and a dismissible message is shown.
- The app shows a message if Local Storage is unavailable (e.g. blocked) or full.

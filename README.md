# Wall Calendar Planner

Interactive wall-style calendar and planner built with Next.js, React, Tailwind CSS, and Framer Motion.

## Highlights

- Frame-sequence animated background using extracted `wall frame` images (no video tag)
- Month-specific animated hero mood in the calendar header
- Range selection and persistent range notes
- Event/task planning with:
  - Assignee
  - Status
  - Priority
  - Recurrence (daily/weekly/monthly/yearly)
  - Reminder offsets
  - All-day or time-based scheduling
  - Edit and delete
- Agenda view for current selection and upcoming reminders panel
- Local persistence via browser `localStorage`

## Project Structure

```text
src/
  app/
  features/
    calendar/
      components/
      hooks/
      services/
      utils/
      constants.ts
      types.ts
  shared/
    components/
    hooks/
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - start dev server
- `npm run lint` - run ESLint
- `npm run build` - production build

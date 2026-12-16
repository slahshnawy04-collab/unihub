# UniHub – University Student Hub

A modern, professional frontend web application for university students,
built with **HTML5, CSS3 and Vanilla JavaScript only** — no frameworks,
no backend.

## How to run

Just open **`index.html`** in any modern browser. That's it.

Optionally, serve it locally:

```bash
npx serve .
# or
python -m http.server 8000
```

## Features

- **Dashboard** — personalised welcome, live statistics, recent activity,
  upcoming events and quick-access cards.
- **Study Groups** — browse, search and filter by subject; create, edit and
  delete your own groups; join/leave any group.
- **Study Resources** — shared notes, slides, summaries and past exams with
  categories; add/edit/delete your own resources; search and filter.
- **Lost & Found** — report lost or found items with location and date;
  search, filter by type, and mark reports resolved.
- **University Events** — upcoming events with date, time, location and
  seats; create/edit/delete your own; register and cancel registration.
- **Student Profile** — avatar (initials), university, faculty, department,
  academic year and contact info, all editable.
- **Global search** in the top bar (press Enter), notifications, toast
  confirmations, form validation and delete confirmations.
- **LocalStorage persistence** — every change survives a page refresh.
  Use “Reset demo data” in the sidebar to restore the sample data.

## Project structure

```
unihub/
├── index.html   # Page structure: sidebar, topbar and all six sections
├── style.css    # Design system, layout, animations, responsive rules
├── script.js    # State, LocalStorage, rendering, CRUD, search/filter
└── README.md
```

## Design

Premium SaaS dashboard look: dark navy sidebar, white cards, purple/blue
gradient accents, rounded corners, subtle shadows, smooth hover/animation
effects, and a fully responsive layout for desktop, tablet and mobile
(the sidebar collapses into a slide-in menu on small screens).

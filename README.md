# Brainrot Personal Portfolio

A personal portfolio with an Instagram Reels–style layout: vertical scroll, full-height cards, and snap scrolling. Built with Ruby on Rails, Inertia.js, and React.

## Stack

- **Backend:** Ruby on Rails 8
- **Frontend:** React 19, Inertia.js, TypeScript, Tailwind CSS
- **Assets:** Vite

## How to run

**Requirements:** Ruby (see `.ruby-version` if present), Node.js, npm.

```bash
# Install Ruby dependencies
bundle install

# Install Node dependencies
npm install

# Run the app (Rails server + Tailwind watch + Vite dev server)
bin/dev
```

Then open [http://localhost:3000](http://localhost:3000). Root path renders the home page with the Reels-style feed.

## Directory structure

```
arthurfaria.com/
├── app/
│   ├── controllers/          # Rails controllers (home, inertia_example, etc.)
│   ├── frontend/             # React/Inertia frontend
│   │   ├── components/       # Reusable UI components
│   │   │   └── reels/        # ReelCard, ReelTemplateLayout
│   │   ├── entrypoints/      # Vite entry points (inertia.tsx, application.css)
│   │   ├── pages/            # Inertia page components (one per route)
│   │   │   ├── home/
│   │   │   └── inertia_example/
│   │   └── types/            # TypeScript types and globals
│   ├── views/
│   │   └── layouts/         # HTML layout (application.html.erb)
│   ├── helpers/
│   ├── models/
│   ├── mailers/
│   ├── jobs/
│   └── assets/               # Tailwind build output, stylesheets
├── config/                   # Rails config (routes, etc.)
├── db/                       # Schema and migrations
├── bin/
│   └── dev                  # Starts Rails + Tailwind + Vite (via Procfile.dev)
├── Procfile.dev              # web, css, vite processes
├── Gemfile
├── package.json
└── vite.config.ts
```

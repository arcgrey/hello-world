# Hello World

A simple full-stack web app built with React, Express, Vite and TypeScript. The frontend fetches a greeting from the backend API and displays it on screen.

## Tech Stack

- **React** for the frontend UI
- **Express** for the backend API
- **Vite** for frontend bundling and hot reload during development
- **TypeScript** for type safety across both frontend and backend

## Project Structure

```
hello-world/
├── client/                  Frontend (React + Vite)
│   ├── vite.config.js       Vite configuration: sets up the React plugin,
│                            dev server port, and proxy so /api requests
│                            get forwarded to Express during development
│   ├── index.html           The single HTML page React mounts into.
│                            Contains a <div id="root"> and a script tag
│                            pointing to main.tsx
│   └── src/
│       ├── main.tsx         React entry point. Finds the root div and
│                            renders the App component into it
│       └── App.tsx          Top-level React component. Fetches the
│                            greeting from /api/hello and displays it
│
├── server/                  Backend (Express)
│   ├── app.ts               Express entry point. Creates the server,
│                            registers API routes, serves the compiled
│                            frontend in production, and listens on
│                            port 3000
│   └── routes/
│       └── index.ts         API route definitions. Currently has one
│                            endpoint: GET /api/hello returns a JSON
│                            greeting. Add more routes here as the
│                            app grows
│
├── package.json             Project manifest. Lists dependencies,
│                            devDependencies, and npm scripts
├── package-lock.json        Locks every dependency to an exact version
│                            so all installs are identical. Managed by
│                            npm, never edited by hand
├── tsconfig.json            TypeScript compiler configuration. Sets
│                            JSX mode for React, strict type checking,
│                            and which folders to include
├── .gitignore               Tells git to ignore node_modules (installed
│                            packages) and dist (compiled frontend output)
└── README.md                This file
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher)

### Install

```bash
git clone https://github.com/arcgrey/hello-world.git
cd hello-world
npm install
```

### Run in Development

You need two terminals:

```bash
# Terminal 1: start the React frontend (port 5173)
npm run dev:client

# Terminal 2: start the Express backend (port 3000)
npm run dev:server
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
npm start
```

This compiles the React frontend into static files, then Express serves everything on port 3000.

## API

| Method | Endpoint     | Response                        |
|--------|--------------|---------------------------------|
| GET    | `/api/hello` | `{ "message": "Hello World!" }` |

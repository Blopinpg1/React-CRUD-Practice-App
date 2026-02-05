# React CRUD Practice App

A small Vite + React app demonstrating CRUD operations using `axios`, shared state via React Context, and client routing with React Router. Styled with Tailwind CSS and scaffolded with Vite for fast local development.

**Project**

- **Description**: Minimal practice project implementing Create / Read / Update / Delete flows and routing.

**Features**

- **CRUD**: Create, view, edit, and delete items.
- **Routing**: Client-side routes for list, details, create, and edit views.
- **State**: Global state using React Context.
- **HTTP**: `axios` for API requests (see `src/utils/axios.jsx`).
- **Styling**: Tailwind CSS utilities.

**Tech Stack**

- **Framework**: React + Vite
- **HTTP client**: axios
- **Styling**: Tailwind CSS

**Quick Start**
Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Build for production and preview the build:

```bash
npm run build
npm run preview
```

Lint (project includes ESLint configuration):

```bash
npm run lint
```

**Scripts**

- `npm run dev`: Start Vite dev server
- `npm run build`: Build production assets
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

**Project Structure (key files)**

- [src/main.jsx](src/main.jsx) — app entry and router mount
- [src/App.jsx](src/App.jsx) — root component
- [src/index.css](src/index.css) — global styles (Tailwind)
- [src/Components/Home.jsx](src/Components/Home.jsx) — list view
- [src/Components/Create.jsx](src/Components/Create.jsx) — create item form
- [src/Components/Edit.jsx](src/Components/Edit.jsx) — edit item form
- [src/Components/Details.jsx](src/Components/Details.jsx) — item details view
- [src/Components/Nav.jsx](src/Components/Nav.jsx) — navigation
- [src/Components/Loading.jsx](src/Components/Loading.jsx) — loading state
- [src/utils/axios.jsx](src/utils/axios.jsx) — configured axios instance
- [src/utils/Context.jsx](src/utils/Context.jsx) — global context provider
- [src/utils/Routing.jsx](src/utils/Routing.jsx) — app routes
- [tailwind.config.js](tailwind.config.js) — Tailwind config
- [vite.config.js](vite.config.js) — Vite config
- [package.json](package.json) — project metadata & scripts

**Usage notes**

- Replace the API base URL in [src/utils/axios.jsx](src/utils/axios.jsx) with your backend endpoint.
- The app is intended as a learning project; error handling is minimal but easy to extend.

**Contributing**

- Feel free to open issues or PRs. Keep changes focused and add short descriptions to PRs.

**License**

- MIT-style (add LICENSE file if you want an explicit license)

---

If you want, I can also:

- Add a short `LICENSE` file
- Add a `CONTRIBUTING.md` or issue/PR templates
- Update `package.json` `repository` field and add a recommended repo name

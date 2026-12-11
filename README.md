# 🧱 Dev Stack Builder

A responsive React application for exploring development technologies and building a personal technology stack.

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React-Toastify
- JSON data

## Features

- Browse a catalog of frontend, backend, database, language, styling, DevOps, and developer tools.
- View each technology's description, category, difficulty, and rating.
- Add technologies to a personal stack with duplicate prevention.
- Remove an individual technology or clear the entire stack.
- See toast notifications for stack actions.
- Load technology information from `public/data.json`.
- Responsive navigation and layout for desktop and mobile.
- Loading and error states while technology data is retrieved.

## Run locally

Make sure Node.js and npm are installed.

```bash
npm install
npm run dev
```

Vite prints a local development URL in the terminal.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
devstack-builder/
├── public/
│   ├── banner.svg
│   ├── data.json
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── StackPanel.tsx
│   │   └── TechnologyCard.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## React concepts

**1. What is JSX, and why is it used in React?**

JSX is HTML-like syntax inside JavaScript. It makes it easy to describe what the UI should look like next to its logic.

**2. What is the difference between props and state?**

Props are passed in from a parent and are read-only. State belongs to a component and can change, which re-renders it.

**3. What does `useState` do, and where did you use it?**

It stores a value that can change between renders. I used it for the technology list, the selected stack, loading, error and the mobile menu.

**4. What does `useEffect` do, and why did you need it to load the JSON?**

It runs code after rendering. Fetching in an effect with an empty dependency array loads the data when the app mounts instead of on every render.

**5. Why does every item in a `.map()` list need a unique `key`?**

Keys let React tell items apart, so it updates the correct one when the list changes.

**6. What is conditional rendering? Show one place you used it.**

Showing UI based on a condition. In `StackPanel`, an empty message appears when `items.length === 0`, otherwise the list appears.

**7. How do you pass data from parent to child, and send something back?**

The parent passes props. It can also pass a function, such as `onAdd`, which the child calls to send data back.

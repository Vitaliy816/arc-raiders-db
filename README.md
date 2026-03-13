# ARC Raiders DB

A community-built game database for **ARC Raiders** — browse items, quests, ARCs, and trader inventories.

## Live Demo

Deployed via Vercel — link coming soon.

## Features

- **Item Database** — Search and filter all in-game items by name, type, and rarity. View detailed stats, crafting info, and more.
- **Quest Database** — Browse all quests by trader. Each quest page shows objectives, required hand-in items, and rewards.
- **ARC Database** — View all ARC enemies/activities and their associated loot.
- **Trader Inventories** — See what each trader sells and at what price.

## APIs Used

This app uses the community-maintained [MetaForge ARC Raiders API](https://metaforge.app/arc-raiders/api):

| Endpoint                       | Used For                     |
| ------------------------------ | ---------------------------- |
| `GET /api/arc-raiders/items`   | Item browser & detail pages  |
| `GET /api/arc-raiders/quests`  | Quest browser & detail pages |
| `GET /api/arc-raiders/arcs`    | ARCs browser                 |
| `GET /api/arc-raiders/traders` | Trader inventory page        |

> Data is community-maintained by MetaForge and is not provided by Embark Studios.

## Tech Stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/) for client-side routing
- CSS Modules for scoped styles
- No external UI library — all components built from scratch

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Attribution

Game data provided by [MetaForge](https://metaforge.app/arc-raiders). Please support their work!

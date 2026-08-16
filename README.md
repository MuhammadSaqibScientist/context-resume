# Context Resume Engine

A local-first desktop application built with **Tauri**, **React**, and **TypeScript** for managing a master resume database, dynamically filtering content by taxonomy tags, and rendering context-tailored CVs.

---

## Features

- **Master Inventory Studio:**
  - Full CRUD management for Personal Info, Profile Photos, Work Experience, Projects, Education, Certifications, and Skills.
  - Bullet-point customization and custom tech stack tag management.
- **Taxonomy Tag Matrix:**
  - Global tag system (`#php`, `#laravel`, `#react`, `#linux`, `#c`, `#systems`, `#security`, etc.).
  - Interactive tag-filtering matrix to assemble context-specific resumes on demand.
- **Dynamic Template Engine:**
  - Clean modern multi-column CV layout with custom left-sidebar profile cards, skill ratings, and header banners.
- **Local-First Persistence:**
  - Zero-server dependency; saves inventory data directly to `localStorage` with JSON export/import support.

---

## Tech Stack

- **Framework:** [Tauri](https://tauri.app/) + [Vite](https://vitejs.dev/)
- **Frontend:** React 18, TypeScript
- **Styling:** CSS-in-JS / Inline Styles (Dark Studio UI + Print CSS)

---

## Project Setup & Usage

### 1. Install Dependencies

```bash
npm install
```

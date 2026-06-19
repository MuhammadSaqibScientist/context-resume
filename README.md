# TagCV 📄⚡

A minimalist, local-first, relational resume generator built with vanilla HTML, CSS, JavaScript, and SQLite via WebAssembly. 

## 🚀 The Core Idea
As developers, we often have diverse skill sets (e.g., AI/ML, Web Development, Systems Architecture) that cannot—and shouldn't—be crammed into a single, generic CV. 

**TagCV** solves this by treating your professional experience as a relational database. You input your experiences, skills, and projects once, and assign them relevant tags (like `#AI`, `#Frontend`, `#DevOps`). When preparing a job application, you simply select the target tags, and the app instantly compiles a highly tailored, print-ready resume using custom print-CSS.

## 🛠️ Tech Stack & Architecture
This project is built explicitly without modern framework bloat to emphasize core web technologies, speed, and local data ownership.

* **Frontend:** Semantic HTML5, Vanilla JavaScript (ES6+), and Native DOM API.
* **Styling:** Modern CSS3 featuring `@media print` configurations for perfect PDF exports straight from the browser's print dialog.
* **Database Engine:** SQLite compiled to WebAssembly (`sql.js`), running entirely client-side in browser memory.
* **Storage Model:** Local file architecture. The app reads and exports standard `.sqlite` binary files directly from your local filesystem. No external backend servers, cloud databases, or tracking.

## 📁 Project Structure
```text
├── index.html        # The single-page application gateway & DOM structure
├── style.css         # UI layout and pristine print-media definitions
├── app.js            # SQLite initialization, query logic, and state management
└── README.md         # Project documentation

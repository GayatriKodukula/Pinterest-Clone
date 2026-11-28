# 📌 Pinterest Clone (Web UI)

<p align="center">
  <img src="https://img.shields.io/badge/Status-Educational_Clone-e60023?style=for-the-badge&logo=pinterest&logoColor=white" alt="Clone Status" />
  <img src="https://img.shields.io/badge/Dependencies-Zero-success?style=for-the-badge" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Stack-HTML5_|_CSS3_|_Vanilla_JS-blue?style=for-the-badge" alt="Tech Stack" />
</p>

<p align="center">
  A lightweight, pixel-perfect, semi-dynamic web frontend recreation of <b>Pinterest</b>. Features Pinterest's signature masonry grid, interactive image likes, category filtering, instant live search, and seamless dark/light theme switching — built entirely with <b>Vanilla Web Technologies</b> and zero external dependencies.
</p>

---

> [!WARNING]
> ### ⚠️ Educational Disclaimer
> **This repository is an independent educational clone and is NOT an original project.**  
> It was developed strictly for learning, design exploration, and educational demonstration purposes. This project is **not affiliated with, associated with, authorized by, endorsed by, or in any way officially connected with Pinterest, Inc.** All trademarks, logos, and brand names are the property of their respective owners.

---

## ✨ Features

- **📌 Signature Masonry Layout**: Native multi-column CSS grid with fluid staggered card heights (5 columns on wide monitors scaling smoothly to 2 columns on mobile devices).
- **❤️ Interactive Liking & Saving**: Toggle heart reactions with micro-bounce animations and real-time like counters. Persists across browser reloads via `localStorage`.
- **🌓 Dark & Light Theme Modes**: Instant theme toggle with smooth color transitions, respecting OS-level `prefers-color-scheme` and storing user preferences.
- **🏷️ Real-Time Category Filtering**: One-click horizontal pill filters covering *Flowers, Animals, Furniture, Buildings, Food, Places, Art,* and *Nature*.
- **🔍 Instant Visual Search**: Real-time multi-attribute search filtering pins by title, description, category, and hashtags.
- **🖼️ Native `<dialog>` Pin Modal**: High-res pin detail inspection, tags, creator profile, comments preview, and **light-dismiss** (click outside backdrop to close).
- **⚡ Zero Build Tools & Zero Dependencies**: No Node modules, no Webpack/Vite bundlers, and no UI frameworks required. Pure browser-native HTML5, CSS3, and ES6 JavaScript.

---

## 🛠️ Built With

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Markup** | HTML5 | Semantic elements (`<main>`, `<article>`, `<nav>`, `<header>`) & native `<dialog>` |
| **Styling** | CSS3 | CSS Variables, Multi-column layout (`column-count`), `backdrop-filter`, `@keyframes` |
| **Interactivity** | Vanilla JS (ES6+) | Event delegation, `Set` data structure for $O(1)$ like lookup, Web Storage API |
| **Storage** | LocalStorage API | Client-side persistence for theme state and liked pins |
| **Icons & Media** | Inline SVGs & Unsplash | Scalable vector graphics (zero CDN lag) + dynamic high-resolution photography |

---

## 📂 Project Structure

```text
pinterest-clone/
├── index.html       # Semantic HTML5 layout, navigation, and modal structure
├── style.css        # Responsive masonry grid, CSS custom tokens, dark/light themes
├── app.js           # Core dataset, filtering, search logic, like state, and modal handlers
└── README.md        # Documentation and clone disclaimer
```

---

## 🚀 Getting Started

No build step or package installation is needed. You can run this project locally in seconds using any of the methods below:

### Method 1: Local HTTP Server (Python) — Recommended

```bash
# 1. Navigate to the project directory
cd pinterest-clone

# 2. Start a local server
python -m http.server 8000
```

Open your browser and navigate to: **`http://localhost:8000`**  
*(Press `Ctrl + C` in your terminal to stop).*

---

### Method 2: Launch Directly via Terminal (No Server)

**PowerShell (Windows):**
```powershell
Start-Process "index.html"
```

**Command Prompt (Windows):**
```cmd
start "" index.html
```

**macOS / Linux:**
```bash
open index.html        # macOS
xdg-open index.html    # Linux
```

---

### Method 3: Using Node.js

```bash
npx serve .
```

---

## 🧭 Keyboard & Interaction Shortcuts

- <kbd>Esc</kbd> — Dismiss open Pin detail modal
- <kbd>Click Outside</kbd> — Light-dismiss modal backdrop
- <kbd>Double Click</kbd> / <kbd>Heart Icon</kbd> — Toggle like reaction on any pin

---

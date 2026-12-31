# 📝 TaskForge

A to-do app to add, pin and filter tasks, saved in your browser and usable offline.

> 🔗 Live Demo: [TaskForge Live](https://sushantshinde7.github.io/modular-todo-js/)

> 📦 Repository link: [modular-todo-js](https://github.com/sushantshinde7/modular-todo-js)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=flat)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=flat)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black&style=flat)
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?logo=pwa&logoColor=white&style=flat)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat)

Built with vanilla JavaScript (ES Modules), HTML and CSS. No framework and no build step.

## 🎥 Preview

![TaskForge Demo](./assets/Todo-app-Demo.gif)

## 📌 Features

### Core Features

| Feature | Description |
|--------|-------------|
| ✅ Add, edit, delete, pin | Full task control with smooth interactions |
| 📌 Smart Pin Sorting | Pinned tasks stay on top while preserving order |
| 🔍 Task Filters | View All, Completed, Pending, or Pinned tasks |
| 🔢 Auto Numbering | Tasks are numbered in the order shown |
| 📊 Live Task Counts | Real-time counts across all filters |
| ✏️ Inline Editing | Enter or click away to save, Escape to cancel |
| ⌨️ Keyboard-First Input | Input is focused on load and Enter adds a task |
| 💾 LocalStorage | Tasks and preferences persist locally |
| 📱 PWA Support | Installable, and works offline after the first visit |
| ⚡ Offline Alert | Dismissible offline banner on network loss |
| 🔄 App Update Banner | Prompts a refresh when a new service worker is installed |

### UX, Interactions & Visual Feedback

| Feature | Description |
|--------|-------------|
| 🔄 Task Animations | Add, edit, delete, and clear-all |
| 🧠 Smooth Reordering | FLIP-based sliding on pin and unpin |
| ✨ Micro-Animations | Pin pulse and edit-saved highlight |
| 🎯 Completion Feedback | Gradient strike-through on completed tasks |
| 🔔 Toast Notifications | Instant feedback on user actions |
| 🧼 Empty State | Illustrated view when no tasks exist |
| 🧭 Contextual Empty States | A different view for each filter |
| 🖼️ Themed Illustrations | Light and dark SVGs for every empty view |
| 🧠 Motivational Quotes | Shown when three or fewer tasks are visible |
| 🎭 Quote Transitions | Smooth fade between quotes |
| 💬 Input Hints | Rotating placeholder suggestions |

### Theming, Accessibility & Architecture

| Feature | Description |
|--------|-------------|
| 🌗 Theme Switcher | Light/Dark mode with saved preference |
| 🎨 Color Themes (FAB) | Background color selection per theme |
| 🌈 Color Persistence | Remembers colors per theme |
| 💡 Dark Mode Colors | Separate darker palette |
| ✨ FAB Highlight | Active color indicator with animation |
| 🎨 Color Tooltip | Shows the color name on hover |
| 🛟 Safe Storage | Handles corrupted, full, or blocked LocalStorage |
| 📱 Responsive | Long text wraps, down to 320px wide |
| ♿ Accessibility | Keyboard support, labelled controls, reduced motion |
| 🎨 Lucide Icons | Bundled as inline SVG, no CDN needed |
| 🧩 Modular JS Logic | Task logic kept as pure, testable functions |
| 🧩 UI State Handling | Centralized logic for UI conditions |
| ♻️ Network-First Caching | Fresh files when online, cached files when offline |
| 🧱 Separated Concern Modules | Logic split into task, UI, config, and utility layers |

## 🚀 Getting Started

The app uses ES modules, so it needs a local server. Opening `index.html` directly will not work.

```bash
git clone https://github.com/sushantshinde7/modular-todo-js.git
cd modular-todo-js
```

Then start a server in one of these ways:

- **VS Code:** install the Live Server extension, right-click `index.html`, and choose **Open with Live Server**.
- **Python:** run `python -m http.server 8000`, then open `http://localhost:8000`.

## 🧪 Running Tests

```bash
npm test
```

Uses the built-in Node.js test runner, so there is nothing to install (Node 22 or later recommended). The tests cover the core task logic. GitHub Actions runs them before deploying.

## 🗂️ Project Structure

```
modular-todo-js/
├── .github/workflows/deploy.yml
├── assets/              # icons, empty-state SVGs, preview images
├── src/
│   ├── main.js
│   ├── config/
│   │   └── constants.js
│   ├── tasks/
│   │   ├── taskLogic.js     # pure task functions
│   │   ├── taskStore.js     # loading and saving
│   │   ├── taskManager.js   # user actions
│   │   └── taskUI.js        # rendering
│   ├── ui/
│   │   ├── bannerUI.js
│   │   ├── feedbackUI.js
│   │   ├── icons.js
│   │   └── themeManager.js
│   └── utils/
│       └── storage.js
├── styles/styles.css
├── tests/taskLogic.test.js
├── index.html
├── favicon.ico
├── manifest.json
├── package.json
├── service-worker.js
├── sw-register.js
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

![HTML5](https://img.shields.io/badge/-HTML5-E34F26?logo=html5&logoColor=white&style=flat)
![CSS3](https://img.shields.io/badge/-CSS3-1572B6?logo=css3&logoColor=white&style=flat)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?logo=javascript&logoColor=black&style=flat)
![ES6 Modules](https://img.shields.io/badge/-ES6%20Modules-323330?logo=javascript&logoColor=yellow&style=flat)
![LocalStorage](https://img.shields.io/badge/-LocalStorage-FFA500?style=flat)
![Lucide Icons](https://img.shields.io/badge/-Lucide%20Icons-7E5BEF?style=flat)

## 👤 Author

**Sushant Shinde**  
[![GitHub](https://img.shields.io/badge/GitHub-@sushantshinde7-181717?logo=github)](https://github.com/sushantshinde7)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-@sushantshinde7-0077B5?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sushantshinde7/)

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

📬 Have suggestions? Open an issue or share feedback!
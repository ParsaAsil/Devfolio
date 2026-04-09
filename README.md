# ✨ DevFolio — Developer Resume Builder

A sleek, interactive resume builder designed specifically for developers. Edit your resume in real-time, pick from multiple templates, export to PDF, and deploy in seconds.

![DevFolio](https://img.shields.io/badge/React-18-blue?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-6-purple?style=flat-square) ![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🚀 Features

- **Live Preview** — Instant visual feedback as you type
- **3 Templates** — Modern, Minimal, and Bold dark theme
- **PDF Export** — One-click download via html2canvas + jsPDF
- **JSON Import/Export** — Save and restore your resume data
- **Dark / Light Mode** — Gorgeous theming with smooth transitions
- **LocalStorage Persistence** — Your data survives page refresh
- **Fully Responsive** — Works on desktop, tablet, and mobile
- **Zero Backend** — Pure frontend, deploy anywhere

## 📸 Templates

| Modern | Minimal | Bold |
|--------|---------|------|
| Clean accent headers with badge-style skills | Serif typography with elegant spacing | Dark theme with gradient text and glowing dots |

## 🛠 Tech Stack

- **React 18** — Functional components + hooks
- **Vite 6** — Lightning-fast dev server and builds
- **html2canvas** — Screenshot-based PDF generation
- **jsPDF** — PDF document creation
- **CSS Variables** — Theming without any CSS framework
- **Custom SVG Icons** — No icon library dependency

## ⚡ Quick Start

```bash
# Clone the repo
git clone https://github.com/ParsaAsil/devfolio.git
cd devfolio

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
devfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Editor.jsx          # Main form editor
│   │   ├── Editor.css
│   │   ├── Icons.jsx           # Custom SVG icon components
│   │   ├── ItemCard.jsx        # Editable experience/education cards
│   │   ├── ItemCard.css
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── Navbar.css
│   │   ├── Preview.jsx         # Resume preview with 3 templates
│   │   ├── Preview.css
│   │   ├── ProjectCard.jsx     # Editable project cards
│   │   ├── UI.jsx              # Reusable UI primitives
│   │   └── UI.css
│   ├── styles/
│   │   └── globals.css         # Theme variables & reset
│   ├── utils/
│   │   ├── ThemeContext.jsx     # Dark/light mode provider
│   │   ├── useLocalStorage.js  # Persistence hook
│   │   ├── defaultData.js      # Sample resume data
│   │   └── exportUtils.js      # PDF & JSON export
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
├── LICENSE
└── README.md
```

## 🎨 Customization

### Add a New Template

1. Create a new template function in `src/components/Preview.jsx`
2. Add its styles in `Preview.css`
3. Add the option to the template picker in `Navbar.jsx`

### Modify Theme Colors

Edit the CSS variables in `src/styles/globals.css` under `[data-theme="dark"]` and `[data-theme="light"]`.

## 📄 Export Options

- **PDF** — Renders the preview to canvas and saves as a formatted A4 PDF
- **JSON** — Downloads your resume data for backup or sharing
- **Import** — Load a previously exported JSON file

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

1. Fork the repo
2. Create your branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

**If you find this useful, drop a ⭐ on the repo!**
# Devfolio

# 🌌 Cosmic Portfolio: Cinematic Animated Resume

A high-performance, premium portfolio experience built with **React** and **Framer Motion**. This project features a "Cosmic Dark" aesthetic with advanced glassmorphism, dynamic mesh gradients, and smooth declarative animations.

---

## ✨ Design Overview

- **Cosmic Aesthetics**: Deep space-themed dark mode with dynamic mesh backgrounds.
- **Glassmorphism**: Premium frosted-glass components with subtle blurs and border glows.
- **Cinematic Animations**: Staggered entry reveals, interactive hover states, and smooth layout transitions powered by Framer Motion.
- **Custom Interaction**: Dynamic mouse-follower cursor and interactive project filtering.
- **Modern Typography**: Utilizing Google Fonts **Outfit** for headings and **Inter** for core body text.

## 🚀 Technologies Used

- **React 18** - Component-based architecture
- **Framer Motion** - Production-ready motion library for React
- **Styled Components** - For modular, theme-driven CSS-in-JS
- **Mesh Gradients** - Hand-crafted CSS backgrounds
- **Font Awesome 6** - Modern icon systems

## 📦 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd animated-resume
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Ignite the experience**
   ```bash
   npm start
   ```

## � System Architecture

```
src/
├── components/
│   ├── Navigation.js      # Glass-morphism sticky navbar
│   ├── Header.js          # Cinematic Hero section
│   ├── About.js           # Glass-card personal biography
│   ├── Experience.js      # Learning journey timeline
│   ├── Skills.js          # Animated expertise grid
│   ├── Projects.js        # Dynamic work showcase with filtering
│   └── Contact.js         # Refined communication portal
├── App.js                 # Main cosmos wrapper & mouse logic
├── data/
│   └── github.json        # Build-time snapshot of GitHub repos & languages
├── index.css              # Global tokens & Design System
└── index.js               # Entry point
scripts/
└── sync-github.js         # Refreshes src/data/github.json from the GitHub API
```

## 🛠️ Customization

### Personalize Your Identity
Update the following files with your unique data:

- `Header.js`: Update branding, CTAs, and social links.
- `About.js`: Customize your bio and personal information.
- `Experience.js`: Define your learning milestones and achievements.
- `Skills.js`: List your core and secondary technologies.
- `Projects.js`: Showcase your experiments and professional work.
- `Contact.js`: Update the email address used by the contact form and info panel.
- `public/resume.pdf`: Replace with your own résumé PDF (linked by the "Download Resume" button).

### Sync GitHub data

The Skills languages and Projects grid are generated from a committed snapshot of your public GitHub repositories. Refresh it whenever you push new work:

```bash
npm run sync:github
```

Set `GITHUB_USERNAME` to sync a different account. If you hit the unauthenticated API rate limit, provide a token:

```bash
GITHUB_TOKEN=your_token npm run sync:github
```

The script fetches your profile, non-fork repositories, and per-repository language bytes, then writes `src/data/github.json`. No GitHub calls are made by the site at runtime.

### Adjust the Cosmos
Modify `src/index.css` to tweak global variables:
- `--primary`: The core accent color (default: Indigo/Violet).
- `--glass-blur`: Intensity of the backdrop filter.
- `--bg-deep`: The fundamental background depth.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

---

**Built with passion and tokens. 🚀**

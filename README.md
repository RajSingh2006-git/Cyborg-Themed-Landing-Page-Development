<div align="center">

# ⚡ NEXUS-7 — Cyborg-Themed Landing Page

### *Humanity 2.0 — Engineered for Supremacy*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-00e5ff?style=for-the-badge)](LICENSE)

---

### 🌐 Live Demo

**➡️ [https://rajsingh2006-git.github.io/Cyborg-Themed-Landing-Page-Development](https://rajsingh2006-git.github.io/Cyborg-Themed-Landing-Page-Development)**

---

![NEXUS-7 Preview](cyborg_hero.jpg)

</div>

---

## 📖 Overview

**NEXUS-7** is a fully-animated, premium cyborg-themed landing page built with pure **HTML5, CSS3, and Vanilla JavaScript** — no frameworks, no dependencies. It showcases a fictional cybernetic augmentation company with a dark, futuristic aesthetic featuring neon glows, glitch effects, particle systems, and a custom cursor.

> Inspired by cyberpunk aesthetics from Deus Ex, Cyberpunk 2077, and Ghost in the Shell.

---

## 🚀 Quick Start

### Option 1 — Open Directly
```bash
# Clone the repository
git clone https://github.com/RajSingh2006-git/Cyborg-Themed-Landing-Page-Development.git

# Navigate into the project
cd Cyborg-Themed-Landing-Page-Development

# Open in your browser (macOS)
open index.html

# Open in your browser (Linux)
xdg-open index.html

# Open in your browser (Windows)
start index.html
```

### Option 2 — Live Server (VS Code)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option 3 — Python HTTP Server
```bash
# Python 3
python3 -m http.server 8080

# Then visit:
# http://localhost:8080
```

---

## ✨ Features

### 🎨 Visual Design
| Feature | Description |
|---------|-------------|
| **Dark Cyberpunk Theme** | Deep `#050709` void background with neon cyan, red & purple accents |
| **Glassmorphism Cards** | `backdrop-filter: blur` on product and testimonial cards |
| **Neon Glow Effects** | Box shadows and text shadows for all interactive elements |
| **CRT Scanline Overlay** | Retro scan-line texture layered over the full viewport |
| **Clip-path Geometry** | Angular polygon cuts on buttons and cards for a tech aesthetic |
| **AI-Generated Images** | 4 cinematic cyborg visuals generated specifically for this page |

### ⚡ Animations & Interactions
| Feature | Description |
|---------|-------------|
| **Custom Cursor** | Lagging outer ring + instant inner dot with hover state expansion |
| **Magnetic Buttons** | Primary CTA buttons subtly follow the cursor on hover |
| **Glitch Effect** | RGB-split title animation randomly re-triggered via JavaScript |
| **Particle Field** | 120 connected floating particles rendered on HTML5 `<canvas>` |
| **Parallax Scroll** | Hero image moves at 15% scroll speed for depth |
| **Scroll Reveal** | Cards fade and slide in from below, left, or right on scroll |
| **Counter Animation** | Stats count from 0 to target value with easing on viewport enter |
| **Terminal Typing** | Boot sequence types itself out when section scrolls into view |
| **HUD Overlays** | Cyberpunk data overlays fade in on the hero image with staggered delays |
| **Scanning Line** | Vertical cyan scan line sweeps across the hero image on loop |
| **Spec Bar Animation** | Progress bars animate width when product cards enter view |
| **Hex Pulse** | Center hexagon in the specs visual breathes with a glow animation |

### 🔧 UI Components
- Fixed glassmorphism **Navbar** (transparent → frosted glass on scroll)
- **Mobile hamburger menu** with smooth open/close animation
- **Active section highlighting** in the nav bar as you scroll
- **Contact form** with loading state and success toast notification
- **Live UTC timestamp** in the footer (updates every second)

---

## 📁 Project Structure

```
Cyborg-Themed-Landing-Page-Development/
│
├── index.html          # Main HTML — all 8 page sections
├── style.css           # Full stylesheet — design system & components
├── script.js           # All JS — particles, cursor, animations, form
│
├── cyborg_hero.jpg     # Hero — half-human, half-machine portrait
├── cyborg_arm.jpg      # Product — titanium bionic arm
├── neural_chip.jpg     # Product — neural cortex interface chip
├── cyber_eye.jpg       # Product — cybernetic optic enhancement eye
│
└── README.md           # This file
```

---

## 📐 Page Sections

```
┌─────────────────────────────────┐
│  NAV  — Fixed frosted glass bar │
├─────────────────────────────────┤
│  HERO — Cyborg portrait + HUDs  │
│         Stats · CTAs · Particles│
├─────────────────────────────────┤
│  AUGMENTS — 3 product cards     │
│  Bionics · Neural · Optic       │
├─────────────────────────────────┤
│  TECHNOLOGY — 3-step process    │
│  + Live terminal animation      │
├─────────────────────────────────┤
│  SPECS — Data table + Hex ring  │
├─────────────────────────────────┤
│  TESTIMONIALS — 3 subject cards │
├─────────────────────────────────┤
│  CONTACT — Form + feature list  │
├─────────────────────────────────┤
│  FOOTER — Brand · Nav · Clock   │
└─────────────────────────────────┘
```

---

## 🎨 Design System

### Color Palette
```css
--bg-void:   #050709   /* Base background        */
--bg-deep:   #080c12   /* Section backgrounds     */
--cyan:      #00e5ff   /* Primary accent / glow   */
--red:       #ff2d55   /* Secondary accent        */
--purple:    #a855f7   /* Tertiary accent         */
--white:     #f0f4f8   /* Primary text            */
--grey-bright: #9badbe /* Secondary text          */
```

### Typography
```
Orbitron     — Display headings (Google Fonts)
Exo 2        — Body text (Google Fonts)
Share Tech Mono — UI labels & terminal text (Google Fonts)
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout Changes |
|-----------|----------------|
| `> 1100px` | Full 3-column layouts across all grids |
| `≤ 1100px` | 2-column product cards, stacked specs visual |
| `≤ 900px` | Hero image fades, tech steps stack vertically |
| `≤ 768px` | Mobile nav hamburger, single-column layouts |
| `≤ 480px` | Compact font sizes, footer columns stacked |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure, ARIA accessibility
- **CSS3** — Custom properties, Grid, Flexbox, `clip-path`, `backdrop-filter`, animations
- **Vanilla JavaScript (ES6+)** — Canvas API, IntersectionObserver, requestAnimationFrame

> Zero dependencies. Zero frameworks. Zero build step.

---

## 🌐 Deployment (GitHub Pages)

This project is deployed via **GitHub Pages**. To deploy your own fork:

1. Fork this repository
2. Go to **Settings → Pages**
3. Set source to **`main` branch / `root` folder**
4. Visit `https://<your-username>.github.io/Cyborg-Themed-Landing-Page-Development`

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

---

<div align="center">

Made with ⚡ by [Raj Singh](https://github.com/RajSingh2006-git)

*"The machine does not isolate man from the great problems of nature but plunges him more deeply into them."*

</div>
